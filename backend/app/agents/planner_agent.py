from typing import Any


async def planner_agent(
    state: dict[str, Any]
):

    message = state["message"]

    plan = {
        "goal": message,

        "steps": [
            "Understand requirements",
            "Break problem into smaller tasks",
            "Implement incrementally",
            "Test and improve"
        ],

        "priority": "high"
    }


    return {
        "plan": plan
    }