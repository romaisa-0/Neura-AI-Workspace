from fastapi import APIRouter
from pydantic import BaseModel


router = APIRouter(
    prefix="/chat",
    tags=["Chat"],
)


class ChatRequest(BaseModel):
    message: str
    user_id: str = "default-user"
    memory_limit: int = 5


@router.post("")
async def chat(request: ChatRequest):
    return {
        "response": f"Neura received: {request.message}",
        "user_id": request.user_id,
        "retrieved_memories": [],
        "reflection": None,
    }