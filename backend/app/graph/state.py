from typing import Any, TypedDict


class GraphState(TypedDict, total=False):

    user_id: str
    message: str
    memory_limit: int
    db: Any


    # Memory
    retrieved_memories: list


    # Project awareness
    project_id: str | None
    project_context: dict | None


    # Agent system
    selected_agent: str | None
    plan: dict | None


    # Final response
    answer: str


    # Memory reflection
    memory_saved: bool
    saved_memory_id: str | None

    reflection: dict | None
    reflection_duplicate: bool
    reflection_memory_id: str | None