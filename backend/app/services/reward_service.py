from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.reward import Reward
from app.models.user import User


DEMO_USER_ID = 1


def redeem_reward(db: Session, reward_id: int):
    user = db.scalar(select(User).where(User.id == DEMO_USER_ID))
    reward = db.scalar(
        select(Reward).where(
            Reward.id == reward_id,
            Reward.active.is_(True),
        )
    )

    if user is None:
        raise HTTPException(status_code=404, detail="Demo user not found.")

    if reward is None:
        raise HTTPException(status_code=404, detail="Reward not found.")

    if user.coin_balance < reward.coin_cost:
        raise HTTPException(
            status_code=409,
            detail=f"Insufficient coins. You need {reward.coin_cost} coins.",
        )

    user.coin_balance -= reward.coin_cost
    db.commit()
    db.refresh(user)

    return reward, user.coin_balance
