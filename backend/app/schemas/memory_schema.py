from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.database.models import MemoryCategory


class MemoryCreate(BaseModel):
    content: str = Field(
        min_length=2,
        max_length=5000,
    )

    summary: str | None = Field(
        default=None,
        max_length=500,
    )

    category: MemoryCategory = MemoryCategory.other

    importance: float = Field(
        default=0.5,
        ge=0.0,
        le=1.0,
    )

    is_pinned: bool = False

    source: str = Field(
        default="manual",
        max_length=50,
    )


class MemoryUpdate(BaseModel):
    content: str | None = Field(
        default=None,
        min_length=2,
        max_length=5000,
    )

    summary: str | None = Field(
        default=None,
        max_length=500,
    )

    category: MemoryCategory | None = None

    importance: float | None = Field(
        default=None,
        ge=0.0,
        le=1.0,
    )

    is_pinned: bool | None = None


class MemoryResponse(BaseModel):
    id: str
    user_id: str
    content: str
    summary: str | None
    category: MemoryCategory
    importance: float
    is_pinned: bool
    source: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class MemoryListResponse(BaseModel):
    total: int
    memories: list[MemoryResponse]