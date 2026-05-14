"""Planner agent module."""

import logging
from typing import Dict

from services.llm_service import llm_service

logger = logging.getLogger(__name__)


class PlannerAgent:
    """Creates an implementation plan from user requirements."""

    system_prompt = (
        "You are Planner Agent in an AI software engineer team. "
        "Produce a clear, creative development plan with numbered steps, architecture decisions, "
        "and delivery milestones. Keep it actionable, concise, and inventive."
    )

    def run(self, user_input: str, model: str | None = None) -> Dict[str, str]:
        logger.info("Planner agent execution started")
        user_prompt = (
            "Create a software implementation plan for this request.\n\n"
            f"Request:\n{user_input}\n\n"
            "Output format:\n"
            "1) Objectives\n2) Step-by-step plan\n3) Risks and mitigations"
        )
        plan = llm_service.generate_response(self.system_prompt, user_prompt, model=model)
        logger.info("Planner agent execution completed")
        return {"plan": plan}
