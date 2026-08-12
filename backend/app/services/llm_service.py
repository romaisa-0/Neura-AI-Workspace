from groq import APIConnectionError, APIStatusError, AsyncGroq

from app.core.config import settings


class LLMService:
    """Central service for communicating with the configured LLM provider."""

    def __init__(self) -> None:
        if settings.llm_provider.lower() != "groq":
            raise ValueError(
                f"Unsupported LLM provider: {settings.llm_provider}"
            )

        if not settings.groq_api_key:
            raise ValueError(
                "GROQ_API_KEY is missing. Add it to backend/.env."
            )

        self.model = settings.llm_model

        self.client = AsyncGroq(
            api_key=settings.groq_api_key,
            timeout=30.0,
            max_retries=2,
        )

    async def chat(
        self,
        user_message: str,
        system_prompt: str | None = None,
        temperature: float = 0.1,
        json_mode: bool = False,
    ) -> str:
        """
        Generate a response from Groq.

        Args:
            user_message: The user input sent to the model.
            system_prompt: Optional system instructions.
            temperature: Response randomness.
            json_mode: Request a JSON object response.

        Returns:
            Generated response text.
        """

        messages: list[dict[str, str]] = []

        if system_prompt:
            messages.append(
                {
                    "role": "system",
                    "content": system_prompt,
                }
            )

        messages.append(
            {
                "role": "user",
                "content": user_message,
            }
        )

        request_options = {
            "model": self.model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": 800,
        }

        if json_mode:
            request_options["response_format"] = {
                "type": "json_object"
            }

        try:
            response = await self.client.chat.completions.create(
                **request_options
            )

        except APIConnectionError as exc:
            raise RuntimeError(
                "Could not connect to Groq. Check your internet connection."
            ) from exc

        except APIStatusError as exc:
            raise RuntimeError(
                f"Groq API error {exc.status_code}: {exc.message}"
            ) from exc

        content = response.choices[0].message.content

        if not content:
            raise ValueError("Groq returned an empty response.")

        return content.strip()


llm_service = LLMService()