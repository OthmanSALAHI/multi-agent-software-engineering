# tests directory

## Purpose

Contains automated tests to validate API behavior and protect against regressions.

## Why this exists

Allows safe refactoring and verifies expected service contracts.

## Files

- `test_api.py`: Endpoint-level tests, including health check and request validation.

## Run

```bash
pytest -v
```

## Current Scope

- `GET /health` contract checks.
- Basic input validation checks for `POST /run`.
