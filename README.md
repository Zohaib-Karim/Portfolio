# Syed Zohaib Karim · Portfolio

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=20&pause=1100&color=22D3EE&center=true&vCenter=true&width=720&lines=Data+Science+%26+Analytics;Building+useful+things+with+data+and+software;Python+%C2%B7+SQL+%C2%B7+Machine+Learning+%C2%B7+Product+Engineering" alt="Animated introduction: Data Science and Analytics, building useful things with data and software" />
</p>

<p align="center">
  A personal portfolio for selected projects, experience, education, skills, and contact.
</p>

<p align="center">
  <a href="https://github.com/Zohaib-Karim"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-Zohaib--Karim-181717?logo=github" /></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white" />
  <img alt="FastAPI" src="https://img.shields.io/badge/API-FastAPI-009688?logo=fastapi&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white" />
</p>

## About

This repository contains a responsive portfolio frontend and a small contact-message API. The site presents project work and profile information; the API validates contact submissions, stores them in PostgreSQL, and sends owner notifications through Resend.

## Technology stack

### Frontend

- React 19, TypeScript, and Vite
- Tailwind CSS v4
- Framer Motion for interface transitions
- Radix UI Dialog and `cmdk` for accessible dialog and command-menu primitives
- Recharts for data visualization components
- Lucide React icons

### Backend and data

- Python 3.12, FastAPI, and Uvicorn
- Pydantic Settings for validated environment configuration
- SQLAlchemy 2 and psycopg 3
- PostgreSQL, with Alembic schema migrations
- Resend HTTP API via HTTPX for contact email delivery
- SlowAPI rate limiting

### Engineering and delivery

- Git and GitHub
- Docker for the backend runtime
- Ruff and pytest for backend linting and tests
- TypeScript build checks and Oxlint for the frontend
- Vercel for the frontend and Render for the API (deployment configuration)
- Prompt engineering for AI-assisted planning and implementation; no generative AI service is part of the production application

## Repository layout

```text
.
├── .github/workflows/   # Backend CI workflow
├── backend/
│   ├── alembic/         # Database migrations
│   ├── app/             # FastAPI application, routes, and services
│   └── tests/           # Backend tests
└── frontend/
    ├── public/          # Static assets, portrait, and downloadable resume
    └── src/             # UI components and portfolio content
```

## Run locally

### Frontend

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_URL=http://localhost:8000` in `frontend/.env` to send contact submissions to a locally running backend. The frontend runs at the local URL Vite prints in the terminal.

### Backend

Requires Python 3.12 and a PostgreSQL database.

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Fill in the required values in `backend/.env`, then start the API:

```powershell
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

See [`backend/README.md`](backend/README.md) for the contact API contract and complete backend configuration details.

## Checks

```powershell
# Frontend
cd frontend
npm run build
npm run lint

# Backend (from the backend directory, with its virtual environment active)
cd ../backend
ruff check .
pytest
```

## Deployment

The frontend is a Vite static site; the API is a Dockerized FastAPI service. A typical setup is Vercel for `frontend/`, Render for `backend/`, and managed PostgreSQL (such as Neon).

Configure secrets in the hosting dashboards; never commit `.env` files. Frontend configuration:

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Public base URL of the deployed API, with no `/api` suffix |

Backend configuration:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `RESEND_API_KEY` | Resend API key for email delivery |
| `OWNER_EMAIL` | Inbox for contact notifications |
| `FROM_EMAIL` | Resend-authorized sender address |
| `ALLOWED_ORIGINS` | Exact deployed frontend origin, such as `https://portfolio.example` |
| `IP_HASH_SALT` | Private random salt used for IP hashing |
| `ENVIRONMENT` | Set to `production` for deployment |

The backend container runs Alembic migrations before starting the API. Its health endpoint is `GET /api/health`.

## Contact flow

The form submits to `POST /api/contact`. The API validates and rate-limits requests, stores accepted messages, and attempts to send an email notification through Resend. Email delivery requires a sender address permitted by the Resend account. If email delivery fails after storage, the backend retains the message and records the delivery failure in its logs/database.

## Notes

- Project cards link to source repositories; they don’t claim deployed demos.
- Keep credentials in local or hosting-provider environment settings, never in source control.
- The animated README header is an externally hosted SVG; GitHub must be able to load the image for the animation to appear.
