from typing import Any

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    """Request body for Neura's memory-aware chat endpoint."""

    message: str = Field(
        min_length=1,
        max_length=5000,
    )

    user_id: str = Field(
        default="default-user",
        min_length=1,
        max_length=100,
    )

    memory_limit: int = Field(
        default=5,
        ge=1,
        le=10,
    )
    project_id: str | None = None
   


class RetrievedMemory(BaseModel):
    """One memory retrieved from ChromaDB."""

    memory_id: str
    document: str
    similarity: float
    metadata: dict[str, Any]


class ChatResponse(BaseModel):
    """Response returned by Neura's chat endpoint."""

    answer: str
    retrieved_memories: list[RetrievedMemory]

    memory_saved: bool = False
    saved_memory_id: str | None = None