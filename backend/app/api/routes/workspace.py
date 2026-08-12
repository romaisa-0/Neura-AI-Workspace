from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.connection import get_db
from app.database.models import Project


router = APIRouter(
    prefix="/workspace",
    tags=["Workspace"]
)


@router.get("/sidebar")
async def get_sidebar_workspace(
    db: AsyncSession = Depends(get_db),
):

    result = await db.execute(
        select(Project)
        .where(
            Project.is_archived == False
        )
        .order_by(
            Project.updated_at.desc()
        )
    )

    projects = result.scalars().all()


    active_project = None

    continue_working = []


    for project in projects:

        project_data = {
            "id": project.id,
            "title": project.name,
            "lastDiscussed": project.last_discussed,
            "nextStep": project.next_step,
            "updatedAt": project.updated_at
        }


        if project.is_active:
            active_project = {
                "id": project.id,
                "name": project.name
            }


        continue_working.append(project_data)



    return {
        "activeProject": active_project,
        "continueWorking": continue_working,
        "recentChats": []
    }