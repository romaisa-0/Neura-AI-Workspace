from __future__ import annotations

from typing import Any


DUPLICATE_SIMILARITY_THRESHOLD = 0.82


def normalize_memory_text(text: str) -> str:
    """Normalize memory text for reliable comparison."""

    return " ".join(text.lower().strip().split())


def is_exact_duplicate(
    new_memory: str,
    existing_memory: str,
) -> bool:
    """Check whether two memories are textually identical."""

    return normalize_memory_text(new_memory) == normalize_memory_text(
        existing_memory
    )


def extract_similarity(result: dict[str, Any]) -> float:
    """
    Extract similarity from a vector-search result.

    Supports either:
    - similarity score directly
    - Chroma distance, converted using 1 - distance
    """

    if result.get("similarity") is not None:
        return float(result["similarity"])

    if result.get("score") is not None:
        return float(result["score"])

    if result.get("distance") is not None:
        distance = float(result["distance"])
        return max(0.0, min(1.0, 1.0 - distance))

    return 0.0


def find_duplicate_memory(
    new_memory: str,
    search_results: list[dict[str, Any]],
    threshold: float = DUPLICATE_SIMILARITY_THRESHOLD,
) -> dict[str, Any] | None:
    """
    Find the strongest duplicate candidate from semantic-search results.
    """

    best_match: dict[str, Any] | None = None
    best_similarity = 0.0

    for result in search_results:
        existing_text = str(
            result.get("memory")
            or result.get("content")
            or result.get("document")
            or result.get("text")
            or ""
        ).strip()

        if not existing_text:
            continue

        similarity = extract_similarity(result)

        if is_exact_duplicate(new_memory, existing_text):
            candidate = dict(result)
            candidate["similarity"] = 1.0
            return candidate

        if similarity >= threshold and similarity > best_similarity:
            best_match = dict(result)
            best_match["similarity"] = similarity
            best_similarity = similarity

    return best_match