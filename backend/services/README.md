# services directory

## Purpose

Contains shared cross-cutting services used by multiple modules.

## Why this exists

Avoids duplicated integration logic and centralizes external API behavior.

## Files

- `llm_service.py`: Shared OpenAI SDK wrapper configured for GitHub Models.

## Responsibilities

- Initialize OpenAI client with GitHub Models base URL.
- Expose reusable `generate_response(...)`.
- Apply timeout, retry, and error handling.
- Return clean text responses to callers.
