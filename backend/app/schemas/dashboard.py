
from pydantic import BaseModel


class DashboardStudent(BaseModel):
    full_name: str
    college: str | None = None
    branch: str | None = None
    graduation_year: int | None = None
    cgpa: float | None = None


class DashboardSummaryResponse(BaseModel):
    student: DashboardStudent
    profile_completion: int
    total_skills: int
    completed_profile_fields: int
    total_profile_fields: int
