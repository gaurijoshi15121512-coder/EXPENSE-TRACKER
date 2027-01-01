from pydantic import BaseModel, Field
from datetime import date


class SavingCreate(BaseModel):
    amount: float = Field(gt=0, allow_inf_nan=False)
    note: str = Field(min_length=1, max_length=200)
    date: date
    goal_id: str = Field(default="", max_length=40)
