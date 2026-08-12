import asyncio
from typing import Any

import chromadb
from chromadb.api.models.Collection import Collection

from app.core.config import settings
from app.services.embedding_service import embedding_service


class ChromaService:
    """Store and search long-term memory embeddings in ChromaDB."""

    def __init__(self) -> None:
        self.client = chromadb.PersistentClient(
            path=settings.chroma_path
        )

        self.collection: Collection = (
            self.client.get_or_create_collection(
                name=settings.chroma_collection_name,
                metadata={
                    "description": "Neura long-term semantic memories",
                    "hnsw:space": "cosine",
                },
            )
        )

    async def upsert_memory(
        self,
        memory_id: str,
        document: str,
        user_id: str,
        category: str,
        importance: float,
        summary: str | None = None,
    ) -> None:
        """Create or update one memory vector."""

        clean_document = document.strip()

        if not clean_document:
            raise ValueError("Memory document cannot be empty.")

        embedding = await embedding_service.embed_text(
            clean_document
        )

        metadata: dict[str, Any] = {
            "user_id": user_id,
            "category": category,
            "importance": float(importance),
        }

        if summary:
            metadata["summary"] = summary

        await asyncio.to_thread(
            self.collection.upsert,
            ids=[memory_id],
            documents=[clean_document],
            embeddings=[embedding],
            metadatas=[metadata],
        )

    async def search_memories(
        self,
        query: str,
        user_id: str,
        limit: int = 5,
    ) -> list[dict[str, Any]]:
        """Find memories semantically related to a query."""

        clean_query = query.strip()

        if not clean_query:
            raise ValueError("Search query cannot be empty.")

        safe_limit = max(1, min(limit, 20))

        query_embedding = await embedding_service.embed_text(
            clean_query
        )

        collection_count = await asyncio.to_thread(
            self.collection.count
        )

        if collection_count == 0:
            return []

        result_limit = min(safe_limit, collection_count)

        results = await asyncio.to_thread(
            self.collection.query,
            query_embeddings=[query_embedding],
            n_results=result_limit,
            where={"user_id": user_id},
            include=[
                "documents",
                "metadatas",
                "distances",
            ],
        )

        ids = results.get("ids", [[]])[0]
        documents = results.get("documents", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0]
        distances = results.get("distances", [[]])[0]

        memories: list[dict[str, Any]] = []

        for memory_id, document, metadata, distance in zip(
            ids,
            documents,
            metadatas,
            distances,
        ):
            similarity = max(
                0.0,
                min(1.0, 1.0 - float(distance)),
            )

            memories.append(
                {
                    "memory_id": memory_id,
                    "document": document,
                    "metadata": metadata or {},
                    "distance": float(distance),
                    "similarity": round(similarity, 4),
                }
            )

        return memories

    async def delete_memory(
        self,
        memory_id: str,
    ) -> None:
        """Delete a memory vector from ChromaDB."""

        await asyncio.to_thread(
            self.collection.delete,
            ids=[memory_id],
        )

    async def count_memories(self) -> int:
        """Return the number of vector memories."""

        return await asyncio.to_thread(
            self.collection.count
        )


chroma_service = ChromaService()