from sqlalchemy import delete, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import Memory, MemoryCategory
from app.schemas.memory_schema import MemoryCreate, MemoryUpdate


class MemoryRepository:
    """Database operations for persistent memories."""

    @staticmethod
    async def create(
        db: AsyncSession,
        memory_data: MemoryCreate,
        user_id: str = "default-user",
    ) -> Memory:
        memory = Memory(
            user_id=user_id,
            **memory_data.model_dump(),
        )

        db.add(memory)
        await db.commit()
        await db.refresh(memory)

        return memory

    @staticmethod
    async def get_by_id(
        db: AsyncSession,
        memory_id: str,
        user_id: str = "default-user",
    ) -> Memory | None:
        statement = select(Memory).where(
            Memory.id == memory_id,
            Memory.user_id == user_id,
        )

        result = await db.execute(statement)

        return result.scalar_one_or_none()

    @staticmethod
    async def list_memories(
        db: AsyncSession,
        user_id: str = "default-user",
        category: MemoryCategory | None = None,
        is_pinned: bool | None = None,
        limit: int = 100,
        offset: int = 0,
    ) -> tuple[list[Memory], int]:
        conditions = [Memory.user_id == user_id]

        if category is not None:
            conditions.append(Memory.category == category)

        if is_pinned is not None:
            conditions.append(Memory.is_pinned == is_pinned)

        statement = (
            select(Memory)
            .where(*conditions)
            .order_by(
                Memory.is_pinned.desc(),
                Memory.importance.desc(),
                Memory.created_at.desc(),
            )
            .offset(offset)
            .limit(limit)
        )

        count_statement = (
            select(func.count())
            .select_from(Memory)
            .where(*conditions)
        )

        result = await db.execute(statement)
        count_result = await db.execute(count_statement)

        memories = list(result.scalars().all())
        total = count_result.scalar_one()

        return memories, total

    @staticmethod
    async def update(
        db: AsyncSession,
        memory: Memory,
        memory_data: MemoryUpdate,
    ) -> Memory:
        update_data = memory_data.model_dump(
            exclude_unset=True,
        )

        for field, value in update_data.items():
            setattr(memory, field, value)

        await db.commit()
        await db.refresh(memory)

        return memory

    @staticmethod
    async def delete(
        db: AsyncSession,
        memory_id: str,
        user_id: str = "default-user",
    ) -> bool:
        statement = delete(Memory).where(
            Memory.id == memory_id,
            Memory.user_id == user_id,
        )

        result = await db.execute(statement)
        await db.commit()

        return bool(result.rowcount)