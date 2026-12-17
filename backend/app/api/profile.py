
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.student import Student
from app.schemas.student import (
    StudentResponse,
    StudentProfileUpdate
)
from app.api.dependencies import get_current_student


router = APIRouter(
    prefix="/api/v1/profile",
    tags=["Student Profile"]
)


# GET CURRENT STUDENT PROFILE
@router.get(
    "/",
    response_model=StudentResponse
)
def get_profile(
    current_student: Student = Depends(get_current_student)
):
    return current_student


# UPDATE CURRENT STUDENT PROFILE
@router.patch(
    "/",
    response_model=StudentResponse
)
def update_profile(
    profile_data: StudentProfileUpdate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    update_data = profile_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        if value is not None:
            setattr(current_student, field, value)

    db.commit()
    db.refresh(current_student)

    return current_student
