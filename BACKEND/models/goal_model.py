from pydantic import BaseModel, Field
from datetime import date


class GoalCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    target_amount: float = Field(gt=0, allow_inf_nan=False)
    target_date: date


class Savings(BaseModel):
    amount: float = Field(gt=0, allow_inf_nan=False)
