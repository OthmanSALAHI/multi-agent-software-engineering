"""Coder agent module."""

import logging
from typing import Dict

from services.llm_service import llm_service

logger = logging.getLogger(__name__)


class CoderAgent:
    """Generates implementation code from request and plan."""

    system_prompt = (
        "You are Coder Agent in an AI software engineer team. "
        "Generate production-grade code with robust error handling, clean structure, and creative implementation details."
    )

    def run(self, user_input: str, plan: str, model: str | None = None) -> Dict[str, str]:
        logger.info("Coder agent execution started")
        user_prompt = (
            "Generate implementation code based on the request and plan.\n\n"
            f"Request:\n{user_input}\n\n"
            f"Plan:\n{plan}\n\n"
            "Output only the code and brief inline comments where needed."
        )
        code = llm_service.generate_response(self.system_prompt, user_prompt, model=model)
        logger.info("Coder agent execution completed")
        return {"code": code}
