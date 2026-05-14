"""Orchestrator for coordinating the AI Software Engineer Team."""

import logging
from typing import Any, Dict, Iterator

from agents import PlannerAgent, CoderAgent, ReviewerAgent, TesterAgent
from services.llm_service import LLMServiceError

logger = logging.getLogger(__name__)


class OrchestratorError(Exception):
    """Custom exception for orchestrator errors."""

    pass


def run_team_stream(user_input: str, model: str | None = None) -> Iterator[Dict[str, Any]]:
    """Stream step-by-step orchestrator events as each agent completes."""
    logger.info("Starting streaming team orchestration")

    planner = PlannerAgent()
    coder = CoderAgent()
    reviewer = ReviewerAgent()
    tester = TesterAgent()

    try:
        yield {"event": "status", "message": "Planner started"}
        planner_output = planner.run(user_input, model=model)
        plan = planner_output["plan"]
        yield {"event": "plan", "data": plan}

        yield {"event": "status", "message": "Coder started"}
        coder_output = coder.run(user_input, plan, model=model)
        code = coder_output["code"]
        yield {"event": "code", "data": code}

        yield {"event": "status", "message": "Reviewer started"}
        reviewer_output = reviewer.run(user_input, plan, code, model=model)
        review = reviewer_output["review"]
        yield {"event": "review", "data": review}

        yield {"event": "status", "message": "Tester started"}
        tester_output = tester.run(user_input, plan, code, review, model=model)
        tests = tester_output["tests"]
        yield {"event": "tests", "data": tests}

        yield {
            "event": "complete",
            "data": {"plan": plan, "code": code, "review": review, "tests": tests},
        }
        logger.info("Streaming team orchestration completed successfully")
    except LLMServiceError as exc:
        logger.error("LLM service error in streaming orchestrator: %s", exc)
        raise OrchestratorError(f"Failed to execute team: {exc}") from exc
    except Exception as exc:
        logger.error("Unexpected streaming orchestrator error: %s", exc)
        raise OrchestratorError(f"Unexpected orchestrator error: {exc}") from exc


def run_team(user_input: str, model: str | None = None) -> Dict[str, Any]:
    """
    Run the AI Software Engineer Team to process user input.

    This function orchestrates the multi-agent workflow:
    User Input -> Planner -> Coder -> Reviewer -> Tester

    Args:
        user_input: User request or prompt

    Returns:
        Structured response with plan, code, review, and tests

    Raises:
        OrchestratorError: If team execution fails
    """
    logger.info("Starting team orchestration")

    planner = PlannerAgent()
    coder = CoderAgent()
    reviewer = ReviewerAgent()
    tester = TesterAgent()

    try:
        logger.info("Running planner agent")
        planner_output = planner.run(user_input, model=model)
        plan = planner_output["plan"]

        logger.info("Running coder agent")
        coder_output = coder.run(user_input, plan, model=model)
        code = coder_output["code"]

        logger.info("Running reviewer agent")
        reviewer_output = reviewer.run(user_input, plan, code, model=model)
        review = reviewer_output["review"]

        logger.info("Running tester agent")
        tester_output = tester.run(user_input, plan, code, review, model=model)
        tests = tester_output["tests"]

        result = {"plan": plan, "code": code, "review": review, "tests": tests}

        logger.info("Team orchestration completed successfully")
        return result

    except LLMServiceError as e:
        logger.error(f"LLM service error in orchestrator: {str(e)}")
        raise OrchestratorError(f"Failed to execute team: {str(e)}")
    except Exception as e:
        logger.error(f"Unexpected error in orchestrator: {str(e)}")
        raise OrchestratorError(f"Unexpected orchestrator error: {str(e)}")
