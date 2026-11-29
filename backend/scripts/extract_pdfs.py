"""
Extract text from Mechanical Engineering PDF files placed in backend/pdfs/
into subject Markdown files under backend/knowledge/mechanical_knowledge/.

Usage:
    python scripts/extract_pdfs.py
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

try:
    import pymupdf
except ImportError:
    try:
        import fitz as pymupdf  # Fallback for older PyMuPDF releases
    except ImportError:
        print(
            "PDF extraction requires PyMuPDF.\n\n"
            "Install the optional tools dependencies using:\n\n"
            "  pip install -r requirements-tools.txt",
            file=sys.stderr,
        )
        sys.exit(1)

BACKEND_DIR = Path(__file__).resolve().parent.parent
PDF_DIR = BACKEND_DIR / "pdfs"
OUT_DIR = BACKEND_DIR / "knowledge" / "mechanical_knowledge"


def slugify_filename(name: str) -> str:
    stem = Path(name).stem.lower()
    slug = re.sub(r"[^a-z0-9]+", "_", stem).strip("_")
    return slug or "extracted_notes"


def clean_page_text(raw: str) -> str:
    # Normalize line breaks and collapse excessive blank lines while keeping structure
    text = raw.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract_pdf_to_markdown(pdf_path: Path, out_dir: Path) -> Path:
    doc = pymupdf.open(pdf_path)
    title = pdf_path.stem.replace("_", " ").replace("-", " ").strip()
    slug = slugify_filename(pdf_path.name)
    out_path = out_dir / f"pdf_{slug}.md"

    sections: list[str] = [
        f"<!-- source: pdf-extracted | file: {pdf_path.name} -->",
        f"# {title} (Extracted PDF Knowledge)",
        "",
    ]

    for page_index in range(len(doc)):
        page = doc[page_index]
        text = clean_page_text(page.get_text("text"))
        if not text:
            continue
        sections.append(f"## Page {page_index + 1}")
        sections.append("")
        sections.append(text)
        sections.append("")

    doc.close()
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path.write_text("\n".join(sections), encoding="utf-8")
    return out_path


def main() -> None:
    if not PDF_DIR.exists():
        PDF_DIR.mkdir(parents=True, exist_ok=True)

    pdfs = sorted(PDF_DIR.glob("*.pdf"))
    if not pdfs:
        print(f"No PDF files found in {PDF_DIR}. Place your PDFs there and re-run.")
        return

    for pdf_path in pdfs:
        out_path = extract_pdf_to_markdown(pdf_path, OUT_DIR)
        print(f"Extracted {pdf_path.name} -> {out_path.relative_to(BACKEND_DIR)}")


if __name__ == "__main__":
    main()
