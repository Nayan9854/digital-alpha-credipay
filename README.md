# CrediPay — Digital Alpha Take-Home

A full-stack credit-card payments, spending analytics, and rewards dashboard.

## Stack
- Frontend: Next.js + TypeScript + Tailwind CSS + Recharts
- Backend: Python + FastAPI + SQLAlchemy + Pydantic + psycopg
- Database: PostgreSQL

## Local setup

### 1. Backend
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
copy .env.example .env
# macOS/Linux: cp .env.example .env

# Put the supplied transactions.json at:
# backend/data/transactions.json

python seed.py
uvicorn app.main:app --reload
```

### 2. Frontend
```bash
cd frontend
npm install
copy .env.local.example .env.local
# macOS/Linux: cp .env.local.example .env.local
npm run dev
```

Open http://localhost:3000.

## Required environment variables

Backend:
`DATABASE_URL`

Frontend:
`NEXT_PUBLIC_API_URL`

## Seed
The one-command seed is:
```bash
python seed.py
```

It creates the schema, seeds the demo user/rewards, and imports the supplied transaction JSON.

## Notes
- The assignment requires PostgreSQL and a Python FastAPI/Flask backend.
- The transaction table uses server-side pagination/filtering/sorting.
- The table itself is hand-built rather than using a component-library table.
