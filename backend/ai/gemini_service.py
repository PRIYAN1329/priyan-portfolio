"""
Google Gemini API integration via the official `google-genai` Interactions SDK.

Security & Configuration:
- API credentials read strictly from backend environment variables (`GEMINI_API_KEY`).
- Model name configurable via `GEMINI_MODEL` (defaults to `gemini-3.5-flash-lite`).
- Optional Google Search grounding via `ENABLE_GOOGLE_SEARCH=true` with graceful fallback.
"""

from __future__ import annotations

import logging
import os
import time
from dataclasses import dataclass
from typing import Sequence

from google import genai
from google.genai import _interactions_errors as interactions_errors
from google.genai import errors as genai_errors

from .prompt_builder import build_system_instruction, needs_external_search

logger = logging.getLogger("priyan_ai")

DEFAULT_MODEL = "gemini-3.5-flash-lite"
MAX_HISTORY_MESSAGES = 12
REQUEST_TIMEOUT_MS = 30000


class GeminiServiceError(Exception):
    """Sanitized service error with explicit HTTP status and machine-readable code."""

    def __init__(
        self,
        user_message: str,
        status_code: int = 502,
        error_code: str = "service_error",
    ) -> None:
        super().__init__(user_message)
        self.user_message = user_message
        self.status_code = status_code
        self.error_code = error_code


@dataclass
class ChatTurn:
    role: str
    content: str


