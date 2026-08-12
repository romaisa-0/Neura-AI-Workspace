from sqlalchemy.ext.asyncio import AsyncSession

from app.memory.memory_evaluator import memory_evaluator
from app.memory.memory_repository import MemoryRepository
from app.schemas.memory_evaluator_schema import MemoryEvaluateResponse
from app.schemas.memory_schema import MemoryCreate
from app.vector_store.chroma_service import chroma_service


class MemoryService:
    """Coordinate memory evaluation and persistent storage."""

    @staticmethod
    async def evaluate_and_store(
        db: AsyncSession,
        message: str,
        user_id: str = "default-user",
    ) -> MemoryEvaluateResponse:
        """
        Legacy memory-evaluation flow.

        This can still be used by the standalone memory evaluation endpoint.
        The LangGraph chat workflow will use store_reflected_memory instead.
        """

        evaluation = await memory_evaluator.evaluate(message)

        if not evaluation.should_store:
            return MemoryEvaluateResponse(
                evaluation=evaluation,
                stored=False,
                memory_id=None,
            )

        memory_data = MemoryCreate(
            content=message.strip(),
            summary=evaluation.summary,
            category=evaluation.category,
            importance=evaluation.importance,
            is_pinned=evaluation.importance >= 0.9,
            source="ai_evaluator",
        )

        memory = await MemoryRepository.create(
            db=db,
            memory_data=memory_data,
            user_id=user_id,
        )

        try:
            await chroma_service.upsert_memory(
                memory_id=str(memory.id),
                document=evaluation.summary or memory.content,
                user_id=user_id,
                category=evaluation.category.value,
                importance=evaluation.importance,
                summary=evaluation.summary,
            )

        except Exception as exc:
            await MemoryRepository.delete(
                db=db,
                memory_id=memory.id,
            )

            raise RuntimeError(
                "Memory was evaluated but could not be stored in ChromaDB."
            ) from exc

        return MemoryEvaluateResponse(
            evaluation=evaluation,
            stored=True,
            memory_id=memory.id,
        )

    @staticmethod
    async def store_reflected_memory(
        db: AsyncSession,
        canonical_memory: str,
        category: str,
        importance: float,
        reason: str,
        user_id: str = "default-user",
    ) -> str:
        """
        Store a canonical reflection in SQLite and ChromaDB.

        SQLite remains the source of truth while ChromaDB stores
        its semantic-search representation.
        """

        clean_memory = canonical_memory.strip()

        if not clean_memory:
            raise ValueError("Canonical memory cannot be empty.")

        safe_category = category.strip().lower() or "other"
        safe_importance = max(0.0, min(float(importance), 1.0))

        memory_data = MemoryCreate(
            content=clean_memory,
            summary=clean_memory,
            category=safe_category,
            importance=safe_importance,
            is_pinned=safe_importance >= 0.9,
            source="reflection_engine",
        )

        memory = await MemoryRepository.create(
            db=db,
            memory_data=memory_data,
            user_id=user_id,
        )

        try:
            await chroma_service.upsert_memory(
                memory_id=str(memory.id),
                document=clean_memory,
                user_id=user_id,
                category=safe_category,
                importance=safe_importance,
                summary=reason.strip() or clean_memory,
            )

        except Exception as exc:
            await MemoryRepository.delete(
                db=db,
                memory_id=memory.id,
            )

            raise RuntimeError(
                "Reflected memory could not be stored in ChromaDB."
            ) from exc

        return str(memory.id)


memory_service = MemoryService()