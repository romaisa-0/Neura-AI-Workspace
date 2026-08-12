from sqlalchemy.ext.asyncio import AsyncSession

from app.graph.workflow import neura_graph
from app.schemas.chat_schema import (
    ChatResponse,
    RetrievedMemory,
)


class ChatService:
    """Run Neura's memory-aware LangGraph workflow."""

    async def chat(
        self,
        db: AsyncSession,
        message: str,
        user_id: str = "default-user",
        memory_limit: int = 5,
        project_id: str | None = None,
    ) -> ChatResponse:
        clean_message = message.strip()

        if not clean_message:
            raise ValueError("Message cannot be empty.")

        initial_state = {
            "user_id": user_id,
            "message": clean_message,
            "memory_limit": memory_limit,
            "db": db,
            "retrieved_memories": [],
            "answer": "",
            "memory_saved": False,
            "saved_memory_id": None,
            "project_id": project_id,
        }

        result = await neura_graph.ainvoke(initial_state)

        retrieved_memories = [
            RetrievedMemory(
                memory_id=memory["memory_id"],
                document=memory["document"],
                similarity=memory["similarity"],
                metadata=memory.get("metadata") or {},
            )
            for memory in result.get("retrieved_memories", [])
        ]

        return ChatResponse(
            answer=result["answer"],
            retrieved_memories=retrieved_memories,
            memory_saved=result.get("memory_saved", False),
            saved_memory_id=result.get("saved_memory_id"),
        )


chat_service = ChatService()