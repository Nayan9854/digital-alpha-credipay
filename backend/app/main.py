from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.analytics import router as analytics_router
from app.api.rewards import router as rewards_router
from app.api.transactions import router as transactions_router
from app.config import settings
from app.database import Base, engine
from app.models import Redemption, Reward, Transaction, User  # noqa: F401


app = FastAPI(
    title="CrediPay API",
    version="1.0.0",
    description="REST API for the Digital Alpha take-home assignment.",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://digital-alpha-credipay.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


app.include_router(transactions_router)
app.include_router(analytics_router)
app.include_router(rewards_router)