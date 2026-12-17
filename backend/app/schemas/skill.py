from pydantic import BaseModel, Field, ConfigDict
from typing import Literal


class SkillCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)

    proficiency: Literal[
        "Beginner",
        "Intermediate",
        "Advanced"
    ] = "Beginner"


class SkillUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)

    proficiency: Literal[
        "Beginner",
        "Intermediate",
        "Advanced"
    ] | None = None


class SkillResponse(BaseModel):
    id: int
    name: str
    proficiency: str
    student_id: int

    model_config = ConfigDict(from_attributes=True)