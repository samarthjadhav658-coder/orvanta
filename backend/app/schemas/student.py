
from pydantic import BaseModel, EmailStr, Field, ConfigDict


# Data received during registration
class StudentCreate(BaseModel):
    full_name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128
    )


# Data received during login
class StudentLogin(BaseModel):
    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128
    )


# JWT token returned after successful login
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# Student data returned to the client
class StudentResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    college: str | None = None
    branch: str | None = None
    cgpa: float | None = None
    graduation_year: int | None = None

    model_config = ConfigDict(from_attributes=True)



# Data received when updating a student profile
class StudentProfileUpdate(BaseModel):
    full_name: str | None = Field(
        default=None,
        min_length=2,
        max_length=100
    )

    college: str | None = Field(
        default=None,
        max_length=150
    )

    branch: str | None = Field(
        default=None,
        max_length=100
    )

    cgpa: float | None = Field(
        default=None,
        ge=0,
        le=10
    )

    graduation_year: int | None = Field(
        default=None,
        ge=2000,
        le=2100
    )
