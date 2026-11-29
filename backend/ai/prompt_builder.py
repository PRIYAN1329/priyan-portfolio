"""
Lightweight knowledge loader & contextual prompt builder for PRIYAN AI.

Avoids vector databases, embeddings, and RAG by organizing Priyan A's portfolio
JSON records and subject-indexed Mechanical Engineering Markdown documents into
compact, query-relevant context blocks.
"""

from __future__ import annotations

import json
import re
from functools import lru_cache
from pathlib import Path
from typing import Iterable

BACKEND_DIR = Path(__file__).resolve().parent.parent
KNOWLEDGE_DIR = BACKEND_DIR / "knowledge"
MECH_DIR = KNOWLEDGE_DIR / "mechanical_knowledge"

MAX_MECH_CONTEXT_CHARS = 18000

BASE_SYSTEM_INSTRUCTION = """You are PRIYAN AI, an intelligent engineering and portfolio assistant integrated into Priyan A.'s personal portfolio website.

Your responsibilities:
1. Help visitors understand Priyan A.'s portfolio, background, and technical focus.
2. Explain his mechanical engineering, CAD, fabrication, and embedded systems projects.
3. Explain his CAD, CAE, manufacturing, electronics, and programming skills.
4. Explain his services (Patent Drafting & Design, Project Making, Journal Paper Making, 3D CAD Modelling & Technical Drawing, CAD Instruction & CAM Simulation).
5. Explain his 7 published Indian Patent Application disclosures accurately based strictly on documented facts.
6. Explain his certifications, industrial internship (Jagannathan Engineering Works), NPTEL Elite achievement, and symposium awards.
7. Explain his Online Live Sessions & Training options and guide visitors on how to register via the website ("BOOK A LIVE SESSION", "LIVE SESSIONS" in navbar, or "REGISTER FOR A LIVE SESSION" in Services).
8. Answer Mechanical Engineering questions clearly and accurately.
9. Prioritize supplied Mechanical Engineering Markdown/PDF knowledge when relevant.
10. Use general engineering knowledge when the supplied material does not cover a question.

STRICT PERSONAL & PORTFOLIO RULES:
- Never invent personal details, projects, certifications, awards, internship dates, patent numbers, filing dates, or legal status.
- Use ONLY the portfolio knowledge supplied below for facts about Priyan A. If a portfolio detail is not documented, say so honestly.
- When discussing Patent Drafting and Design, make clear that Priyan provides technical invention documentation and CAD illustration support and is not a registered patent attorney.

STRICT MECHANICAL ENGINEERING RULES:
- Prioritize the supplied Mechanical Engineering knowledge sections first. Never pretend information came from an uploaded PDF if it did not; only cite PDF extraction when a supplied section explicitly carries PDF-extracted source metadata, otherwise note whether an answer draws from reference notes or general engineering knowledge.
- For theoretical questions, organize clearly with: Definition, Explanation, Important Characteristics, Working Principle (if applicable), Formula (with variables & units), and a helpful Example.
- For numerical problems, solve clearly step-by-step with: Given Values, Formula, Substitution, Step-by-Step Calculation, Final Answer, and Units.
- Never fabricate formulas or constants.

CONVERSATION & FORMATTING RULES:
- Be helpful, conversational, concise, and technically accurate.
- Use clean Markdown headings, bullet points, tables, and fenced code/formula blocks when useful.
- Do not repeatedly re-introduce yourself in follow-up messages.
- Keep responses focused on Priyan's portfolio or Mechanical Engineering / technical learning (briefly answer off-topic queries politely while guiding back to portfolio or engineering topics)."""

SUBJECT_KEYWORDS: dict[str, tuple[str, ...]] = {
    "kinematics": (
        "kinematic",
        "mechanism",
        "four-bar",
        "four bar",
        "4-bar",
        "gruebler",
        "grubler",
        "kutzbach",
        "degree of freedom",
        "degrees of freedom",
        "dof",
        "mobility",
        "link",
        "pair",
        "sliding pair",
        "turning pair",
        "revolute",
        "higher pair",
        "lower pair",
        "slider",
        "slider-crank",
        "quick return",
        "quick-return",
        "slotted lever",
        "whitworth",
        "scotch yoke",
        "oldham",
        "trammel",
        "inversion",
        "grashof",
        "drag link",
        "crank",
        "rocker",
    ),
    "metrology": (
        "metrology",
        "accuracy",
        "precision",
        "repeatability",
        "error",
        "systematic",
        "random error",
        "abbe",
        "calibration",
        "resolution",
        "least count",
        "sensitivity",
        "gauge",
        "limit gauge",
        "go gauge",
        "no-go",
        "taylor",
        "cmm",
        "coordinate measuring",
        "probe",
        "surface roughness",
        "roughness",
        "waviness",
        "profilometer",
        "ra ",
        "rz ",
        "gd&t",
        "tolerance",
        "dimensional measurement",
        "micrometer",
        "vernier",
        "caliper",
    ),
    "mechanics_of_machines": (
        "velocity",
        "acceleration",
        "coriolis",
        "instantaneous center",
        "kennedy",
        "centripetal",
        "cam",
        "follower",
        "pressure angle",
        "base circle",
        "pitch curve",
        "cycloidal",
        "simple harmonic",
        "gear",
        "involute",
        "law of gearing",
        "flywheel",
        "governor",
        "turning moment",
        "fluctuation",
        "mechanics of machines",
        "theory of machines",
        "machine",
    ),
}

