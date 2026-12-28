import os
import uuid
from datetime import datetime, timedelta, timezone

import hashlib
import hmac
import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pwdlib import PasswordHash
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.connections import get_db
from app.database.tables import FarmerProfile, RevokedToken, User

SECRET_KEY = os.environ["SECRET_KEY"]
password_hash = PasswordHash.recommended()
bearer = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return password_hash.hash(password)


def verify_password(password: str, hashed: str) -> bool:
    return password_hash.verify(password, hashed)


def fingerprint(user: User) -> str:
    # Changes when the password changes, so old tokens stop working
    return hmac.new(SECRET_KEY.encode(), user.password_hash.encode(), hashlib.sha256).hexdigest()


def create_token(user: User) -> str:
    payload = {
        "sub": str(user.id),
        "jti": uuid.uuid4().hex,
        "pwd": fingerprint(user),
        "exp": datetime.now(timezone.utc) + timedelta(minutes=30),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")



def get_token_data(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
    db: Session = Depends(get_db),
) -> dict:
    error = HTTPException(401, "Please log in.")
    if credentials is None:
        raise error
    try:
        data = jwt.decode(
            credentials.credentials, SECRET_KEY, algorithms=["HS256"],
            options={"require": ["sub", "jti", "exp"]},
        )
    except jwt.InvalidTokenError:
        raise error
    if db.scalar(select(RevokedToken).where(RevokedToken.jti == data["jti"])):
        raise error
    return data





def get_current_user(
    data: dict = Depends(get_token_data),
    db: Session = Depends(get_db),
) -> User:
    user = db.get(User, int(data["sub"]))
    if user is None or data.get("pwd") != fingerprint(user):
        raise HTTPException(401, "Please log in.")
    return user




def require_profile(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> User:
    if not db.scalar(select(FarmerProfile).where(FarmerProfile.user_id == user.id)):
        raise HTTPException(403, "Please complete your profile first.")
    return user





