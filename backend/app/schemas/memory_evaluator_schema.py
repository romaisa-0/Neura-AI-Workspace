from pydantic import BaseModel, Field, model_validator

from app.database.models import MemoryCategory


class MemoryEvaluation(BaseModel):
    """Structured result returned by the memory evaluator."""

    should_store: bool = Field(
        description="Whether the message should become long-term memory."
    )

    category: MemoryCategory = Field(
        default=MemoryCategory.other,
        description="The appropriate memory category.",
    )

    importance: float = Field(
        default=0.0,
        ge=0.0,
        le=1.0,
        description="Long-term usefulness score from 0 to 1.",
    )

    summary: str | None = Field(
        default=None,
        max_length=500,
        description="Concise third-person memory statement.",
    )

    reason: str = Field(
        min_length=2,
        max_length=500,
        description="Reason for storing or ignoring the message.",
    )

    @model_validator(mode="after")
    def normalize_ignored_memory(self) -> "MemoryEvaluation":
        """Ensure ignored messages cannot accidentally become memories."""

        if not self.should_store:
            self.category = MemoryCategory.other
            self.importance = 0.0
            self.summary = None

        return self


class MemoryEvaluateRequest(BaseModel):
    """Request body for automatic memory evaluation."""

    message: str = Field(
        min_length=1,
        max_length=5000,
    )

    user_id: str = Field(
        default="default-user",
        min_length=1,
        max_length=100,
    )


class MemoryEvaluateResponse(BaseModel):
    """Result returned after evaluation and optional storage."""

    evaluation: MemoryEvaluation
    stored: bool
    memory_id: str | None = None