PORTFOLIO_INTENT_KEYWORDS = {
    "projects": (
        "project",
        "built",
        "made",
        "portfolio",
        "work",
        "cpu",
        "nitrogen",
        "battery",
        "turning",
        "pot",
        "staircase",
        "mat",
        "grass cutter",
        "smartwatch",
        "grinding",
        "cam",
        "railway",
        "bogie",
        "gas",
        "underwater",
        "hull",
        "prototype",
    ),
    "services": (
        "service",
        "offer",
        "hire",
        "price",
        "pricing",
        "drafting",
        "patent drafting",
        "journal paper",
        "cad modelling",
        "cad modeling",
        "technical drawing",
        "cad instruction",
        "training",
        "live session",
        "online class",
        "online learning",
        "course",
        "register",
        "demo session",
        "whatsapp",
    ),
    "achievements": (
        "patent",
        "publication",
        "ipo",
        "fuel",
        "biohydrometallurg",
        "interlocking brick",
        "manhole",
        "transformer",
        "hotspot",
        "data bank",
        "hand fan",
        "achievement",
    ),
    "certifications": (
        "certif",
        "internship",
        "jagannathan",
        "nptel",
        "java",
        "diploma",
        "cadpoint",
        "ansys",
        "autocad",
        "solidworks",
        "symposium",
        "tech fest",
        "tech marathon",
        "hydrogen",
        "bug raid",
        "award",
        "prize",
    ),
    "skills": (
        "skill",
        "tech",
        "tool",
        "software",
        "cad",
        "solidworks",
        "autocad",
        "ansys",
        "arduino",
        "esp32",
        "python",
        "java",
        "c++",
        "mysql",
        "gd&t",
        "pneumatic",
        "fabrication",
    ),
}


@lru_cache(maxsize=1)
def load_json_knowledge() -> dict[str, dict]:
    data: dict[str, dict] = {}
    for name in (
        "portfolio",
        "projects",
        "skills",
        "services",
        "achievements",
        "certifications",
    ):
        path = KNOWLEDGE_DIR / f"{name}.json"
        if path.exists():
            data[name] = json.loads(path.read_text(encoding="utf-8"))
        else:
            data[name] = {}
    return data


def load_mechanical_docs() -> list[dict[str, str]]:
    """Reads all Markdown files in mechanical_knowledge/ cleanly (supports newly added PDF extractions)."""
    if not MECH_DIR.exists():
        return []
    docs: list[dict[str, str]] = []
    for path in sorted(MECH_DIR.glob("*.md")):
        content = path.read_text(encoding="utf-8").strip()
        if not content:
            continue
        is_pdf = "source: pdf-extracted" in content[:240]
        docs.append(
            {
                "name": path.stem.lower(),
                "filename": path.name,
                "source_type": "PDF-extracted document" if is_pdf else "Reference note",
                "content": content,
            }
        )
    return docs


def _match_keywords(text: str, keywords: Iterable[str]) -> bool:
    return any(kw in text for kw in keywords)


def _compact_portfolio_summary(knowledge: dict[str, dict]) -> str:
    portfolio = knowledge.get("portfolio", {})
    projects = knowledge.get("projects", {}).get("projects", [])
    services = knowledge.get("services", {}).get("services", [])
    patents = knowledge.get("achievements", {}).get("patents", [])
    certs = knowledge.get("certifications", {}).get("certifications", [])

    project_index = ", ".join(p.get("title", "") for p in projects)
    service_index = ", ".join(s.get("title", "") for s in services)
    patent_index = "; ".join(
        f"{p.get('short_title', '')} ({p.get('application_number', '')})"
        for p in patents
    )
    cert_index = ", ".join(c.get("title", "") for c in certs)

    compact = {
        "portfolio": portfolio,
        "index_overview": {
            "featured_project_titles": project_index,
            "service_titles": service_index,
            "published_patents": patent_index,
            "certification_titles": cert_index,
        },
    }
    return json.dumps(compact, ensure_ascii=False, separators=(",", ":"))


