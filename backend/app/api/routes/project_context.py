from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession


from app.database.connection import get_db
from app.schemas.project_context_schema import (
    ProjectContextCreate,
    ProjectContextResponse,
)

from app.services.project_context_service import (
    get_project_context,
    create_or_update_context,
)


router = APIRouter(
    prefix="/projects",
    tags=["Project Context"]
)



@router.get(
    "/{project_id}/context",
    response_model=ProjectContextResponse
)
async def fetch_context(
    project_id: str,
    db: AsyncSession = Depends(get_db)
):

    context = await get_project_context(
        db,
        project_id
    )

    if not context:
        raise HTTPException(
            status_code=404,
            detail="Project context not found"
        )


    return context



@router.post(
    "/{project_id}/context",
    response_model=ProjectContextResponse
)
async def save_context(
    project_id: str,
    context_data: ProjectContextCreate,
    db: AsyncSession = Depends(get_db)
):

    return await create_or_update_context(
        db,
        project_id,
        context_data
    )