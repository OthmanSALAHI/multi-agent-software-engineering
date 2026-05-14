"""Shared LLM service for GitHub Models via OpenAI Python SDK."""

import logging
from typing import Optional

from openai import OpenAI, APIConnectionError, APITimeoutError, APIError, RateLimitError
from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type

from config.settings import settings

logger = logging.getLogger(__name__)


class LLMServiceError(Exception):
    """Custom exception for LLM service errors."""

    pass


class LLMService:
    """Service for interacting with the GitHub Models inference endpoint."""

    def __init__(self):
        """Initialize OpenAI client configured for GitHub Models."""
        self.model = settings.MODEL_NAME
        self.timeout_seconds = settings.REQUEST_TIMEOUT

        self.client = OpenAI(
            base_url=settings.BASE_URL,
            api_key=settings.GITHUB_TOKEN,
        )

        logger.info("LLMService initialized with model=%s base_url=%s", self.model, settings.BASE_URL)

    @retry(
        stop=stop_after_attempt(settings.MAX_RETRIES),
        wait=wait_exponential(multiplier=1, min=2, max=10),
        retry=retry_if_exception_type((APIConnectionError, APITimeoutError, RateLimitError)),
        reraise=True,
    )
    def _create_completion(
        self,
        *,
        model: Optional[str],
        system_prompt: str,
        user_prompt: str,
        temperature: float,
        max_tokens: int,
        top_p: float,
    ):
        resolved_model = model or self.model
        logger.info("LLM call start model=%s max_tokens=%s", resolved_model, max_tokens)
        return self.client.chat.completions.create(
            model=resolved_model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=temperature,
            max_tokens=max_tokens,
            top_p=top_p,
            timeout=self.timeout_seconds,
        )

    def generate_response(
        self,
        system_prompt: str,
        user_prompt: str,
        temperature: Optional[float] = None,
        max_tokens: Optional[int] = None,
        top_p: Optional[float] = None,
        model: Optional[str] = None,
    ) -> str:
        """Generate a clean text response from the configured model."""
        if not settings.GITHUB_TOKEN:
            raise LLMServiceError("GITHUB_TOKEN is not configured")

        resolved_temperature = settings.LLM_TEMPERATURE if temperature is None else temperature
        resolved_max_tokens = settings.LLM_MAX_TOKENS if max_tokens is None else max_tokens
        resolved_top_p = settings.LLM_TOP_P if top_p is None else top_p

        try:
            completion = self._create_completion(
                model=model,
                system_prompt=system_prompt,
                user_prompt=user_prompt,
                temperature=resolved_temperature,
                max_tokens=resolved_max_tokens,
                top_p=resolved_top_p,
            )

            if not completion.choices:
                raise LLMServiceError("Empty completion choices")

            message = completion.choices[0].message
            content = (message.content or "").strip()
            if not content:
                raise LLMServiceError("Model returned empty content")

            logger.info("LLM call success model=%s", self.model)
            return content
        except (APIConnectionError, APITimeoutError, RateLimitError) as exc:
            logger.error("Transient LLM error: %s", exc)
            raise LLMServiceError(f"Transient LLM error: {exc}") from exc
        except APIError as exc:
            logger.error("LLM API error: %s", exc)
            raise LLMServiceError(f"LLM API error: {exc}") from exc
        except Exception as e:
            logger.error("Unexpected LLM service error: %s", e)
            raise LLMServiceError(f"Unexpected LLM service error: {e}") from e


# Create global LLM service instance
llm_service = LLMService()
