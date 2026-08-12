import json
import logging
from typing import Any

from app.reflection.reflection_prompt import (
    REFLECTION_SYSTEM_PROMPT,
    build_reflection_prompt,
)
from app.reflection.reflection_schema import (
    ReflectionResponse,
    ReflectionResult,
)
from app.reflection.reflection_utils import find_duplicate_memory
from app.services.llm_service import llm_service
from app.vector_store.chroma_service import chroma_service


logger = logging.getLogger(__name__)


class ReflectionService:
    """Generate and validate long-term memory reflections."""

    async def reflect(
        self,
        message: str,
        user_id: str = "default-user",
        duplicate_limit: int = 5,
    ) -> ReflectionResponse:
        """
        Analyze a user message and detect whether the resulting
        canonical memory already exists in ChromaDB.
        """

        clean_message = message.strip()

        if not clean_message:
            return self._empty_response()

        try:
            reflection = await self._generate_reflection(
                message=clean_message
            )

            if (
                not reflection.should_reflect
                or not reflection.canonical_memory.strip()
            ):
                return ReflectionResponse(
                    reflected=False,
                    reflection=reflection,
                    duplicate_found=False,
                    existing_memory_id=None,
                )

            duplicate = await self._find_duplicate(
                canonical_memory=reflection.canonical_memory,
                user_id=user_id,
                limit=duplicate_limit,
            )

            return ReflectionResponse(
                reflected=True,
                reflection=reflection,
                duplicate_found=duplicate is not None,
                existing_memory_id=(
                    str(duplicate.get("memory_id"))
                    if duplicate
                    and duplicate.get("memory_id") is not None
                    else None
                ),
            )

        except Exception as exc:
            logger.exception(
                "Reflection failed for user '%s': %s",
                user_id,
                exc,
            )

            return self._empty_response()

    async def _generate_reflection(
        self,
        message: str,
    ) -> ReflectionResult:
        """Ask the LLM to generate a structured reflection."""

        prompt = build_reflection_prompt(message)

        response = await llm_service.chat(
            user_message=prompt,
            system_prompt=REFLECTION_SYSTEM_PROMPT,
            temperature=0.2,
            json_mode=True,
        )

        if isinstance(response, str):
            data: dict[str, Any] = json.loads(response)
        elif isinstance(response, dict):
            data = response
        else:
            raise TypeError(
                "LLM reflection response must be a JSON string or dictionary."
            )

        return ReflectionResult.model_validate(data)

    async def _find_duplicate(
        self,
        canonical_memory: str,
        user_id: str,
        limit: int,
    ) -> dict[str, Any] | None:
        """Search ChromaDB for an existing equivalent memory."""

        search_results = await chroma_service.search_memories(
            query=canonical_memory,
            user_id=user_id,
            limit=max(1, min(limit, 20)),
        )

        duplicate = find_duplicate_memory(
            new_memory=canonical_memory,
            search_results=search_results,
        )

        if duplicate:
            logger.info(
                "Duplicate memory found for user '%s': "
                "memory_id=%s similarity=%s",
                user_id,
                duplicate.get("memory_id"),
                duplicate.get("similarity"),
            )

        return duplicate

    @staticmethod
    def _empty_response() -> ReflectionResponse:
        """Return a safe response when reflection cannot be produced."""

        return ReflectionResponse(
            reflected=False,
            reflection=ReflectionResult(),
            duplicate_found=False,
            existing_memory_id=None,
        )


reflection_service = ReflectionService()