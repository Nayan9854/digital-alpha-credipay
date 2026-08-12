from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.reward import Reward
from app.models.user import User
from app.schemas.reward import (
    BalanceResponse,
    RedeemRequest,
    RedeemResponse,
    RewardResponse,
)
from app.services.reward_service import DEMO_USER_ID, redeem_reward

router = APIRouter(prefix="/api/rewards", tags=["Rewards"])


@router.get("", response_model=list[RewardResponse])
def list_rewards(db: Session = Depends(get_db)):
    return db.scalars(
        select(Reward).where(Reward.active.is_(True)).order_by(Reward.coin_cost)
    ).all()


@router.get("/balance", response_model=BalanceResponse)
def get_balance(db: Session = Depends(get_db)):
    user = db.get(User, DEMO_USER_ID)
    return BalanceResponse(balance=user.coin_balance if user else 0)


@router.post("/redeem", response_model=RedeemResponse)
def redeem(payload: RedeemRequest, db: Session = Depends(get_db)):
    reward, new_balance = redeem_reward(db, payload.reward_id)

    return RedeemResponse(
        message="Reward redeemed successfully.",
        reward=RewardResponse.model_validate(reward),
        new_balance=new_balance,
    )
