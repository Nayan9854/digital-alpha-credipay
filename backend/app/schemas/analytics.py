from pydantic import BaseModel


class CategorySpend(BaseModel):
    category: str
    total: float


class MonthlySpend(BaseModel):
    month: str
    total: float
