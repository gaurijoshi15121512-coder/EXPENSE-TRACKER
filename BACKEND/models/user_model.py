from pydantic import BaseModel, EmailStr, Field

class UserRegister(BaseModel):
    full_name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    password: str = Field(min_length=6)
