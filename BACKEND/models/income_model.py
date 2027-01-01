from pydantic import BaseModel, Field
from datetime import date


class IncomeCreate(BaseModel):
    amount: float = Field(gt=0, allow_inf_nan=False)
    source: str = Field(min_length=1, max_length=200)
    date: date
