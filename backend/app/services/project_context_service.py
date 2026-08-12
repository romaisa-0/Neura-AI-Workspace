from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import ProjectContext
from app.schemas.project_context_schema import (
    ProjectContextCreate,
)


async def get_project_context(
    db: AsyncSession,
    project_id: str,
):

    result = await db.execute(
        select(ProjectContext)
        .where(
            ProjectContext.project_id == project_id
        )
    )

    return result.scalar_one_or_none()



async def create_or_update_context(
    db: AsyncSession,
    project_id: str,
    context_data: ProjectContextCreate,
):

    existing = await get_project_context(
        db,
        project_id
    )


    if existing:

        for key, value in context_data.model_dump().items():
            setattr(
                existing,
                key,
                value
            )

        await db.commit()
        await db.refresh(existing)

        return existing


    context = ProjectContext(
        project_id=project_id,
        **context_data.model_dump()
    )


    db.add(context)

    await db.commit()
    await db.refresh(context)

    return context