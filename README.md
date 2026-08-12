# CrediPay — Digital Alpha Full Stack Assessment

A full-stack consumer credit-card payment dashboard built for the Digital Alpha Full Stack Engineer technical assessment.

CrediPay provides:

- Transaction exploration across 10,000 records
- Server-side pagination, filtering, searching, and sorting
- Spending analytics by category
- Interactive category-based filtering
- Credit-card reward coin tracking
- Reward catalogue and redemption flow
- Transaction detail modal
- Loading, empty, and error states
- PostgreSQL-backed persistence

---

## Tech Stack

### Frontend

- Next.js 15
- TypeScript
- Tailwind CSS
- Recharts
- Axios

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- psycopg
- Uvicorn

### Database

- PostgreSQL

### Development Tools

- Git
- GitHub
- Postman / Swagger UI
- Neon PostgreSQL for hosted PostgreSQL

---

# Project Structure

```text
digital-alpha-credipay/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analytics.py
│   │   │   ├── rewards.py
│   │   │   └── transactions.py
│   │   │
│   │   ├── models/
│   │   │   ├── redemption.py
│   │   │   ├── reward.py
│   │   │   ├── transaction.py
│   │   │   └── user.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── analytics.py
│   │   │   ├── reward.py
│   │   │   └── transaction.py
│   │   │
│   │   ├── services/
│   │   │   └── reward_service.py
│   │   │
│   │   ├── config.py
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── data/
│   │   ├── README.md
│   │   └── transactions.json
│   │
│   ├── .env.example
│   ├── requirements.txt
│   └── seed.py
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── rewards/
│   │   │   ├── transactions/
│   │   │   └── ui/
│   │   ├── lib/
│   │   └── types/
│   │
│   ├── package.json
│   └── tsconfig.json
│
├── AI-USAGE.md
├── ASSUMPTIONS.md
├── DECISIONS.md
├── README.md
└── .gitignore