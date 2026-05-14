# api directory

## Purpose

Defines Flask route handlers for external HTTP interaction.

## Why this exists

Keeps transport concerns (HTTP validation, request parsing, response formatting) separate from business orchestration.

## Files

- `routes.py`: Defines `/health` and `/run` endpoints.

## Responsibilities

- Validate request content type and payload.
- Return consistent JSON responses.
- Convert orchestration/service exceptions into HTTP status codes.
