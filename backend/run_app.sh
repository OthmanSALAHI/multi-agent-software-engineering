#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$ROOT_DIR/.." && pwd)"
VENV_DIR="$REPO_ROOT/.venv"

if [[ ! -d "$VENV_DIR" ]]; then
  echo "Error: virtual environment not found at $VENV_DIR"
  echo "Create it with: python3.11 -m venv .venv (from repo root)"
  exit 1
fi

if [[ ! -f "$ROOT_DIR/.env" && ! -f "$REPO_ROOT/.env" ]]; then
  echo "Warning: .env file not found in backend/ or repo root. Set GITHUB_TOKEN before running."
fi

# shellcheck source=/dev/null
source "$VENV_DIR/bin/activate"

cd "$ROOT_DIR"
exec python app.py
