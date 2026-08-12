from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ProjectContextCreate(BaseModel):
    goal: str | None = None
    current_task: str | None = None
    tech_stack: list[str] = []
    decisions: list[str] = []
    notes: str | None = None


class ProjectContextResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True
    )

    id: str
    project_id: str

    goal: str | None
    current_task: str | None

    tech_stack: list[str] | None
    decisions: list[str] | None

    notes: str | None

    created_at: datetime
    updated_at: datetime