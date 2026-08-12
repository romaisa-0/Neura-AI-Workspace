import enum
import uuid
from datetime import datetime, timezone

from sqlalchemy import Boolean, DateTime, Enum, Float, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.connection import Base


def utc_now() -> datetime:
    """Return the current UTC time."""

    return datetime.now(timezone.utc)


class MemoryCategory(str, enum.Enum):
    preference = "preference"
    project = "project"
    goal = "goal"
    event = "event"
    personal_fact = "personal_fact"
    instruction = "instruction"
    other = "other"


class Memory(Base):
    """Persistent user memory stored by Neura."""

    __tablename__ = "memories"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
    )

    user_id: Mapped[str] = mapped_column(
        String(100),
        default="default-user",
        index=True,
    )

    content: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    summary: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    category: Mapped[MemoryCategory] = mapped_column(
        Enum(
            MemoryCategory,
            native_enum=False,
            length=50,
        ),
        default=MemoryCategory.other,
        index=True,
    )

    importance: Mapped[float] = mapped_column(
        Float,
        default=0.5,
    )

    is_pinned: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        index=True,
    )

    source: Mapped[str] = mapped_column(
        String(50),
        default="manual",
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