"""Application settings and configuration."""

import os
from pydantic import BaseModel, Field
from dotenv import load_dotenv

_CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
_BACKEND_ROOT = os.path.dirname(_CURRENT_DIR)
_REPO_ROOT = os.path.dirname(_BACKEND_ROOT)

load_dotenv(os.path.join(_BACKEND_ROOT, ".env"))
load_dotenv(os.path.join(_REPO_ROOT, ".env"))


def _to_bool(value: str, default: bool) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


class Settings(BaseModel):
    """Application settings loaded from environment variables."""

    API_PORT: int = Field(default=5000)
    DEBUG: bool = Field(default=True)
    LOG_LEVEL: str = Field(default="INFO")

    GITHUB_TOKEN: str = Field(default="")
    MODEL_NAME: str = Field(default="openai/gpt-4o")
    BASE_URL: str = Field(default="https://models.github.ai/inference")

    REQUEST_TIMEOUT: float = Field(default=60.0)
    MAX_RETRIES: int = Field(default=3)
    LLM_TEMPERATURE: float = Field(default=0.2)
    LLM_MAX_TOKENS: int = Field(default=1800)
    LLM_TOP_P: float = Field(default=1.0)

    @classmethod
    def from_env(cls) -> "Settings":
        return cls(
            API_PORT=int(os.getenv("API_PORT", "5000")),
            DEBUG=_to_bool(os.getenv("DEBUG"), True),
            LOG_LEVEL=os.getenv("LOG_LEVEL", "INFO").upper(),
            GITHUB_TOKEN=os.getenv("GITHUB_TOKEN", ""),
            MODEL_NAME=os.getenv("MODEL_NAME", "openai/gpt-4o"),
            BASE_URL=os.getenv("BASE_URL", "https://models.github.ai/inference"),
            REQUEST_TIMEOUT=float(os.getenv("REQUEST_TIMEOUT", "60")),
            MAX_RETRIES=int(os.getenv("MAX_RETRIES", "3")),
            LLM_TEMPERATURE=float(os.getenv("LLM_TEMPERATURE", "0.2")),
            LLM_MAX_TOKENS=int(os.getenv("LLM_MAX_TOKENS", "1800")),
            LLM_TOP_P=float(os.getenv("LLM_TOP_P", "1.0")),
        )

    def validate(self) -> bool:
        """Validate critical settings."""
        if not self.GITHUB_TOKEN:
            raise ValueError("GITHUB_TOKEN environment variable is not set")
        if self.MAX_RETRIES < 1:
            raise ValueError("MAX_RETRIES must be >= 1")
        if not 0 <= self.LLM_TEMPERATURE <= 2:
            raise ValueError("LLM_TEMPERATURE must be in [0, 2]")
        if not 0 <= self.LLM_TOP_P <= 1:
            raise ValueError("LLM_TOP_P must be in [0, 1]")
        return True


settings = Settings.from_env()
