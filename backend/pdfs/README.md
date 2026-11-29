# Mechanical Engineering PDFs Directory

Place any Mechanical Engineering PDF textbooks, notes, or subject handouts here (for example: `metrology.pdf`, `kinematics.pdf`, `mechanics_of_machines.pdf`).

## Installation Overview

### Normal AI Backend Runtime (No PDF Tools Required)
During normal **PRIYAN AI** operation, FastAPI serves requests strictly from the pre-extracted Markdown and JSON files in `backend/knowledge/`. Install only the core runtime dependencies from the `backend` folder:

```powershell
# Using the project virtual environment:
.\.venv\Scripts\pip install -r requirements.txt
```

### Optional PDF Extraction Tools (Requires PyMuPDF)
Install the optional PDF extraction toolset only when adding new `.pdf` files:

```powershell
# Using the project virtual environment:
.\.venv\Scripts\pip install -r requirements-tools.txt
```

## Extracting PDFs
Run the PyMuPDF extraction utility from the `backend` folder:

```powershell
.\.venv\Scripts\python.exe scripts/extract_pdfs.py
```

The script extracts clean text page by page from every `.pdf` in `backend/pdfs/` and saves structured Markdown files directly into `backend/knowledge/mechanical_knowledge/`, which `Priyan AI` will automatically index and prioritize on its next request.
