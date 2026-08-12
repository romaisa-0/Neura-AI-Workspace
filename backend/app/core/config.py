from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration loaded from environment variables."""

    app_name: str = "Neura API"
    app_version: str = "0.1.0"
    environment: str = "development"

    api_prefix: str = "/api/v1"
    frontend_url: str = "http://127.0.0.1:5500"

    database_url: str = "sqlite+aiosqlite:///./data/neura.db"

    chroma_path: str = "./chroma_data"
    chroma_collection_name: str = "neura_memories"
    embedding_model: str = "all-MiniLM-L6-v2"

    llm_provider: str = "groq"
    groq_api_key: str = ""
    llm_model: str = "llama-3.3-70b-versatile"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()