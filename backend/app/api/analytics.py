from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.transaction import Transaction
from app.schemas.analytics import CategorySpend, MonthlySpend

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])


@router.get("/category", response_model=list[CategorySpend])
def category_spend(db: Session = Depends(get_db)):
    rows = db.execute(
        select(
            Transaction.category,
            func.sum(Transaction.amount).label("total"),
        )
        .where(Transaction.status == "SUCCESS")
        .group_by(Transaction.category)
        .order_by(func.sum(Transaction.amount).desc())
    ).all()

    return [
        CategorySpend(category=category, total=float(total))
        for category, total in rows
    ]


@router.get("/monthly", response_model=list[MonthlySpend])
def monthly_spend(db: Session = Depends(get_db)):
    month_expr = func.to_char(Transaction.timestamp, "YYYY-MM")

    rows = db.execute(
        select(
            month_expr.label("month"),
            func.sum(Transaction.amount).label("total"),
        )
        .where(Transaction.status == "SUCCESS")
        .group_by(month_expr)
        .order_by(month_expr)
    ).all()

    return [
        MonthlySpend(month=month, total=float(total))
        for month, total in rows
    ]
