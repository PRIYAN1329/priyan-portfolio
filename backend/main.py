"""
FastAPI backend for PRIYAN AI (Portfolio & Mechanical Engineering Assistant).

Run locally:
    uvicorn main:app --reload --port 8000
"""

from __future__ import annotations

import logging
import os
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.concurrency import run_in_threadpool
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, field_validator

from ai.gemini_service import (
    ChatTurn,
    GeminiServiceError,
    generate_chat_reply,
    get_configured_model,
    validate_environment_config,
)

BACKEND_DIR = Path(__file__).resolve().parent
load_dotenv(BACKEND_DIR / ".env")

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("priyan_ai")

MAX_MESSAGE_CHARS = 2000
MAX_CONVERSATION_ITEMS = 20
RATE_LIMIT_REQUESTS = 20
RATE_LIMIT_WINDOW_SECONDS = 60.0

_rate_buckets: dict[str, deque[float]] = defaultdict(deque)


def _get_allowed_origins() -> list[str]:
    raw = os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174",
    )
    origins = [o.strip().rstrip("/") for o in raw.split(",") if o.strip()]
    if not origins:
        origins = ["http://localhost:5173", "http://localhost:5174"]

    for env_key in ("VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL"):
        host = os.getenv(env_key, "").strip().removeprefix("https://").removeprefix("http://").rstrip("/")
        if host:
            origin = f"https://{host}"
            if origin not in origins:
                origins.append(origin)
    return origins


def _get_client_ip(request: Request) -> str:
    forwarded_for = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
    if forwarded_for:
        return forwarded_for
    return request.client.host if request.client else "unknown"


@asynccontextmanager
async def lifespan(_: FastAPI):
    validate_environment_config()
    yield


app = FastAPI(
    title="PRIYAN AI Backend",
    description="Lightweight FastAPI + Google Gemini Interactions API backend for Priyan A.'s portfolio assistant.",
    version="1.0.0",
    lifespan=lifespan,
)


@app.exception_handler(GeminiServiceError)
async def gemini_service_error_handler(_: Request, exc: GeminiServiceError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "detail": exc.user_message,
            "error_code": exc.error_code,
        },
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=_get_allowed_origins(),
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


class ConversationMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=6000)

    @field_validator("content")
    @classmethod
    def strip_content(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Message content cannot be empty.")
        return cleaned


class ChatRequest(BaseModel):
    message: str = Field(..., max_length=MAX_MESSAGE_CHARS)
    conversation: list[ConversationMessage] = Field(default_factory=list, max_length=MAX_CONVERSATION_ITEMS)

    @field_validator("message")
    @classmethod
    def validate_message(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Please enter a message before sending.")
        if len(cleaned) > MAX_MESSAGE_CHARS:
            raise ValueError(f"Message must be {MAX_MESSAGE_CHARS} characters or fewer.")
        return cleaned


class ChatResponse(BaseModel):
    response: str


def _enforce_rate_limit(client_ip: str) -> None:
    now = time.monotonic()
    bucket = _rate_buckets[client_ip]
    while bucket and (now - bucket[0]) > RATE_LIMIT_WINDOW_SECONDS:
        bucket.popleft()
    if len(bucket) >= RATE_LIMIT_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail="Too many messages sent too quickly. Please wait a minute and try again.",
        )
    bucket.append(now)


@app.get("/api/health")
def health_check() -> dict[str, object]:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    configured = bool(api_key and api_key != "your_api_key_here")
    return {
        "status": "ok" if configured else "degraded",
        "service": "priyan-ai",
        "model": get_configured_model(),
        "api_key_configured": configured,
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(payload: ChatRequest, request: Request) -> ChatResponse:
    client_host = _get_client_ip(request)
    _enforce_rate_limit(client_host)

    history = [ChatTurn(role=item.role, content=item.content) for item in payload.conversation]

    try:
        reply_text = await run_in_threadpool(generate_chat_reply, payload.message, history)
    except GeminiServiceError:
        raise
    except Exception as exc:
        logger.error("Unhandled error in /api/chat (type=%s)", type(exc).__name__)
        raise HTTPException(
            status_code=500,
            detail="An unexpected server error occurred. Please try again shortly.",
        ) from exc

    return ChatResponse(response=reply_text)