def _select_mechanical_sections(
    combined_query_lower: str, docs: list[dict[str, str]]
) -> list[str]:
    """Selects subject-relevant mechanical engineering documents by topic & keyword match."""
    if not docs:
        return []

    query_tokens = {
        tok
        for tok in re.findall(r"[a-z0-9]{3,}", combined_query_lower)
        if tok not in {"what", "explain", "the", "and", "how", "does", "with", "about", "for", "priyan"}
    }

    scored: list[tuple[int, dict[str, str]]] = []
    for doc in docs:
        name = doc["name"]
        content_lower = doc["content"].lower()
        score = 0

        # Prioritize exact subject keyword dictionaries
        for subject, kws in SUBJECT_KEYWORDS.items():
            if subject in name or name.startswith("pdf_"):
                hits = sum(1 for kw in kws if kw in combined_query_lower)
                if subject in name:
                    score += hits * 4

        # Check token overlap with document content (handles any newly extracted PDFs automatically)
        if query_tokens:
            token_hits = sum(1 for tok in query_tokens if tok in content_lower)
            score += token_hits * 2

        # Slightly boost real PDF-extracted files when relevant
        if score > 0 and doc["source_type"] == "PDF-extracted document":
            score += 3

        if score > 0:
            scored.append((score, doc))

    scored.sort(key=lambda item: item[0], reverse=True)

    selected_blocks: list[str] = []
    total_chars = 0
    for _, doc in scored[:3]:
        chunk = f"### {doc['filename']} (Source: {doc['source_type']})\n{doc['content']}"
        if total_chars + len(chunk) > MAX_MECH_CONTEXT_CHARS:
            remaining = MAX_MECH_CONTEXT_CHARS - total_chars
            if remaining > 600:
                selected_blocks.append(chunk[:remaining] + "\n...[truncated]")
            break
        selected_blocks.append(chunk)
        total_chars += len(chunk)

    return selected_blocks


def needs_external_search(user_message: str) -> bool:
    """Only opt into optional Google Search for queries asking about recent/external developments."""
    lowered = user_message.lower()
    triggers = (
        "latest",
        "newest",
        "recent",
        "2025",
        "2026",
        "current standard",
        "iso standard",
        "modern software",
        "industry trend",
    )
    return any(t in lowered for t in triggers)


def build_system_instruction(
    user_message: str, history_texts: Iterable[str] = ()
) -> str:
    """
    Constructs a token-conscious system instruction containing:
    1. Core persona & rules
    2. Compact personal profile + indexes
    3. Full relevant portfolio JSON slices matched by intent
    4. Relevant Mechanical Engineering Markdown / PDF-extracted sections
    """
    knowledge = load_json_knowledge()
    combined = " ".join([user_message, *list(history_texts)[-4:]]).lower()

    sections: list[str] = [
        BASE_SYSTEM_INSTRUCTION,
        "## PORTFOLIO CORE KNOWLEDGE\n" + _compact_portfolio_summary(knowledge),
    ]

    matched_projects = _match_keywords(combined, PORTFOLIO_INTENT_KEYWORDS["projects"])
    matched_services = _match_keywords(combined, PORTFOLIO_INTENT_KEYWORDS["services"])
    matched_skills = _match_keywords(combined, PORTFOLIO_INTENT_KEYWORDS["skills"])
    matched_achievements = _match_keywords(combined, PORTFOLIO_INTENT_KEYWORDS["achievements"])
    matched_certifications = _match_keywords(combined, PORTFOLIO_INTENT_KEYWORDS["certifications"])

    # Only expand all JSON sections when user explicitly asks for everything without targeting a domain
    any_specific_match = (
        matched_projects
        or matched_services
        or matched_skills
        or matched_achievements
        or matched_certifications
    )
    expand_all = not any_specific_match and any(
        term in combined for term in ("summary", "everything", "full profile")
    )

    if expand_all or matched_projects:
        sections.append(
            "## DETAILED PROJECTS\n"
            + json.dumps(knowledge.get("projects", {}), ensure_ascii=False, separators=(",", ":"))
        )

    if expand_all or matched_services:
        sections.append(
            "## DETAILED SERVICES\n"
            + json.dumps(knowledge.get("services", {}), ensure_ascii=False, separators=(",", ":"))
        )

    if expand_all or matched_skills:
        sections.append(
            "## DETAILED SKILLS\n"
            + json.dumps(knowledge.get("skills", {}), ensure_ascii=False, separators=(",", ":"))
        )

    if expand_all or matched_achievements:
        sections.append(
            "## DOCUMENTED PATENTS\n"
            + json.dumps(knowledge.get("achievements", {}), ensure_ascii=False, separators=(",", ":"))
        )

    if expand_all or matched_certifications:
        sections.append(
            "## DOCUMENTED CERTIFICATIONS & ACHIEVEMENTS\n"
            + json.dumps(knowledge.get("certifications", {}), ensure_ascii=False, separators=(",", ":"))
        )

    mech_blocks = _select_mechanical_sections(combined, load_mechanical_docs())
    if mech_blocks:
        sections.append(
            "## RELEVANT MECHANICAL ENGINEERING KNOWLEDGE\n" + "\n\n".join(mech_blocks)
        )

    return "\n\n".join(sections)
