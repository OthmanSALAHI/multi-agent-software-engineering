"""Reviewer agent module."""

import logging
from typing import Dict

from services.llm_service import llm_service

logger = logging.getLogger(__name__)


class ReviewerAgent:
    """Reviews generated code and suggests improvements."""

    system_prompt = (
        "You are Reviewer Agent in an AI software engineer team. "
        "Review code for correctness, maintainability, security, performance, and creative polish."
    )

    def run(self, user_input: str, plan: str, code: str, model: str | None = None) -> Dict[str, str]:
        logger.info("Reviewer agent execution started")
        user_prompt = (
            "Review the generated code against the request and plan.\n\n"
            f"Request:\n{user_input}\n\n"
            f"Plan:\n{plan}\n\n"
            f"Code:\n{code}\n\n"
            "Output format:\n"
            "- Findings\n- Suggested changes\n- Final quality verdict"
        )
        review = llm_service.generate_response(self.system_prompt, user_prompt, model=model)
        logger.info("Reviewer agent execution completed")
        return {"review": review}
