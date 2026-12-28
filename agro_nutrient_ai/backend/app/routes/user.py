from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session


from app.database.tables import RevokedToken
from app.services.security import get_token_data
from app.database.connections import get_db
from app.database.tables import User
from app.schemas.user import UserCreate, UserLogin, UserResponse
from app.services.security import (
    create_token, get_current_user, hash_password, verify_password
)

router = APIRouter(prefix="/api/auth", tags=["Users"])


@router.post("/register", response_model=UserResponse, status_code=201)
def register(data: UserCreate, db: Session = Depends(get_db)):
    user = User(
        full_name=data.full_name,
        email=data.email.lower(),
        password_hash=hash_password(data.password),
    )
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "This email is already registered.")
    db.refresh(user)
    return user


@router.post("/login")
def login(data: UserLogin, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == data.email.lower()))
    if user is None or not verify_password(data.password, user.password_hash):
        raise HTTPException(401, "Wrong email or password.")
    return {"access_token": create_token(user.id), "token_type": "bearer"}


@router.get("/me", response_model=UserResponse)
def me(user: User = Depends(get_current_user)):
    return user


@router.post("/logout")
def logout(data: dict = Depends(get_token_data), db: Session = Depends(get_db)):
    db.add(RevokedToken(jti=data["jti"]))
    db.commit()
    return {"success": True}