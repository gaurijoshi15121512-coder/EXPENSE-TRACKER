from fastapi import APIRouter, Depends, HTTPException
from database import db
from models.income_model import IncomeCreate
from utils.auth import current_email, owned

router = APIRouter()

income_collection = db["income"]


@router.post("/income")
def add_income(item: IncomeCreate, email: str = Depends(current_email)):
    income_collection.insert_one({**item.model_dump(mode="json"), "email": email})
    return {"message": "Added"}


@router.get("/income")
def get_income(email: str = Depends(current_email)):
    return [{**x, "_id": str(x["_id"])} for x in income_collection.find({"email": email})]


@router.put("/income/{item_id}")
def update_income(item_id: str, item: IncomeCreate, email: str = Depends(current_email)):
    result = income_collection.update_one(owned(item_id, email), {"$set": item.model_dump(mode="json")})
    if not result.matched_count:
        raise HTTPException(status_code=404, detail="Not found")
    return {"message": "Updated"}


@router.delete("/income/{item_id}")
def delete_income(item_id: str, email: str = Depends(current_email)):
    if not income_collection.delete_one(owned(item_id, email)).deleted_count:
        raise HTTPException(status_code=404, detail="Not found")
    return {"message": "Deleted"}
