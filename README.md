# AI Software Engineer Team Backend

A production-ready Flask backend for a multi-agent AI system that uses the OpenAI Python SDK with the GitHub Models inference API.

## 1) What This Project Does

This backend receives a software request from a user, runs it through a team of AI agents, and returns a structured result.

The team flow is:

1. Planner Agent creates an implementation plan.
2. Coder Agent generates code from that plan.
3. Reviewer Agent audits and improves the generated code.
4. Tester Agent creates unit tests for the implementation.

Final output is returned as JSON:

```json
{
  "plan": "...",
  "code": "...",
  "review": "...",
  "tests": "..."
}
```

## 2) Core Architecture

The backend is split into independent layers:

- API Layer: HTTP endpoints for health checks and workflow execution.
- Orchestration Layer: Agent execution pipeline and result assembly.
- Agent Layer: Role-specific prompts and outputs.
- Service Layer: Shared LLM communication, retries, and error handling.
- Config Layer: Environment-driven runtime configuration.
- Observability Layer: Request logs, agent execution logs, and error logs.

LLM initialization style used in this project:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://models.github.ai/inference",
    api_key=os.getenv("GITHUB_TOKEN"),
)
```

## 3) Project Structure

```text
project_root/
├── agents/             # Multi-agent roles and prompts
├── api/                # Flask route handlers
├── config/             # Environment and runtime settings
├── logs/               # Application log output
├── orchestrator/       # Team workflow pipeline
├── services/           # Shared LLM integration service
├── tests/              # API tests
├── app.py              # Flask app entrypoint
├── run_app.sh          # Helper script to run app from .venv
├── requirements.txt    # Python dependencies
├── .env.example        # Environment template
└── README.md           # Master project documentation
```

Each main directory now includes its own `README.md` explaining purpose and responsibilities.

## 4) Prerequisites

1. Linux, macOS, or WSL with Bash.
2. Python 3.11+ installed.
3. pip installed.
4. GitHub token configured for GitHub Models access.

## 5) Step-by-Step Setup and Run

### Step 1: Go to project root

```bash
cd /mnt/d/projects/software-engineering
```

### Step 2: Create virtual environment

```bash
python3.11 -m venv .venv
```

### Step 3: Activate virtual environment

```bash
source .venv/bin/activate
```

Expected prompt usually contains `(.venv)`.

### Step 4: Install dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Create runtime environment file

```bash
cp .env.example .env
```

### Step 6: Edit `.env`

Set at least these values:

```env
GITHUB_TOKEN=your_token_here
MODEL_NAME=openai/gpt-4o
BASE_URL=https://models.github.ai/inference
API_PORT=5000
DEBUG=True
```

Optional tuning values:

```env
LOG_LEVEL=INFO
REQUEST_TIMEOUT=60
MAX_RETRIES=3
LLM_TEMPERATURE=0.2
LLM_MAX_TOKENS=1800
LLM_TOP_P=1.0
```

### Step 7: Run application (recommended)

Use helper script that activates `.venv` automatically:

```bash
./run_app.sh
```

### Step 8: Alternative run command

If `.venv` is already active:

```bash
python app.py
```

### Step 9: Verify service health

In a second terminal:

```bash
curl -X GET http://localhost:5000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

### Step 10: Run full AI team workflow

```bash
curl -X POST http://localhost:5000/run \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Build a Flask JWT authentication system"}'
```

Expected response shape:

```json
{
  "plan": "...",
  "code": "...",
  "review": "...",
  "tests": "..."
}
```

### Step 11: Run tests

```bash
pytest -v
```

## 6) API Endpoints

### GET /health

Purpose:
- Health check for service readiness.

Response:

```json
{
  "status": "ok"
}
```

### POST /run

Purpose:
- Executes full multi-agent workflow.

Request body:

```json
{
  "prompt": "Build a Flask JWT authentication system"
}
```

Success response:

```json
{
  "plan": "...",
  "code": "...",
  "review": "...",
  "tests": "..."
}
```

Error responses:
- `400` for invalid input.
- `500` for orchestration errors.
- `503` for LLM service issues.

## 7) Environment Variables Reference

- `GITHUB_TOKEN`: Required. Token used by OpenAI SDK against GitHub Models.
- `MODEL_NAME`: Model identifier. Example: `openai/gpt-4o`.
- `BASE_URL`: Should remain `https://models.github.ai/inference` unless intentionally overridden.
- `API_PORT`: Flask port.
- `DEBUG`: Flask debug mode.
- `LOG_LEVEL`: Logging level (`DEBUG`, `INFO`, `WARNING`, `ERROR`).
- `REQUEST_TIMEOUT`: LLM request timeout in seconds.
- `MAX_RETRIES`: Retry attempts for transient LLM failures.
- `LLM_TEMPERATURE`: Sampling temperature.
- `LLM_MAX_TOKENS`: Completion token limit.
- `LLM_TOP_P`: Nucleus sampling parameter.

## 8) Logging and Observability

Logs are written to:

- `logs/app.log`

What is logged:

- Incoming HTTP requests.
- HTTP responses and status codes.
- LLM call start/success/failure.
- Agent execution stage transitions.
- Exception traces for debugging.

## 9) Troubleshooting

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

## 10) How to Extend the System

1. Add a new agent file inside `agents/`.
2. Define clear role prompt and output contract.
3. Wire the new agent into `orchestrator/main.py`.
4. Update endpoint response schema if needed.
5. Add tests in `tests/`.
6. Update docs to keep architecture discoverable.

## 11) Security and Production Notes

1. Do not commit `.env`.
2. Keep `GITHUB_TOKEN` secret and rotate regularly.
3. Use least-privilege token scopes.
4. Use a production WSGI/ASGI runtime for deployment.
5. Add authentication/rate limiting in front of `/run` for public exposure.

## 12) Quick Command Checklist

```bash
cd /mnt/d/projects/software-engineering
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
./run_app.sh
```

