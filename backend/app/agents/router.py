def route_agent(state):

    message = state["message"].lower()


    planning_keywords = [
        "build",
        "create",
        "implement",
        "add",
        "make",
        "develop",
        "plan",
        "next",
    ]


    if any(
        keyword in message
        for keyword in planning_keywords
    ):
        return "planner"


    return "planner"