from pydantic import BaseModel, Field


class ReflectionResult(BaseModel):
    """Structured reflection generated from a user's message."""

    should_reflect: bool = False

    canonical_memory: str = Field(
        default="",
        max_length=1000,
    )

    category: str = Field(
        default="other",
        max_length=50,
    )

    importance: float = Field(
        default=0.0,
        ge=0.0,
        le=1.0,
    )

    reason: str = Field(
        default="",
        max_length=500,
    )


class ReflectionResponse(BaseModel):
    """Final result returned by the reflection service."""

    reflected: bool = False
    reflection: ReflectionResult
    duplicate_found: bool = False
    existing_memory_id: str | None = None