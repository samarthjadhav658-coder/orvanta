from sqlalchemy import select

from app.db.database import SessionLocal
from app.models.student import Student
from app.models.skill import Skill
from app.core.security import hash_password

db = SessionLocal()

try:
    student = db.scalar(
        select(Student).where(
            Student.email == "rahul@example.com"
        )
    )

    if student is None:
        print("Student account not found!")
    else:
        student.password_hash = hash_password("Orvanta@2026!")
        db.commit()
        print("Password reset successfully!")

finally:
    db.close()