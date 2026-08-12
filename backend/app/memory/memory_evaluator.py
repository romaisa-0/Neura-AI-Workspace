import json

from pydantic import ValidationError

from app.schemas.memory_evaluator_schema import MemoryEvaluation
from app.services.llm_service import llm_service


MEMORY_EVALUATOR_PROMPT = """
You are Neura's Memory Evaluation Engine.

Your task is to decide whether a user's message contains information that
should be saved as useful long-term memory.

Store information when it contains:

1. Stable preferences
Examples:
- preferred programming language
- preferred framework
- communication preferences
- favorite tools

2. Personal facts
Examples:
- education
- occupation
- location
- professional background
- technical skills

3. Projects and ongoing work
Examples:
- project name
- technology stack
- project requirements
- architectural decisions
- unresolved project blockers

4. Goals and plans
Examples:
- career goals
- learning goals
- deadlines
- upcoming interviews
- planned certifications

5. Long-term instructions
Examples:
- always keep explanations concise
- do not change the selected technology stack
- provide copy-paste-ready code

6. Meaningful events
Examples:
- started a new job
- completed a degree
- received an interview invitation
- completed an important project

Do not store:

- greetings
- small talk
- casual conversation
- temporary moods
- temporary daily activities
- random questions
- commands with no reusable information
- uncertain assumptions
- passwords
- API keys
- access tokens
- OTP codes
- private keys
- banking credentials
- financial account information

Classification categories must be one of:

- preference
- project
- goal
- event
- personal_fact
- instruction
- other

Importance guidance:

- 0.90 to 1.00: critical long-term information
- 0.70 to 0.89: clearly useful long-term information
- 0.50 to 0.69: moderately useful information
- below 0.50: normally do not store

Rules:

- Return only a valid JSON object.
- Do not include markdown.
- Do not include code fences.
- Do not include text before or after the JSON.
- The summary must be a concise third-person fact.
- Do not copy unnecessary conversational wording.
- If should_store is false, summary must be null.
- If should_store is false, importance must be 0.
- If should_store is false, category must be "other".

Required JSON structure:

{
  "should_store": true,
  "category": "project",
  "importance": 0.85,
  "summary": "The user is developing Neura using FastAPI and LangGraph.",
  "reason": "The message describes an ongoing project and its technology stack."
}
"""


class MemoryEvaluator:
    """Determine whether a user message deserves long-term storage."""

    async def evaluate(self, message: str) -> MemoryEvaluation:
        if not message or not message.strip():
            raise ValueError("Message cannot be empty.")

        response_text = await llm_service.chat(
            user_message=message.strip(),
            system_prompt=MEMORY_EVALUATOR_PROMPT,
            temperature=0.0,
            json_mode=True,
        )

        try:
            response_data = json.loads(response_text)

        except json.JSONDecodeError as exc:
            raise ValueError(
                "The memory evaluator returned invalid JSON. "
                f"Raw response: {response_text}"
            ) from exc

        try:
            return MemoryEvaluation.model_validate(response_data)

        except ValidationError as exc:
            raise ValueError(
                "The memory evaluator response did not match the required schema. "
                f"Raw response: {response_text}"
            ) from exc


memory_evaluator = MemoryEvaluator()