import asyncio
from functools import lru_cache

from sentence_transformers import SentenceTransformer

from app.core.config import settings


class EmbeddingService:
    """Generate normalized vector embeddings for text."""

    def __init__(self) -> None:
        self.model_name = settings.embedding_model
        self._model: SentenceTransformer | None = None

    def _get_model(self) -> SentenceTransformer:
        """
        Load the embedding model only when it is first needed.

        Lazy loading prevents the model from slowing down application imports.
        """

        if self._model is None:
            self._model = SentenceTransformer(self.model_name)

        return self._model

    def _encode_sync(self, text: str) -> list[float]:
        """Synchronously generate an embedding vector."""

        clean_text = text.strip()

        if not clean_text:
            raise ValueError("Text cannot be empty.")

        model = self._get_model()

        embedding = model.encode(
            clean_text,
            normalize_embeddings=True,
            convert_to_numpy=True,
        )

        return embedding.astype(float).tolist()

    async def embed_text(self, text: str) -> list[float]:
        """
        Generate an embedding without blocking FastAPI's event loop.
        """

        return await asyncio.to_thread(
            self._encode_sync,
            text,
        )

    async def embed_many(
        self,
        texts: list[str],
    ) -> list[list[float]]:
        """Generate embeddings for multiple text values."""

        clean_texts = [
            text.strip()
            for text in texts
            if text and text.strip()
        ]

        if not clean_texts:
            raise ValueError("At least one valid text is required.")

        def encode_batch() -> list[list[float]]:
            model = self._get_model()

            embeddings = model.encode(
                clean_texts,
                normalize_embeddings=True,
                convert_to_numpy=True,
                show_progress_bar=False,
            )

            return embeddings.astype(float).tolist()

        return await asyncio.to_thread(encode_batch)


@lru_cache
def get_embedding_service() -> EmbeddingService:
    return EmbeddingService()


embedding_service = get_embedding_service()