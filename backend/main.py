"""CHIRAG B J portfolio API — Python + FastAPI."""
import os, json, urllib.request, urllib.error
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="Chirag B J Portfolio API", version="1.0.0")

origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,https://chiragbj.vercel.app",
).split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

PROFILE = {
    "name": "CHIRAG B J",
    "role": "Full-Stack Engineer",
    "location": "Bengaluru, India",
    "email": "chiragbj8@gmail.com",
    "github": "https://github.com/Phionephione",
    "linkedin": "https://linkedin.com/in/chirag-bj",
    "website": "https://chiragbj.vercel.app",
    "education": [
        {"degree": "MCA, I Semester", "school": "REVA University", "period": "2026 — Present"},
        {"degree": "BCA", "school": "KLE Society's Degree College", "period": "2023 — 2026", "cgpa": "7.44 / 10"},
    ],
    "experience": [{
        "role": "AI/ML Intern", "company": "ADVI Group", "period": "Dec 2025 — Jan 2026",
        "highlights": ["+25% Jetson inference speed", "95% ACC simulator accuracy",
                       "-15% HMI cognitive overload", "-40% onboarding time",
                       "5 production builds in a 10-day sprint"],
    }],
}

PROJECTS = [
    {"title": "Strategic-AI Forecast", "live": "https://strategic-ai.vercel.app",
     "stack": ["React", "TypeScript", "AI Forecasting", "Data Viz"],
     "description": "Macroeconomic forecasting tool with interactive visualisations."},
    {"title": "Job-AI Aggregator", "live": "https://job-ai-sigma.vercel.app",
     "stack": ["React", "TypeScript", "Real-time", "APIs"],
     "description": "Real-time job aggregator with one clean, searchable feed."},
    {"title": "Void Speak", "live": "https://github.com/Phionephione",
     "stack": ["Flask", "PostgreSQL", "Gemini AI"],
     "description": "AI-moderated community platform, sub-500ms moderation."},
]

SKILLS = {
    "proficiency": [
        {"name": "TypeScript", "level": 92}, {"name": "React.js", "level": 90},
        {"name": "Prompt Engineering", "level": 94}, {"name": "Python / Flask", "level": 84},
        {"name": "PostgreSQL / MongoDB", "level": 83}, {"name": "Node.js", "level": 82},
        {"name": "Docker & Kubernetes", "level": 80}, {"name": "AWS", "level": 78},
    ],
    "all": ["TypeScript", "React", "Node.js", "Python", "FastAPI", "Flask", "AWS", "Docker",
            "Kubernetes", "CI/CD", "PostgreSQL", "MongoDB", "Prompt Engineering", "Cursor",
            "Claude Code", "Gemini AI", "NVIDIA Jetson", "Atlas Search", "REST APIs"],
}

messages: list[dict] = []


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=4000)


@app.get("/")
def root():
    return {"service": "Chirag B J Portfolio API", "docs": "/docs"}


@app.get("/api/profile")
def profile():
    return PROFILE


@app.get("/api/projects")
def projects():
    return {"projects": PROJECTS}


@app.get("/api/skills")
def skills():
    return SKILLS


@app.post("/api/contact", status_code=201)
def contact(payload: ContactIn):
    messages.append(payload.model_dump())
    api_key = (os.getenv("RESEND_API_KEY") or "").strip()
    to_email = (os.getenv("CONTACT_TO_EMAIL") or "chiragbj8@gmail.com").strip()
    if not api_key:
        raise HTTPException(status_code=503, detail="Email service not configured")
    body = json.dumps({
        "from": "Portfolio Contact <onboarding@resend.dev>",
        "to": [to_email],
        "reply_to": payload.email,
        "subject": f"Portfolio message from {payload.name}",
        "text": f"Name: {payload.name}\nEmail: {payload.email}\n\n{payload.message}",
    }).encode()
    req = urllib.request.Request("https://api.resend.com/emails", data=body, headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json", "User-Agent": "ChiragPortfolio/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            if r.status not in (200, 201):
                raise HTTPException(status_code=502, detail=f"Email send failed: HTTP {r.status}")
    except urllib.error.HTTPError as e:
        raise HTTPException(status_code=502, detail=f"Email send failed: {e.read().decode(errors='ignore')[:300]}")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Email send failed: {type(e).__name__}: {e}")
    return {"ok": True, "message": "Message received. Chirag replies fast."}