def get_configured_model() -> str:
    return os.getenv("GEMINI_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL


def validate_environment_config() -> dict[str, object]:
    """Safely inspects environment config on startup without logging or returning secrets."""
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    raw_model = os.getenv("GEMINI_MODEL", "").strip()
    has_key = bool(api_key and api_key != "your_api_key_here")
    resolved_model = raw_model or DEFAULT_MODEL

    if not has_key:
        logger.warning(
            "Startup check: GEMINI_API_KEY is missing or still set to placeholder. AI requests will return 503."
        )
    if not raw_model:
        logger.warning(
            "Startup check: GEMINI_MODEL is unset; defaulting to %s.", DEFAULT_MODEL
        )
    else:
        logger.info("Startup check: PRIYAN AI ready (model=%s, key_configured=%s).", resolved_model, has_key)

    return {
        "api_key_configured": has_key,
        "model": resolved_model,
        "model_from_env": bool(raw_model),
    }


def is_google_search_enabled() -> bool:
    return os.getenv("ENABLE_GOOGLE_SEARCH", "false").strip().lower() in (
        "1",
        "true",
        "yes",
        "on",
    )


def _create_client() -> genai.Client:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_api_key_here":
        raise GeminiServiceError(
            "Priyan AI is not configured on the server yet. Please contact the site administrator.",
            status_code=503,
            error_code="missing_api_key",
        )
    # Fail fast on rate limits/quota (attempts=1 avoids wasteful retry storms when quota is exhausted)
    return genai.Client(
        api_key=api_key,
        http_options={
            "timeout": REQUEST_TIMEOUT_MS,
            "retry_options": {"attempts": 1},
        },
    )


def _build_interaction_steps(
    message: str, history: Sequence[ChatTurn]
) -> str | list[dict]:
    """
    Formats prior conversation turns using the official Interactions API `steps` schema
    when history exists, or plain text input for the first turn.
    """
    trimmed_history = [
        turn for turn in history[-MAX_HISTORY_MESSAGES:] if turn.content.strip()
    ]
    if not trimmed_history:
        return message

    steps: list[dict] = []
    for turn in trimmed_history:
        step_type = "user_input" if turn.role == "user" else "model_output"
        steps.append(
            {
                "type": step_type,
                "content": [{"type": "text", "text": turn.content.strip()}],
            }
        )

    steps.append(
        {
            "type": "user_input",
            "content": [{"type": "text", "text": message}],
        }
    )
    return steps


def _extract_response_text(interaction: object) -> str:
    text = getattr(interaction, "output_text", None)
    if isinstance(text, str) and text.strip():
        return text.strip()

    steps = getattr(interaction, "steps", None) or []
    parts: list[str] = []
    for step in reversed(steps):
        if getattr(step, "type", None) == "model_output":
            for item in getattr(step, "content", None) or []:
                item_text = getattr(item, "text", None)
                if isinstance(item_text, str) and item_text.strip():
                    parts.append(item_text.strip())
            if parts:
                break
    return "\n".join(parts).strip()


def _extract_error_meta(exc: Exception) -> tuple[int | None, str | None]:
    status: int | None = None
    for attr in ("status_code", "code"):
        val = getattr(exc, attr, None)
        if isinstance(val, int):
            status = val
            break
    code_val = getattr(exc, "code", None)
    gemini_code = code_val if isinstance(code_val, str) and code_val.strip() else None
    if not gemini_code and isinstance(getattr(exc, "body", None), dict):
        err_obj = exc.body.get("error") if isinstance(exc.body, dict) else None  # type: ignore[union-attr]
        if isinstance(err_obj, dict) and isinstance(err_obj.get("code"), str):
            gemini_code = err_obj["code"]
    return status, gemini_code


def _map_sdk_error(
    exc: Exception, model: str, duration_ms: float, stage: str = "during_gemini"
) -> GeminiServiceError:
    status, gemini_code = _extract_error_meta(exc)
    exc_name = type(exc).__name__
    msg_lower = str(exc).lower()

    if isinstance(exc, interactions_errors.APITimeoutError) or isinstance(
        exc, TimeoutError
    ) or status in (408, 504) or "timed out" in msg_lower or "timeout" in msg_lower:
        category = "timeout"
        logger.warning(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "The AI response took too long. Please try again.",
            status_code=504,
            error_code=category,
        )

    if isinstance(exc, interactions_errors.APIConnectionError):
        category = "network_error"
        logger.warning(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "Unable to connect to the AI service. Please try again.",
            status_code=503,
            error_code=category,
        )

    if (
        isinstance(exc, (interactions_errors.RateLimitError,))
        or status == 429
        or "rate limit" in msg_lower
        or "quota" in msg_lower
        or "resource_exhausted" in msg_lower
    ):
        category = "quota_exceeded"
        logger.warning(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "The AI service has temporarily reached its usage limit. Please try again later.",
            status_code=429,
            error_code=category,
        )

    if (
        isinstance(
            exc,
            (
                interactions_errors.AuthenticationError,
                interactions_errors.PermissionDeniedError,
            ),
        )
        or status in (401, 403)
        or "api key" in msg_lower
        or "api_key" in msg_lower
        or "permission" in msg_lower
        or "unauthorized" in msg_lower
    ):
        category = "auth_error"
        logger.error(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "The AI service configuration is currently unavailable.",
            status_code=401,
            error_code=category,
        )

    if (
        isinstance(exc, interactions_errors.NotFoundError)
        or status == 404
        or ("model" in msg_lower and ("not found" in msg_lower or "unsupported" in msg_lower))
    ):
        category = "unsupported_model"
        logger.warning(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "The configured AI model is currently unavailable or unsupported.",
            status_code=400,
            error_code=category,
        )

    if (
        isinstance(
            exc,
            (
                interactions_errors.BadRequestError,
                interactions_errors.UnprocessableEntityError,
            ),
        )
        or status in (400, 422)
    ):
        category = "invalid_request"
        logger.warning(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "The AI request could not be processed with the current configuration or input.",
            status_code=400,
            error_code=category,
        )

    if isinstance(exc, interactions_errors.InternalServerError) or (
        status is not None and status >= 500
    ):
        category = "service_unavailable"
        logger.warning(
            "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
            stage, category, status, gemini_code, model, duration_ms, exc_name,
        )
        return GeminiServiceError(
            "The AI service is temporarily unavailable. Please try again in a moment.",
            status_code=503,
            error_code=category,
        )

    category = "service_error"
    logger.error(
        "endpoint=/api/chat stage=%s category=%s upstream_status=%s gemini_code=%s model=%s duration_ms=%.1f desc=%s",
        stage, category, status, gemini_code, model, duration_ms, exc_name,
    )
    return GeminiServiceError(
        "The AI service is temporarily unavailable.",
        status_code=502,
        error_code=category,
    )


def generate_chat_reply(message: str, history: Sequence[ChatTurn]) -> str:
    started = time.monotonic()
    client = _create_client()
    model = get_configured_model()
    try:
        history_texts = [t.content for t in history if t.role == "user"]
        system_instruction = build_system_instruction(message, history_texts)
        interaction_input = _build_interaction_steps(message, history)
        use_search = is_google_search_enabled() and needs_external_search(message)
    except Exception as exc:
        duration_ms = (time.monotonic() - started) * 1000
        logger.error(
            "endpoint=/api/chat stage=pre_gemini category=prompt_build_error model=%s duration_ms=%.1f desc=%s",
            model, duration_ms, type(exc).__name__,
        )
        raise GeminiServiceError(
            "An internal error occurred while preparing your request.",
            status_code=500,
            error_code="server_error",
        ) from exc

    def _call_gemini(enable_tools: bool) -> object:
        kwargs: dict = {
            "model": model,
            "input": interaction_input,
            "system_instruction": system_instruction,
            "store": False,
        }
        if enable_tools:
            kwargs["tools"] = [{"type": "google_search"}]
        return client.interactions.create(**kwargs)

    sdk_error_types = (
        interactions_errors.APIError,
        interactions_errors.GeminiNextGenAPIClientError,
        genai_errors.APIError,
    )

    try:
        interaction = _call_gemini(use_search)
    except sdk_error_types as exc:
        status, _ = _extract_error_meta(exc)
        if use_search and status == 400:
            logger.warning("Google Search grounding unavailable; retrying without tools.")
            try:
                interaction = _call_gemini(False)
            except sdk_error_types as inner_exc:
                raise _map_sdk_error(
                    inner_exc, model, (time.monotonic() - started) * 1000, stage="during_gemini"
                ) from inner_exc
        else:
            raise _map_sdk_error(
                exc, model, (time.monotonic() - started) * 1000, stage="during_gemini"
            ) from exc
    except (TimeoutError, OSError) as exc:
        raise _map_sdk_error(
            exc, model, (time.monotonic() - started) * 1000, stage="during_gemini"
        ) from exc
    except Exception as exc:
        duration_ms = (time.monotonic() - started) * 1000
        logger.error(
            "endpoint=/api/chat stage=during_gemini category=server_error model=%s duration_ms=%.1f desc=%s",
            model, duration_ms, type(exc).__name__,
        )
        raise GeminiServiceError(
            "The AI service is temporarily unavailable.",
            status_code=500,
            error_code="server_error",
        ) from exc

    reply = _extract_response_text(interaction)
    duration_ms = (time.monotonic() - started) * 1000
    if not reply:
        logger.warning(
            "endpoint=/api/chat stage=during_gemini category=empty_response model=%s duration_ms=%.1f desc=EmptyOutput",
            model, duration_ms,
        )
        raise GeminiServiceError(
            "Priyan AI received an empty response. Please rephrase your question and try again.",
            status_code=502,
            error_code="empty_response",
        )
    logger.info("endpoint=/api/chat stage=complete status=200 model=%s duration_ms=%.1f", model, duration_ms)
    return reply
