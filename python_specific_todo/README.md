# Nishu Todo App

Minimal monorepo: **Next.js** frontend, **FastAPI** API, **PostgreSQL** with **Alembic** migrations.

## Prerequisites

- Docker (for PostgreSQL)
- Python 3.12+
- Node.js 20+ and npm

## Ports

| Service    | Port  |
| ---------- | ----- |
| PostgreSQL | 5433  |
| FastAPI    | 8742  |
| Next.js    | 43123 |

## Quick start

### 1. PostgreSQL

From the project root:

```bash
docker compose up -d
```

Connection string (default): `postgresql://todo:todo@localhost:5433/todo`

### 2. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --host 0.0.0.0 --port 8742
```

API docs: http://localhost:8742/docs

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:43123

## Environment variables

**`backend/.env`** (see `.env.example`):

- `DATABASE_URL` — PostgreSQL URL
- `CORS_ORIGINS` — comma-separated browser origins (default includes the Next dev URL)

**`frontend/.env.local`** (see `.env.example`):

- `NEXT_PUBLIC_API_URL` — FastAPI base URL (default `http://localhost:8742`)

## API

REST endpoints on `/todos`:

- `GET /todos` — list
- `POST /todos` — create `{ "title": "..." }`
- `PATCH /todos/{id}` — update title and/or `completed`
- `DELETE /todos/{id}` — remove
