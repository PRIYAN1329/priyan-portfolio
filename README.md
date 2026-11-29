# Priyan Portfolio

## Overview

A full-stack Mechanical Engineering, CAD Design, and Engineering Instruction portfolio website for **Priyan**, featuring an interactive Three.js & GSAP glass-shard UI, project showcases, patent & certificate archives, live session registration, an automatic voice introduction, and **PRIYAN AI** (a FastAPI + Google Gemini conversational assistant backed by structured engineering knowledge).

---

## Features

- **Personal & Mechanical Engineering Portfolio**: Interactive Hero with WebGL fractured glass shards (`Three.js` + `GSAP`), Career Stats, Projects showcase with video demos, About, Engineering Services, Skills & Software strip, Patent & Certificate Explorer, and Contact section.
- **PRIYAN AI Assistant**: Floating dark-glass conversational assistant powered by FastAPI and the Google GenAI SDK (`Interactions API`) with structured portfolio JSON + mechanical engineering Markdown knowledge grounding, graceful HTTP 429 quota handling, and rate limiting.
- **Voice Introduction**: Preloader-gated floating bottom-left player (`HTMLAudioElement`) using a pre-generated local MP3 (`public/audio/priyan-introduction.mp3`) with once-per-session homepage autoplay, autoplay-block fallback (`Listen to introduction`), Play/Pause/Resume/Replay controls, crimson animated waveform, and reduced-motion/keyboard accessibility.
- **Glitch Countdown Loader**: Custom asset-aware progress & glitch reveal loader prior to homepage entry.
- **Responsive Design**: Tailored across desktop, laptop, tablet, and mobile viewports with Tailwind CSS v4 glassmorphism styling.

---

## Technology Stack

**Frontend**
- React 18 & TypeScript
- Vite 5 (`@vitejs/plugin-react` + dev `/api` proxy to FastAPI)
- Tailwind CSS v4
- Three.js (`Hero` 3D glass shards & `ParticleField`)
- GSAP (`ScrollTrigger` + reveal animations) & Framer Motion
- Lucide React icons

**Backend & AI**
- Python & FastAPI (`uvicorn`, `pydantic`, `python-dotenv`)
- Google GenAI SDK (`google-genai >= 3.5.0`) using Gemini Interactions API (default `gemini-3.5-flash-lite`)
- Structured JSON & Markdown knowledge indexing (`backend/ai/prompt_builder.py`)
- Optional PDF extraction utility (`PyMuPDF` via `backend/requirements-tools.txt` & `backend/scripts/extract_pdfs.py`)

---

## Project Structure

