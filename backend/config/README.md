# config directory

## Purpose

Stores centralized runtime configuration and environment parsing.

## Why this exists

Provides a single source of truth for environment variables, defaults, and validation rules.

## Files

- `settings.py`: Loads `.env`, parses values, and validates required config.

## Responsibilities

- Expose strongly typed settings to all layers.
- Validate critical values (token, retry constraints, sampling ranges).
- Keep environment access out of business code.
