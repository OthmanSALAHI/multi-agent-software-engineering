# orchestrator directory

## Purpose

Implements the multi-agent execution workflow.

## Why this exists

Encapsulates sequence control and data flow between agents, while keeping route handlers and agent internals simple.

## Files

- `main.py`: Exposes `run_team(user_input)` and orchestrates agent chain.

## Workflow

1. Planner Agent
2. Coder Agent
3. Reviewer Agent
4. Tester Agent

Output is assembled into a final JSON object with `plan`, `code`, `review`, and `tests`.
