# agents directory

## Purpose

Contains the AI team role implementations. Each file encapsulates one agent role with its own system prompt and output responsibility.

## Why this exists

This separation keeps role prompts independent and easier to tune without affecting the full pipeline logic.

## Files

- `planner_agent.py`: Creates implementation plans from user requests.
- `coder_agent.py`: Generates implementation code.
- `reviewer_agent.py`: Reviews generated code quality and risks.
- `tester_agent.py`: Produces unit tests for generated code.

## Design Notes

- Agents consume the shared LLM service from `services/llm_service.py`.
- Agents return structured output dictionaries.
- Orchestrator coordinates order and data passing between agents.