```text
.
├── backend/
│   ├── ai/
│   │   ├── gemini_service.py         # Gemini Interactions API client & error handling
│   │   └── prompt_builder.py         # Portfolio + mechanical knowledge prompt builder
│   ├── knowledge/
│   │   ├── mechanical_knowledge/     # Kinematics, metrology, mechanics Markdown notes
│   │   ├── achievements.json
│   │   ├── certifications.json
│   │   ├── portfolio.json
│   │   ├── projects.json
│   │   ├── services.json
│   │   └── skills.json
│   ├── pdfs/
│   │   └── README.md                 # Instructions for optional PDF-to-Markdown extraction
│   ├── scripts/
│   │   └── extract_pdfs.py
│   ├── .env.example                  # Backend env template (placeholders only)
│   ├── main.py                       # FastAPI app, CORS, rate limit, /api/health & /api/chat
│   ├── README.md                     # Detailed backend setup guide
│   ├── requirements.txt              # Core FastAPI + Gemini runtime dependencies
│   └── requirements-tools.txt        # Optional PyMuPDF tools for PDF extraction
├── public/
│   ├── assets/
│   │   ├── certificate/              # Certificate images
│   │   ├── patents/                  # Patent certificate images
│   │   ├── thumbnails/               # Project gallery images & demo MP4 clips
│   │   ├── hero-red-bg.jpg
│   │   └── icon.svg
│   ├── audio/
│   │   └── priyan-introduction.mp3   # Pre-generated portfolio voice introduction
│   └── media/
│       └── profile.webp
├── src/
│   ├── components/
│   │   ├── achievements/             # Certificate cards, carousel, filters, modals
│   │   ├── ai/                       # Markdown renderer for PRIYAN AI replies
│   │   ├── live-session/             # Live CAD/Engineering session registration modal
│   │   ├── services/                 # Service modal, related projects/documents, CTA
│   │   ├── GlitchLoader.tsx
│   │   ├── Hero.tsx
│   │   ├── PriyanAI.tsx              # Chat UI connected to /api/chat
│   │   ├── VoiceIntroduction.tsx     # Floating MP3 voice intro controller
│   │   └── ...                       # About, Projects, Skills, Stats, Contact, Footer, etc.
│   ├── data/                         # Structured frontend portfolio, patent, cert & service data
│   ├── lib/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

---

## Installation

Clone the repository and install both frontend (Node) and backend (Python) dependencies as described below.

---

## Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (proxies `/api/*` requests to `http://127.0.0.1:8000` per `vite.config.ts`):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

---

## Backend Setup

See [backend/README.md](backend/README.md) for full details. Quick start from `backend/`:

```powershell
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

*(macOS / Linux: `python3 -m venv .venv && source .venv/bin/activate`, `cp .env.example .env`)*

---

## AI Configuration

Configure environment variables inside `backend/.env` (never commit this file):

- `GEMINI_API_KEY`: Your Google Gemini API key.
- `GEMINI_MODEL`: Target Gemini model ID (default in `.env.example`: `gemini-3.5-flash-lite`).
- `ENABLE_GOOGLE_SEARCH`: `false` by default; set to `true` to enable search grounding when external queries require it.
- `ALLOWED_ORIGINS`: Comma-separated allowed CORS origins for the Vite frontend.

Frontend components call relative `/api/chat` and `/api/health` endpoints via the Vite dev proxy (`vite.config.ts`) without requiring any API keys on the client.

---

## Voice Introduction

- Implemented in `src/components/VoiceIntroduction.tsx` using a single managed `HTMLAudioElement` rendered as a bottom-left floating dark-glass pill via React Portal.
- Uses the pre-generated local MP3 asset at `public/audio/priyan-introduction.mp3`.
- Triggered only after `GlitchLoader` completes and the homepage becomes visible, guarded once per session via `sessionStorage` (`priyan_voice_intro_attempted_v3`).
- Gracefully handles browser `NotAllowedError` autoplay restrictions with a `"Listen to introduction"` manual trigger alongside Play, Pause, Resume, and Replay controls.

---

## Knowledge Base

**PRIYAN AI** loads domain context from `backend/knowledge/`:

- **Portfolio & Career JSON**: `portfolio.json`, `projects.json`, `services.json`, `skills.json`, `achievements.json`, and `certifications.json`.
- **Mechanical Engineering Markdown**: `mechanical_knowledge/kinematics.md`, `mechanics_of_machines.md`, and `metrology.md` (and any additional `.md` files generated by `backend/scripts/extract_pdfs.py`).

---

## Testing & Verification

- **Frontend Type Check & Production Build**:
  ```bash
  npm run build
  ```
- **Backend Health Check** (while FastAPI is running on port `8000`):
  ```bash
  curl http://127.0.0.1:8000/api/health
  ```

---

## Security

- **Never commit `.env`, API keys, or credentials** (`backend/.env`, `.env.*` are excluded via `.gitignore`).
- Always keep `GEMINI_API_KEY` exclusively on the backend (`backend/.env`); do not expose secrets in `VITE_*` client environment variables.
- If an API key is ever accidentally committed, revoke and rotate it immediately in Google AI Studio.

---

## Future Improvements

- Add CI checks (`tsc --noEmit`, `vite build`, and backend API smoke tests) via GitHub Actions.
- Add automated end-to-end Playwright UI tests covering `GlitchLoader`, `VoiceIntroduction`, and `PRIYAN AI`.
- Configure production reverse-proxy routing (e.g., Nginx/Caddy) to serve `dist/` and proxy `/api/*` to Uvicorn.
