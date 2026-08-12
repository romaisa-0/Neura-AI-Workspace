from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    description: str | None = Field(default=None, max_length=2000)
    last_discussed: str | None = Field(default=None, max_length=300)
    next_step: str | None = Field(default=None, max_length=300)
    is_active: bool = False


class ProjectUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=150)
    description: str | None = Field(default=None, max_length=2000)
    last_discussed: str | None = Field(default=None, max_length=300)
    next_step: str | None = Field(default=None, max_length=300)
    is_active: bool | None = None
    is_archived: bool | None = None


class ProjectResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    name: str
    description: str | None
    last_discussed: str | None
    next_step: str | None
    is_active: bool
    is_archived: bool
    created_at: datetime
    updated_at: datetime