from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.vector_store.chroma_service import chroma_service

from app.database.connection import get_db
from app.database.models import MemoryCategory
from app.memory.memory_repository import MemoryRepository
from app.memory.memory_service import memory_service
from app.schemas.memory_evaluator_schema import (
    MemoryEvaluateRequest,
    MemoryEvaluateResponse,
)
from app.schemas.memory_schema import (
    MemoryCreate,
    MemoryListResponse,
    MemoryResponse,
    MemoryUpdate,
)


router = APIRouter(
    prefix="/memories",
    tags=["Memories"],
)


DatabaseSession = Annotated[
    AsyncSession,
    Depends(get_db),
]


@router.post(
    "",
    response_model=MemoryResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_memory(
    memory_data: MemoryCreate,
    db: DatabaseSession,
) -> MemoryResponse:
    """Manually create a memory."""

    memory = await MemoryRepository.create(
        db=db,
        memory_data=memory_data,
    )

    return MemoryResponse.model_validate(memory)


@router.get(
    "",
    response_model=MemoryListResponse,
)
async def list_memories(
    db: DatabaseSession,
    category: MemoryCategory | None = None,
    is_pinned: bool | None = None,
    limit: int = Query(default=100, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
) -> MemoryListResponse:
    """List stored memories."""

    memories, total = await MemoryRepository.list_memories(
        db=db,
        category=category,
        is_pinned=is_pinned,
        limit=limit,
        offset=offset,
    )

    return MemoryListResponse(
        total=total,
        memories=[
            MemoryResponse.model_validate(memory)
            for memory in memories
        ],
    )


@router.post(
    "/evaluate",
    response_model=MemoryEvaluateResponse,
)
async def evaluate_memory(
    request: MemoryEvaluateRequest,
    db: DatabaseSession,
) -> MemoryEvaluateResponse:
    """Evaluate a message and automatically store it when useful."""

    try:
        return await memory_service.evaluate_and_store(
            db=db,
            message=request.message,
            user_id=request.user_id,
        )

    except RuntimeError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(exc),
        ) from exc


@router.get(
    "/{memory_id}",
    response_model=MemoryResponse,
)
async def get_memory(
    memory_id: str,
    db: DatabaseSession,
) -> MemoryResponse:
    """Retrieve one memory."""

    memory = await MemoryRepository.get_by_id(
        db=db,
        memory_id=memory_id,
    )

    if memory is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Memory not found.",
        )

    return MemoryResponse.model_validate(memory)


@router.patch(
    "/{memory_id}",
    response_model=MemoryResponse,
)
async def update_memory(
    memory_id: str,
    memory_data: MemoryUpdate,
    db: DatabaseSession,
) -> MemoryResponse:
    """Update an existing memory."""

    memory = await MemoryRepository.get_by_id(
        db=db,
        memory_id=memory_id,
    )

    if memory is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Memory not found.",
        )

    updated_memory = await MemoryRepository.update(
        db=db,
        memory=memory,
        memory_data=memory_data,
    )

    return MemoryResponse.model_validate(updated_memory)


@router.delete(
    "/{memory_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_memory(
    memory_id: str,
    db: DatabaseSession,
) -> None:
    """Delete a stored memory from SQLite and ChromaDB."""

    memory = await MemoryRepository.get_by_id(
        db=db,
        memory_id=memory_id,
    )

    if memory is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Memory not found.",
        )

    try:
        await chroma_service.delete_memory(memory_id)

    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Could not delete memory from ChromaDB.",
        ) from exc

    deleted = await MemoryRepository.delete(
        db=db,
        memory_id=memory_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Memory could not be deleted from SQLite.",
        )@router.delete(
    "/{memory_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_memory(
    memory_id: str,
    db: DatabaseSession,
) -> None:
    """Delete a stored memory from SQLite and ChromaDB."""

    memory = await MemoryRepository.get_by_id(
        db=db,
        memory_id=memory_id,
    )

    if memory is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Memory not found.",
        )

    try:
        await chroma_service.delete_memory(memory_id)

    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Could not delete memory from ChromaDB.",
        ) from exc

    deleted = await MemoryRepository.delete(
        db=db,
        memory_id=memory_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Memory could not be deleted from SQLite.",
        )