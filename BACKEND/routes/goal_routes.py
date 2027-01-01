from fastapi import APIRouter, Depends, HTTPException
from database import db
from models.goal_model import GoalCreate
from utils.auth import current_email, owned

router = APIRouter()

goals_collection = db["goals"]


@router.post("/goals")
def create_goal(goal: GoalCreate, email: str = Depends(current_email)):
    goals_collection.insert_one({**goal.model_dump(mode="json"), "email": email, "saved_amount": 0})
    return {"message": "Savings goal created successfully!"}


@router.get("/goals")
def get_goals(email: str = Depends(current_email)):
    return [{**g, "_id": str(g["_id"])} for g in goals_collection.find({"email": email})]


@router.delete("/goals/{goal_id}")
def delete_goal(goal_id: str, email: str = Depends(current_email)):
    if not goals_collection.delete_one(owned(goal_id, email)).deleted_count:
        raise HTTPException(status_code=404, detail="Goal not found")
    return {"message": "Goal deleted successfully!"}
