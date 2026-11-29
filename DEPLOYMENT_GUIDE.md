# Vercel Deployment Guide — Priyan Portfolio (Vercel Services)

This guide explains how to deploy the complete **Priyan Portfolio** (React + TypeScript + Vite frontend and FastAPI + Google Gemini **PRIYAN AI** backend) as a single Vercel project using **Vercel Services** (`services` in `vercel.json`) connected to your GitHub repository.

---

## 1. Deployment Architecture Overview

`vercel.json` defines two services inside one Vercel project under a shared domain:

- **`app` Service** (`"root": "."`, `"framework": "vite"`):
  - Builds the React + TypeScript + Vite SPA (`npm run build` → `dist/`) and serves all static assets (`public/audio/priyan-introduction.mp3`, `public/media/profile.webp`, `public/assets/**`, favicons) from Vercel's CDN.
  - Because `app` is a pure client-side Vite SPA (no server-side functions), **PRIYAN AI** (`src/components/PriyanAI.tsx`) calls `/api/health` and `/api/chat` from the visitor's browser on the same origin (`VITE_API_BASE_URL` is optional and empty by default).
- **`backend` Service** (`"root": "backend"`, `"framework": "fastapi"`):
  - Builds independently from `backend/` using `backend/requirements.txt` and `backend/main.py` (`app = FastAPI(...)`), with `backend/ai/` and `backend/knowledge/` bundled inside its service root.
  - Exposed publicly **only** for `/api/(.*)` via the top-level rewrite in `vercel.json`.
  - No service-to-service `bindings` are required because `app` has no server-side functions calling `backend` internally—calls originate in the browser against `/api/*`.

---

## 2. `vercel.json` Configuration

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "services": {
    "app": {
      "root": ".",
      "framework": "vite"
    },
    "backend": {
      "root": "backend",
      "framework": "fastapi"
    }
  },
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": {
        "service": "backend"
      }
    },
    {
      "source": "/((?!api/).*)",
      "destination": {
        "service": "app"
      }
    }
  ]
}
```

### Routing Behavior

- `GET /api/health` → rewritten to the `backend` service → handled by `@app.get("/api/health")` in `backend/main.py`.
- `POST /api/chat` → rewritten to the `backend` service → handled by `@app.post("/api/chat")` in `backend/main.py`.
- `/(.*)` (all non-`/api/` paths, static files, assets, audio, videos, SPA entry) → rewritten to the `app` Vite service.

---

## 3. Required Environment Variables

Configure these in **Vercel Project Settings → Environment Variables** (never commit `.env` or real secrets to GitHub):

| Variable | Required | Recommended Value | Purpose |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | **Yes** | Your Google Gemini API key | Server-side credential used only by `backend/ai/gemini_service.py`. |
| `GEMINI_MODEL` | Recommended | `gemini-3.5-flash-lite` | Target Gemini model ID (matches `backend/.env.example`). |
| `ENABLE_GOOGLE_SEARCH` | Optional | `false` | Set `true` only if you want Google Search grounding enabled for recent/external queries. |
| `ALLOWED_ORIGINS` | Optional | *(leave unset or add custom domain)* | Frontend and `/api/*` share one domain on Vercel; `backend/main.py` also reads `VERCEL_URL`, `VERCEL_BRANCH_URL`, and `VERCEL_PROJECT_PRODUCTION_URL` automatically. |

---

## 4. Local Development & Testing

### Existing Local Workflow (Preserved)

- **Frontend**: `npm run dev` (Vite dev proxy in `vite.config.ts` forwards `/api/*` to `http://127.0.0.1:8000`).
- **Backend**:
  ```powershell
  cd backend
  .\.venv\Scripts\activate
  uvicorn main:app --reload --host 127.0.0.1 --port 8000
  ```

### Multi-Service Local Testing with Vercel CLI

`vercel dev` runs both `app` and `backend` services together locally using `vercel.json` routing:

```powershell
npm i -g vercel
vercel login
vercel dev
```

*(Any local `.vercel/` folder created by Vercel CLI is ignored by `.gitignore`.)*

---

## 5. Deploying from GitHub to Vercel

1. Push the updated deployment files (`vercel.json`, `backend/main.py`, `.gitignore`, `DEPLOYMENT_GUIDE.md`) to `https://github.com/PRIYAN1329/priyan-portfolio.git` (`main` branch).
2. In the [Vercel Dashboard](https://vercel.com), click **Add New… → Project** and import `PRIYAN1329/priyan-portfolio`.
3. Keep **Root Directory** as `./` (Vercel reads `vercel.json` from the repository root and configures both `app` and `backend` services automatically).
4. Add `GEMINI_API_KEY`, `GEMINI_MODEL=gemini-3.5-flash-lite`, and `ENABLE_GOOGLE_SEARCH=false` under **Environment Variables**.
5. Click **Deploy**.
6. Verify after deployment:
   - `GET https://<your-project>.vercel.app/api/health` returns `{"status":"ok","service":"priyan-ai","model":"gemini-3.5-flash-lite","api_key_configured":true}`.
   - Homepage sections, Three.js shards, GSAP animations, project videos/images, `public/audio/priyan-introduction.mp3` voice introduction, and **PRIYAN AI** chat all work as expected.

---

## 6. Troubleshooting & Redeploying

- **`503` or `degraded` on `/api/health`**: Verify `GEMINI_API_KEY` is configured for the active Vercel environment (Production/Preview) and redeploy.
- **`404` on `/api/*`**: Confirm **Root Directory** is `./` in Vercel Project Settings and `vercel.json` rewrites `/api/(.*)` before `/(.*)`.
- **Redeploying**: Every push to `main` triggers a new Vercel Production deployment automatically; after editing environment variables in the dashboard, click **Deployments → ⋯ → Redeploy**.
