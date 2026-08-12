from datetime import datetime
from math import ceil

from fastapi import APIRouter, Depends, Query
from sqlalchemy import asc, desc, func, or_, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.transaction import Transaction
from app.schemas.transaction import TransactionListResponse, TransactionResponse

router = APIRouter(prefix="/api/transactions", tags=["Transactions"])


@router.get("", response_model=TransactionListResponse)
def list_transactions(
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=100),
    search: str | None = None,
    category: str | None = None,
    status: str | None = None,
    min_amount: float | None = Query(None, ge=0),
    max_amount: float | None = Query(None, ge=0),
    start_date: datetime | None = None,
    end_date: datetime | None = None,
    sort_by: str = Query("timestamp", pattern="^(timestamp|amount)$"),
    sort_order: str = Query("desc", pattern="^(asc|desc)$"),
    db: Session = Depends(get_db),
):
    conditions = []

    if search:
        conditions.append(Transaction.merchant.ilike(f"%{search}%"))
    if category and category != "ALL":
        conditions.append(Transaction.category == category)
    if status and status != "ALL":
        conditions.append(Transaction.status == status)
    if min_amount is not None:
        conditions.append(Transaction.amount >= min_amount)
    if max_amount is not None:
        conditions.append(Transaction.amount <= max_amount)
    if start_date is not None:
        conditions.append(Transaction.timestamp >= start_date)
    if end_date is not None:
        conditions.append(Transaction.timestamp <= end_date)

    total = db.scalar(
        select(func.count()).select_from(Transaction).where(*conditions)
    ) or 0

    sort_column = (
        Transaction.amount if sort_by == "amount" else Transaction.timestamp
    )
    ordering = desc(sort_column) if sort_order == "desc" else asc(sort_column)

    offset = (page - 1) * limit
    rows = db.scalars(
        select(Transaction)
        .where(*conditions)
        .order_by(ordering)
        .offset(offset)
        .limit(limit)
    ).all()

    return TransactionListResponse(
        items=[TransactionResponse.model_validate(row) for row in rows],
        page=page,
        limit=limit,
        total=total,
        total_pages=ceil(total / limit) if total else 0,
    )


@router.get("/{transaction_id}", response_model=TransactionResponse)
def get_transaction(transaction_id: int, db: Session = Depends(get_db)):
    row = db.get(Transaction, transaction_id)

    if row is None:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Transaction not found.")

    return row
