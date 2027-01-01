import hashlib
import secrets
from datetime import datetime, timedelta, timezone

from bson import ObjectId
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from database import sessions_collection

bearer = HTTPBearer(auto_error=False)


def _hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def create_session(email: str) -> str:
    token = secrets.token_urlsafe(32)
    sessions_collection.insert_one({
        "token": _hash(token),
        "email": email,
        "expires_at": datetime.now(timezone.utc) + timedelta(days=7),
    })
    return token


def current_session(credentials: HTTPAuthorizationCredentials = Depends(bearer)):
    session = credentials and sessions_collection.find_one(
        {"token": _hash(credentials.credentials)}
    )
    if session:
        expires = session["expires_at"].replace(tzinfo=timezone.utc)
        if expires > datetime.now(timezone.utc):
            return session
    raise HTTPException(status_code=401, detail="Please log in again")


def current_email(session=Depends(current_session)) -> str:
    return session["email"]


def owned(item_id: str, email: str) -> dict:
    """Filter that only matches a record belonging to this user."""
    if not ObjectId.is_valid(item_id):
        raise HTTPException(status_code=400, detail="Invalid ID")
    return {"_id": ObjectId(item_id), "email": email}
