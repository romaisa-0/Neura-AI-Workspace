from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import Project
from app.schemas.project_schema import ProjectCreate, ProjectUpdate


DEFAULT_USER_ID = "default-user"


async def create_project(
    db: AsyncSession,
    project_data: ProjectCreate,
    user_id: str = DEFAULT_USER_ID,
) -> Project:
    if project_data.is_active:
        await db.execute(
            update(Project)
            .where(Project.user_id == user_id)
            .values(is_active=False)
        )

    project = Project(
        user_id=user_id,
        **project_data.model_dump(),
    )

    db.add(project)
    await db.commit()
    await db.refresh(project)

    return project


async def get_projects(
    db: AsyncSession,
    user_id: str = DEFAULT_USER_ID,
    include_archived: bool = False,
) -> list[Project]:
    query = (
        select(Project)
        .where(Project.user_id == user_id)
        .order_by(Project.updated_at.desc())
    )

    if not include_archived:
        query = query.where(Project.is_archived.is_(False))

    result = await db.execute(query)

    return list(result.scalars().all())


async def get_project_by_id(
    db: AsyncSession,
    project_id: str,
    user_id: str = DEFAULT_USER_ID,
) -> Project | None:
    result = await db.execute(
        select(Project).where(
            Project.id == project_id,
            Project.user_id == user_id,
        )
    )

    return result.scalar_one_or_none()


async def update_project(
    db: AsyncSession,
    project: Project,
    project_data: ProjectUpdate,
) -> Project:
    update_data = project_data.model_dump(exclude_unset=True)

    if update_data.get("is_active") is True:
        await db.execute(
            update(Project)
            .where(
                Project.user_id == project.user_id,
                Project.id != project.id,
            )
            .values(is_active=False)
        )

    for field, value in update_data.items():
        setattr(project, field, value)

    await db.commit()
    await db.refresh(project)

    return project


async def delete_project(
    db: AsyncSession,
    project: Project,
) -> None:
    await db.delete(project)
    await db.commit()