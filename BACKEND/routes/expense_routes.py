from fastapi import APIRouter, Depends, HTTPException
from database import expenses_collection
from models.expense_model import ExpenseCreate
from utils.auth import current_email, owned

router = APIRouter()


@router.post("/expenses")
def add_expense(item: ExpenseCreate, email: str = Depends(current_email)):
    expenses_collection.insert_one({**item.model_dump(mode="json"), "email": email})
    return {"message": "Added"}


@router.get("/expenses")
def get_expense(email: str = Depends(current_email)):
    return [{**x, "_id": str(x["_id"])} for x in expenses_collection.find({"email": email})]


@router.put("/expenses/{item_id}")
def update_expense(item_id: str, item: ExpenseCreate, email: str = Depends(current_email)):
    result = expenses_collection.update_one(owned(item_id, email), {"$set": item.model_dump(mode="json")})
    if not result.matched_count:
        raise HTTPException(status_code=404, detail="Not found")
    return {"message": "Updated"}


@router.delete("/expenses/{item_id}")
def delete_expense(item_id: str, email: str = Depends(current_email)):
    if not expenses_collection.delete_one(owned(item_id, email)).deleted_count:
        raise HTTPException(status_code=404, detail="Not found")
    return {"message": "Deleted"}
