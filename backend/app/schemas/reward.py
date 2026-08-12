from pydantic import BaseModel, ConfigDict


class RewardResponse(BaseModel):
    id: int
    name: str
    description: str
    coin_cost: int
    reward_type: str
    active: bool

    model_config = ConfigDict(from_attributes=True)


class BalanceResponse(BaseModel):
    balance: int


class RedeemRequest(BaseModel):
    reward_id: int


class RedeemResponse(BaseModel):
    message: str
    reward: RewardResponse
    new_balance: int
