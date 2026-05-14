"""Flask API routes."""

import json
import logging

from flask import Blueprint, Response, jsonify, request, stream_with_context

from orchestrator import run_team, run_team_stream, OrchestratorError
from services.llm_service import LLMServiceError

logger = logging.getLogger(__name__)

api_blueprint = Blueprint("api", __name__)


def _extract_prompt():
    if not request.is_json:
        logger.warning("Request rejected because body is not JSON")
        return None, (jsonify({"error": "Request must be JSON"}), 400)

    payload = request.get_json(silent=True) or {}
    prompt = payload.get("prompt", "")
    if not isinstance(prompt, str) or not prompt.strip():
        logger.warning("Request rejected because prompt is missing")
        return None, (jsonify({"error": "'prompt' is required"}), 400)

    return prompt.strip(), None


@api_blueprint.get("/health")
def health():
    """Health endpoint."""
    return jsonify({"status": "ok"})


@api_blueprint.post("/run")
def run():
    """Run AI Software Engineer Team workflow."""
    prompt, error_response = _extract_prompt()
    if error_response:
        return error_response

    try:
        logger.info("/run request received")
        result = run_team(prompt)
        return jsonify(result), 200
    except OrchestratorError as exc:
        logger.exception("Orchestrator failure")
        return jsonify({"error": "orchestration_failed", "detail": str(exc)}), 500
    except LLMServiceError as exc:
        logger.exception("LLM service failure")
        return jsonify({"error": "llm_service_failed", "detail": str(exc)}), 503
    except Exception as exc:
        logger.exception("Unhandled /run failure")
        return jsonify({"error": "unexpected_error", "detail": str(exc)}), 500


@api_blueprint.post("/run/stream")
def run_stream():
    """Run workflow and stream step completion updates as NDJSON."""
    prompt, error_response = _extract_prompt()
    if error_response:
        return error_response

    def generate():
        try:
            for event in run_team_stream(prompt):
                yield json.dumps(event) + "\n"
        except (OrchestratorError, LLMServiceError) as exc:
            yield json.dumps({"event": "error", "detail": str(exc)}) + "\n"
        except Exception as exc:
            yield json.dumps({"event": "error", "detail": str(exc)}) + "\n"

    return Response(stream_with_context(generate()), mimetype="application/x-ndjson")
