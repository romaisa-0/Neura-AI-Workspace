import logging
from typing import Any

from sqlalchemy import select

from app.chat.prompt_builder import (
    NEURA_SYSTEM_PROMPT,
    build_user_prompt,
)
from app.database.models import ProjectContext
from app.graph.state import GraphState
from app.memory.memory_service import memory_service
from app.reflection.reflection_service import reflection_service
from app.services.llm_service import llm_service
from app.vector_store.chroma_service import chroma_service
from app.agents.router import route_agent
from app.agents.planner_agent import planner_agent
from app.agents.router import route_agent
from app.agents.planner_agent import planner_agent


logger = logging.getLogger(__name__)


def should_skip_memory_evaluation(message: str) -> bool:
    """
    Skip ordinary questions and commands that do not represent
    stable long-term user information.
    """

    clean_message = message.strip().lower()

    question_starters = (
        "what ",
        "when ",
        "where ",
        "who ",
        "why ",
        "how ",
        "which ",
        "do ",
        "does ",
        "did ",
        "can ",
        "could ",
        "would ",
        "should ",
        "is ",
        "are ",
        "am ",
        "was ",
        "were ",
    )

    return (
        not clean_message
        or clean_message.endswith("?")
        or clean_message.startswith(question_starters)
    )


class GraphNodes:
    """LangGraph nodes used in Neura's conversational workflow."""

    @staticmethod
    async def retrieve_memory(
        state: GraphState,
    ) -> dict[str, Any]:

        memories = await chroma_service.search_memories(
            query=state["message"],
            user_id=state["user_id"],
            limit=state["memory_limit"],
        )

        invalid_memory_phrases = (
            "not specified",
            "not provided",
            "unknown",
            "no information available",
            "cannot be determined",
        )

        useful_memories = [
            memory
            for memory in memories
            if memory.get("similarity", 0.0) >= 0.30
            and not any(
                phrase in memory.get("document", "").lower()
                for phrase in invalid_memory_phrases
            )
        ]

        return {
            "retrieved_memories": useful_memories,
        }


    @staticmethod
    async def retrieve_project_context(
        state: GraphState,
    ) -> dict[str, Any]:

        print("🔥 PROJECT CONTEXT NODE STARTED")

        project_id = state.get("project_id")

        print("PROJECT ID:", project_id)

        if not project_id:
            return {
                "project_context": None
            }


        result = await state["db"].execute(
            select(ProjectContext)
            .where(
                ProjectContext.project_id == project_id
            )
        )


        context = result.scalar_one_or_none()


        if not context:
            print("NO PROJECT CONTEXT FOUND")

            return {
                "project_context": None
            }


        project_context = {
            "goal": context.goal,
            "current_task": context.current_task,
            "tech_stack": context.tech_stack,
            "decisions": context.decisions,
            "notes": context.notes,
        }


        print(
            "🔥 PROJECT CONTEXT LOADED:",
            project_context
        )


        return {
            "project_context": project_context
        }



    @staticmethod
    async def generate_response(
        state: GraphState,
    ) -> dict[str, Any]:

        prompt = build_user_prompt(
            message=state["message"],
            memories=state.get(
                "retrieved_memories",
                []
            ),
            project_context=state.get(
                "project_context"
            ),
            plan=state.get(
                "plan"
            ),
        )


        answer = await llm_service.chat(
            user_message=prompt,
            system_prompt=NEURA_SYSTEM_PROMPT,
            temperature=0.3,
            json_mode=False,
        )


        return {
            "answer": answer,
        }



    @staticmethod
    async def reflect_memory(
        state: GraphState,
    ) -> dict[str, Any]:
        """
        Generate a canonical memory and detect semantic duplicates.
        """

        message = state.get(
            "message",
            ""
        ).strip()

        user_id = state.get(
            "user_id",
            "default-user"
        )


        if should_skip_memory_evaluation(message):

            return {
                "reflection": None,
                "reflection_duplicate": False,
                "reflection_memory_id": None,
            }


        try:

            result = await reflection_service.reflect(
                message=message,
                user_id=user_id,
            )


            return {
                "reflection": result.reflection.model_dump(),
                "reflection_duplicate": result.duplicate_found,
                "reflection_memory_id": result.existing_memory_id,
            }


        except Exception as exc:

            logger.warning(
                "Reflection node failed: %s",
                exc,
            )


            return {
                "reflection": None,
                "reflection_duplicate": False,
                "reflection_memory_id": None,
            }
        
    @staticmethod
    async def select_agent(
        state: GraphState,
    ) -> dict[str, Any]:

        selected = route_agent(state)

        return {
            "selected_agent": selected
        }
    
    @staticmethod
    async def run_planner(
        state: GraphState,
    ) -> dict[str, Any]:

        result = await planner_agent(
            state
        )

        return result


    @staticmethod
    async def evaluate_memory(
        state: GraphState,
    ) -> dict[str, Any]:
        """
        Store only meaningful, canonical, non-duplicate memory.
        """

        reflection = state.get(
            "reflection"
        )


        duplicate_found = state.get(
            "reflection_duplicate",
            False,
        )


        if not reflection:

            return {
                "memory_saved": False,
                "saved_memory_id": None,
            }


        should_reflect = bool(
            reflection.get(
                "should_reflect",
                False
            )
        )


        canonical_memory = str(
            reflection.get(
                "canonical_memory",
                ""
            )
        ).strip()


        if not should_reflect or not canonical_memory:

            return {
                "memory_saved": False,
                "saved_memory_id": None,
            }


        if duplicate_found:

            return {
                "memory_saved": False,
                "saved_memory_id": state.get(
                    "reflection_memory_id"
                ),
            }


        try:

            memory_id = await memory_service.store_reflected_memory(
                db=state["db"],
                canonical_memory=canonical_memory,
                category=str(
                    reflection.get(
                        "category",
                        "other"
                    )
                ),
                importance=float(
                    reflection.get(
                        "importance",
                        0.0
                    )
                ),
                reason=str(
                    reflection.get(
                        "reason",
                        ""
                    )
                ),
                user_id=state["user_id"],
            )


            return {
                "memory_saved": True,
                "saved_memory_id": memory_id,
            }


        except Exception as exc:

            logger.warning(
                "Reflected memory storage failed: %s",
                exc,
            )


            return {
                "memory_saved": False,
                "saved_memory_id": None,
            }
        
    @staticmethod
    async def select_agent(
        state: GraphState,
    ) -> dict[str, Any]:

        selected_agent = route_agent(state)

        print(
            "🤖 SELECTED AGENT:",
            selected_agent
        )

        return {
            "selected_agent": selected_agent
        }


    @staticmethod
    async def run_planner(
        state: GraphState,
    ) -> dict[str, Any]:

        print("🧠 PLANNER AGENT RUNNING")

        result = await planner_agent(
            state
        )

        print(
            "📋 PLAN CREATED:",
            result.get("plan")
        )

        return result
        
    