from langgraph.graph import END, START, StateGraph

from app.graph.nodes import GraphNodes
from app.graph.state import GraphState


def build_neura_graph():
    """Build and compile Neura's context-aware conversational graph."""

    workflow = StateGraph(GraphState)


    # Register nodes

    workflow.add_node(
        "retrieve_memory",
        GraphNodes.retrieve_memory,
    )


    workflow.add_node(
        "retrieve_project_context",
        GraphNodes.retrieve_project_context,
    )


    workflow.add_node(
        "select_agent",
        GraphNodes.select_agent,
    )


    workflow.add_node(
        "run_planner",
        GraphNodes.run_planner,
    )


    workflow.add_node(
        "generate_response",
        GraphNodes.generate_response,
    )


    workflow.add_node(
        "reflect_memory",
        GraphNodes.reflect_memory,
    )


    workflow.add_node(
        "evaluate_memory",
        GraphNodes.evaluate_memory,
    )


    # Workflow

    workflow.add_edge(
        START,
        "retrieve_memory",
    )


    workflow.add_edge(
        "retrieve_memory",
        "retrieve_project_context",
    )


    workflow.add_edge(
        "retrieve_project_context",
        "select_agent",
    )


    workflow.add_edge(
        "select_agent",
        "run_planner",
    )


    workflow.add_edge(
        "run_planner",
        "generate_response",
    )


    workflow.add_edge(
        "generate_response",
        "reflect_memory",
    )


    workflow.add_edge(
        "reflect_memory",
        "evaluate_memory",
    )


    workflow.add_edge(
        "evaluate_memory",
        END,
    )


    return workflow.compile()


neura_graph = build_neura_graph()