# AI Software Engineer Team

![Python](https://img.shields.io/badge/python-3.11%2B-blue.svg)
![Flask](https://img.shields.io/badge/backend-Flask-black.svg)
![Next.js](https://img.shields.io/badge/frontend-Next.js-black.svg)
![License](https://img.shields.io/badge/license-proprietary-red.svg)

AI Software Engineer Team is a multi-agent development platform powered by the OpenAI Python SDK through the GitHub Models inference API.

Repository: [github.com/OthmanSALAHI/multi-agent-software-engineering](https://github.com/OthmanSALAHI/multi-agent-software-engineering)

## Overview

The system receives a software request, routes it through specialized agents, and streams the results into a React frontend.

Workflow:

1. Planner Agent creates a development plan.
2. Coder Agent generates the implementation.
3. Reviewer Agent improves and critiques the code.
4. Tester Agent produces validation tests.

The UI shows each step as it finishes, so the plan appears before the entire workflow is complete.

## Repository Layout

```text
project_root/
├── backend/            # Flask API, agents, orchestrator, shared LLM service
├── frontend/           # Next.js app that renders results and streams progress
├── run_app.sh          # Convenience launcher for the backend
├── .env                # Local backend configuration
└── README.md           # Repository guide
```

For module-specific documentation, see the README files inside each folder.

## Tech Stack

- Backend: Flask, OpenAI Python SDK, Tenacity, Pydantic
- Frontend: Next.js, React, TypeScript, Tailwind CSS, Framer Motion
- Models: GitHub Models via `https://models.github.ai/inference`

## Features

- Multi-agent workflow with Planner, Coder, Reviewer, and Tester roles
- Streaming backend events so each phase appears as it completes
- GitHub Models selection from the frontend
- Code-first result rendering in the frontend
- Clean logging and configurable runtime settings

## Platform Preview

![Platform preview 1](media/image.png)

![Platform preview 2](media/image%202.png)

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/OthmanSALAHI/multi-agent-software-engineering.git
cd multi-agent-software-engineering
```

### 2. Configure the backend

```bash
cp backend/.env.example .env
```

Then edit `.env` and set:

```env
GITHUB_TOKEN=your_github_models_token
MODEL_NAME=openai/gpt-4o
BASE_URL=https://models.github.ai/inference
API_PORT=5000
DEBUG=True
```

### 3. Install and run the backend

```bash
./run_app.sh
```

The backend will run on `http://localhost:5000`.

### 4. Install and run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`.

### 5. Open the UI

Visit `http://localhost:3000` and submit a prompt such as:

```text
Build a Flask JWT authentication system
```

## Backend API

### `GET /health`

Returns:

```json
{ "status": "ok" }
```

### `POST /run`

Runs the full workflow and returns the final JSON payload.

### `POST /run/stream`

Streams step-by-step updates as NDJSON so the frontend can show the plan immediately after it is generated.

Example request:

```bash
curl -X POST http://localhost:5000/run/stream \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Build a Flask JWT authentication system","model":"openai/gpt-4o"}'
```

## GitHub Models

The backend uses this client configuration:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://models.github.ai/inference",
    api_key=os.getenv("GITHUB_TOKEN"),
)
```

You can choose models such as:

- `openai/gpt-4o`
- `openai/gpt-4.1-mini`
- `meta/Llama-3.3-70B-Instruct`
- `mistral-ai/Mistral-large`
- `anthropic/claude-3.5-sonnet`

## Development Notes

- Backend source lives under [backend/](backend)
- Frontend source lives under [frontend/](frontend)
- Each directory contains its own README with module-level guidance
- The frontend consumes the backend stream endpoint and renders generated code as code, not markdown

## Environment Variables

- `GITHUB_TOKEN`: Required GitHub Models token
- `MODEL_NAME`: Default model name
- `BASE_URL`: GitHub Models base URL
- `API_PORT`: Backend port
- `DEBUG`: Enable Flask debug mode
- `LOG_LEVEL`: Logging verbosity
- `REQUEST_TIMEOUT`: LLM timeout in seconds
- `MAX_RETRIES`: Retry count for transient failures

## Logging

Runtime logs are written to:

- `backend/logs/app.log`

## Testing

Run backend tests from the backend directory:

```bash
cd backend
. ../.venv/bin/activate
pytest -q
```

Build the frontend from the frontend directory:

```bash
cd frontend
npm run build
```

## License

Copyright (c) 2026 OTHMAN SALAHI.

No rights are granted to use, copy, modify, distribute, sublicense, or sell the backend or its source code without explicit written permission from OTHMAN SALAHI.

The frontend is part of this repository and follows the same repository-level restriction unless stated otherwise in a separate written agreement.

## Troubleshooting

### Problem: `GITHUB_TOKEN environment variable is not set`

Fix:

1. Open `.env`.
2. Add `GITHUB_TOKEN=...`.
3. Restart app.

### Problem: Model/API call fails

Fix:

1. Confirm token has GitHub Models access.
2. Confirm `BASE_URL=https://models.github.ai/inference`.
3. Confirm model name is valid.
4. Check `logs/app.log` for full error details.

### Problem: Port already in use

Fix:

1. Change `API_PORT` in `.env`.
2. Restart app.

### Problem: Import errors

Fix:

1. Ensure virtual environment is active.
2. Reinstall dependencies: `pip install -r requirements.txt`.

## How to Extend the System

1. Add a new agent file inside `agents/`.
2. Define clear role prompt and output contract.
3. Wire the new agent into `orchestrator/main.py`.
4. Update endpoint response schema if needed.
5. Add tests in `tests/`.
6. Update docs to keep architecture discoverable.

## Security and Production Notes

1. Do not commit `.env`.
2. Keep `GITHUB_TOKEN` secret and rotate regularly.
3. Use least-privilege token scopes.
4. Use a production WSGI/ASGI runtime for deployment.
5. Add authentication/rate limiting in front of `/run` for public exposure.

## Quick Command Checklist

```bash
cd /mnt/d/projects/software-engineering
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
./run_app.sh
```

