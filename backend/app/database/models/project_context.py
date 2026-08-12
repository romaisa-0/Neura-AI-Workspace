import uuid
from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.connection import Base
from app.database.models.memory import utc_now


class ProjectContext(Base):
    __tablename__ = "project_contexts"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
    )

    project_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("projects.id"),
        nullable=False,
        index=True,
    )

    goal: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    current_task: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    tech_stack: Mapped[list | None] = mapped_column(
        JSON,
        nullable=True,
        default=list,
    )

    decisions: Mapped[list | None] = mapped_column(
        JSON,
        nullable=True,
        default=list,
    )

    notes: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        onupdate=utc_now,
    )