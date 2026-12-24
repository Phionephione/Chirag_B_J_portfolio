# CHIRAG B J — Portfolio (React + TypeScript + Python)

Full-stack portfolio combining three designs into one: **Dark Neon** colors/glow/cursor
animations + **Light Editorial** typography (Archivo + Newsreader italic + Space Mono,
numbered pages, IST clock) + **Bold Bento** glass card layout with tilt/spotlight hover.
Upgraded visuals: aurora gradients, glass bento cards, cursor glow, scroll reveal,
animated stats and skill bars, marquee, page transitions, mobile-first responsive polish
(touch-friendly nav/cards, no horizontal overflow).

## Technology

| Layer | Tech |
|---|---|
| Frontend | React 19, TypeScript, Vite 6, CSS3 (glassmorphism, gradients, animations) |
| Backend | Python 3.12, FastAPI, Pydantic, Uvicorn |
| Fonts | Google Fonts — Archivo, Newsreader, Space Mono |
| Deploy | Vercel (frontend) + Render/Railway/Fly (backend) |

## Structure

```
frontend/            React + TypeScript + Vite app
  src/App.tsx        Shell: nav, IST clock, cursor glow, scroll progress, hash routing
  src/pages/         Home, About, Projects, Skills (+ contact form)
  src/components/    Reveal/tilt cards, animated counters, chips
  src/data/          All portfolio content (profile, projects, skills, credentials)
  src/styles.css     Dark Neon + Editorial + Bento design system
backend/
  main.py            FastAPI app
  requirements.txt
vercel.json          Frontend build/output config for Vercel
```

## API endpoints

- `GET /api/profile` — profile, education, experience
- `GET /api/projects` — projects
- `GET /api/skills` — proficiency bars + full skill index
- `POST /api/contact` — `{name, email, message}` → `201 {ok: true}` (validated)
- `GET /docs` — Swagger UI

CORS allows `http://localhost:5173` and `https://chiragbj.vercel.app` by default;
override with the `CORS_ORIGINS` environment variable (comma-separated).

## Run locally

Backend (terminal 1):

```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Frontend (terminal 2):

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173  (/api is proxied to :8000)
```

Production build check: `cd frontend && npm run build` (outputs `frontend/dist`).

## Deploy

1. **Backend** — deploy `backend/` on Render/Railway/Fly:
   - Build: `pip install -r requirements.txt`
   - Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Set `CORS_ORIGINS=https://chiragbj.vercel.app`
2. **Frontend on Vercel** — push this repo to Git, import in Vercel.
   Root `vercel.json` already sets build command + `frontend/dist` output.
   - Set env var `VITE_API_URL=https://<your-backend-url>` so the contact form
     reaches FastAPI in production.
   - Assign the domain `chiragbj.vercel.app` to this project in Vercel settings.

The site works fully without the backend (content is bundled); only the contact
form needs the API, and it falls back to showing the email address if offline.
