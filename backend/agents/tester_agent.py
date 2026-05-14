"""Tester agent module."""

import logging
from typing import Dict

from services.llm_service import llm_service

logger = logging.getLogger(__name__)


class TesterAgent:
    """Produces unit tests for generated code."""

    system_prompt = (
        "You are Tester Agent in an AI software engineer team. "
        "Produce practical, creative unit tests that validate expected behavior, edge cases, and failure modes."
    )

    def run(self, user_input: str, plan: str, code: str, review: str, model: str | None = None) -> Dict[str, str]:
        logger.info("Tester agent execution started")
        user_prompt = (
            "Generate unit tests for the produced implementation.\n\n"
            f"Request:\n{user_input}\n\n"
            f"Plan:\n{plan}\n\n"
            f"Code:\n{code}\n\n"
            f"Review:\n{review}\n\n"
            "Return runnable test code only."
        )
        tests = llm_service.generate_response(self.system_prompt, user_prompt, model=model)
        logger.info("Tester agent execution completed")
        return {"tests": tests}
