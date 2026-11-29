# PRIYAN AI Backend (FastAPI + Gemini)

Backend service powering **PRIYAN AI**, the Mechanical Engineering & Portfolio Assistant integrated into Priyan's portfolio website.

## Requirements

- Python 3.10+ (tested with Python 3.14 virtual environment)
- A Google Gemini API key (`GEMINI_API_KEY`)

## Setup

### 1. Create a Virtual Environment

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\activate
```

*(macOS / Linux: `python3 -m venv .venv && source .venv/bin/activate`)*

### 2. Install Core Backend Dependencies

Normal runtime uses pre-extracted JSON and Markdown files in `backend/knowledge/` and does not require PyMuPDF:

```powershell
pip install -r requirements.txt
```

### 3. Configure `.env`

Copy the template and add your credentials:

```powershell
copy .env.example .env
```

Edit `backend/.env`:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
ENABLE_GOOGLE_SEARCH=false
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174
```

### 4. Start FastAPI

```powershell
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Health check endpoint: `GET http://127.0.0.1:8000/api/health`
Chat endpoint: `POST http://127.0.0.1:8000/api/chat`

## Optional PDF Extraction Tools

If you want to add new `.pdf` engineering notes to `backend/pdfs/` and extract them into Markdown under `backend/knowledge/mechanical_knowledge/`:

```powershell
pip install -r requirements-tools.txt
python scripts/extract_pdfs.py
```

Raw `.pdf` files inside `backend/pdfs/` are excluded from Git via `.gitignore`; commit only the extracted `.md` knowledge files.
