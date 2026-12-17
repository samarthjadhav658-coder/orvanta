
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_student
from app.db.database import get_db
from app.models.student import Student

from app.schemas.student import (
    StudentCreate,
    StudentResponse,
    StudentLogin,
    TokenResponse
)

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


# ==================================
# STUDENT REGISTRATION
# ==================================

@router.post(
    "/register",
    response_model=StudentResponse,
    status_code=status.HTTP_201_CREATED
)
def register_student(
    student_data: StudentCreate,
    db: Session = Depends(get_db)
):
    existing_student = db.scalar(
        select(Student).where(
            Student.email == student_data.email
        )
    )

    if existing_student:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered"
        )

    new_student = Student(
        full_name=student_data.full_name,
        email=student_data.email,
        password_hash=hash_password(student_data.password)
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return new_student


# ==================================
# STUDENT LOGIN
# ==================================

@router.post(
    "/login",
    response_model=TokenResponse
)
def login_student(
    login_data: StudentLogin,
    db: Session = Depends(get_db)
):
    student = db.scalar(
        select(Student).where(
            Student.email == login_data.email
        )
    )

    if not student or not verify_password(
        login_data.password,
        student.password_hash
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )

    access_token = create_access_token(
        data={"sub": str(student.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# ==================================
# GET CURRENT STUDENT PROFILE
# PROTECTED ROUTE
# ==================================

@router.get(
    "/me",
    response_model=StudentResponse
)
def get_my_profile(
    current_student: Student = Depends(get_current_student)
):
    return current_student
