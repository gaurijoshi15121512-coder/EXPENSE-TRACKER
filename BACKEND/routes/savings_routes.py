from fastapi import APIRouter, Depends, HTTPException
from database import db
from models.savings_model import SavingCreate
from utils.auth import current_email, owned

router = APIRouter()

savings_collection = db["savings"]


@router.post("/savings")
def add_saving(item: SavingCreate, email: str = Depends(current_email)):
    if item.goal_id and not db["goals"].find_one(owned(item.goal_id, email)):
        raise HTTPException(status_code=404, detail="Goal not found")
    savings_collection.insert_one({**item.model_dump(mode="json"), "email": email})
    return {"message": "Savings added!"}


@router.get("/savings")
def get_savings(email: str = Depends(current_email)):
    return [{**x, "_id": str(x["_id"])} for x in savings_collection.find({"email": email})]


@router.delete("/savings/{item_id}")
def delete_saving(item_id: str, email: str = Depends(current_email)):
    if not savings_collection.delete_one(owned(item_id, email)).deleted_count:
        raise HTTPException(status_code=404, detail="Not found")
    return {"message": "Savings entry deleted"}
