from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.skill import Skill
from app.models.student import Student
from app.schemas.skill import SkillCreate, SkillUpdate, SkillResponse
from app.api.dependencies import get_current_student


router = APIRouter(
    prefix="/api/v1/skills",
    tags=["Student Skills"]
)


# Add a new skill
@router.post("/", response_model=SkillResponse, status_code=status.HTTP_201_CREATED)
def add_skill(
    skill_data: SkillCreate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    existing_skill = db.scalar(
        select(Skill).where(
            Skill.student_id == current_student.id,
            Skill.name.ilike(skill_data.name.strip())
        )
    )

    if existing_skill:
        raise HTTPException(
            status_code=409,
            detail="This skill already exists in your profile"
        )

    new_skill = Skill(
        name=skill_data.name.strip(),
        proficiency=skill_data.proficiency,
        student_id=current_student.id
    )

    db.add(new_skill)
    db.commit()
    db.refresh(new_skill)

    return new_skill


# Get all skills of the logged-in student
@router.get("/", response_model=list[SkillResponse])
def get_skills(
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    skills = db.scalars(
        select(Skill).where(
            Skill.student_id == current_student.id
        ).order_by(Skill.id)
    ).all()

    return skills


# Update a skill
@router.patch("/{skill_id}", response_model=SkillResponse)
def update_skill(
    skill_id: int,
    skill_data: SkillUpdate,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    skill = db.scalar(
        select(Skill).where(
            Skill.id == skill_id,
            Skill.student_id == current_student.id
        )
    )

    if not skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    update_data = skill_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        if value is not None:
            setattr(skill, field, value.strip() if field == "name" else value)

    db.commit()
    db.refresh(skill)

    return skill


# Delete a skill
@router.delete("/{skill_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_skill(
    skill_id: int,
    current_student: Student = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    skill = db.scalar(
        select(Skill).where(
            Skill.id == skill_id,
            Skill.student_id == current_student.id
        )
    )

    if not skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    db.delete(skill)
    db.commit()

    return None