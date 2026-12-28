from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.connections import get_db
from app.database.tables import FarmerProfile, User
from app.schemas.profile import PasswordChange, ProfileUpdate
from app.services.security import get_current_user, hash_password, verify_password

router = APIRouter(prefix="/api/profile", tags=["Profile"])


def find_profile(db: Session, user_id: int):
    return db.scalar(select(FarmerProfile).where(FarmerProfile.user_id == user_id))


@router.get("")
def read_profile(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = find_profile(db, user.id)
    return {
        "full_name": user.full_name,
        "email": user.email,
        "phone": profile.phone if profile else None,
        "state": profile.state if profile else None,
        "lga": profile.lga if profile else None,
        "complete": profile is not None,
    }


@router.post("")
def save_profile(
    data: ProfileUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = find_profile(db, user.id) or FarmerProfile(user_id=user.id)
    user.full_name = data.full_name
    profile.phone, profile.state, profile.lga = data.phone, data.state, data.lga
    db.add(profile)
    db.commit()
    return {"success": True}


@router.post("/password")
def change_password(
    data: PasswordChange,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_password(data.current_password, user.password_hash):
        raise HTTPException(400, "Current password is wrong.")
    user.password_hash = hash_password(data.new_password)
    db.commit()
    return {"success": True}