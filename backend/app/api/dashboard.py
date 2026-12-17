
from fastapi import APIRouter, Depends
from sqlalchemy import select, func
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.student import Student
from app.models.skill import Skill
from app.api.dependencies import get_current_student
from app.schemas.dashboard import DashboardSummaryResponse


router = APIRouter(
    prefix="/api/v1/dashboard",
    tags=["Dashboard"]
)


@router.get(
    "/summary",
    response_model=DashboardSummaryResponse
)
def get_dashboard_summary(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    # Count skills belonging to the logged-in student
    total_skills = db.scalar(
        select(func.count(Skill.id)).where(
            Skill.student_id == current_student.id
        )
    ) or 0

    # Fields used to calculate profile completion
    profile_fields = [
        current_student.full_name,
        current_student.college,
        current_student.branch,
        current_student.graduation_year,
        current_student.cgpa,
    ]

    total_profile_fields = len(profile_fields)

    completed_profile_fields = sum(
        1 for value in profile_fields
        if value is not None and value != ""
    )

    profile_completion = round(
        (completed_profile_fields / total_profile_fields) * 100
    )

    return {
        "student": {
            "full_name": current_student.full_name,
            "college": current_student.college,
            "branch": current_student.branch,
            "graduation_year": current_student.graduation_year,
            "cgpa": current_student.cgpa,
        },
        "profile_completion": profile_completion,
        "total_skills": total_skills,
        "completed_profile_fields": completed_profile_fields,
        "total_profile_fields": total_profile_fields,
    }
