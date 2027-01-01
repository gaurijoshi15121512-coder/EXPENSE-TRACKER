import time

import bcrypt
from fastapi import APIRouter, Depends, HTTPException
from pymongo.errors import DuplicateKeyError

from database import sessions_collection, users_collection
from models.login_model import UserLogin
from models.user_model import UserRegister
from utils.auth import create_session, current_session

router = APIRouter()

# Failed logins per email: at most 5 in 5 minutes (resets when the server restarts)
failures = {}


@router.post("/register")
def register_user(user: UserRegister):
    password = user.password.encode("utf-8")
    if len(password) > 72:
        raise HTTPException(status_code=422, detail="Password is too long")

    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")

    try:
        users_collection.insert_one({
            "full_name": user.full_name,
            "email": user.email,
            "password": bcrypt.hashpw(password, bcrypt.gensalt()).decode("utf-8"),
        })
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="Email already registered")

    return {"message": "User registered successfully!"}


@router.post("/login")
def login_user(user: UserLogin):
    recent = [t for t in failures.get(user.email, []) if time.time() - t < 300]
    if len(recent) >= 5:
        raise HTTPException(status_code=429, detail="Too many attempts")

    existing = users_collection.find_one({"email": user.email})
    if not existing:
        raise HTTPException(status_code=404, detail="User not found")

    password = user.password.encode("utf-8")
    if len(password) > 72 or not bcrypt.checkpw(password, existing["password"].encode("utf-8")):
        failures[user.email] = recent + [time.time()]
        raise HTTPException(status_code=401, detail="Incorrect password")

    failures.pop(user.email, None)
    return {
        "name": existing["full_name"],
        "email": existing["email"],
        "token": create_session(existing["email"]),
    }


@router.post("/logout")
def logout_user(session=Depends(current_session)):
    sessions_collection.delete_one({"_id": session["_id"]})
    return {"message": "Logged out"}
