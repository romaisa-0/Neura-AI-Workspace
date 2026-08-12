from typing import TypedDict, Any


class AgentState(TypedDict):

    message: str

    project_context: dict | None

    memories: list[dict[str, Any]]

    selected_agent: str | None

    plan: dict | None