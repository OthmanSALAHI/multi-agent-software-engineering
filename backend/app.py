"""Application entrypoint for AI Software Engineer Team backend."""

import logging
import os
from logging.handlers import RotatingFileHandler

from flask import Flask, request

from api import api_blueprint
from config.settings import settings


def configure_logging() -> None:
    """Configure process-wide logging to file and stdout."""
    os.makedirs("logs", exist_ok=True)
    log_level = getattr(logging, settings.LOG_LEVEL, logging.INFO)

    formatter = logging.Formatter("%(asctime)s %(levelname)s [%(name)s] %(message)s")

    root_logger = logging.getLogger()
    root_logger.setLevel(log_level)
    root_logger.handlers.clear()

    file_handler = RotatingFileHandler("logs/app.log", maxBytes=10_485_760, backupCount=5)
    file_handler.setFormatter(formatter)
    file_handler.setLevel(log_level)

    console_handler = logging.StreamHandler()
    console_handler.setFormatter(formatter)
    console_handler.setLevel(log_level)

    root_logger.addHandler(file_handler)
    root_logger.addHandler(console_handler)


def create_app(testing: bool = False) -> Flask:
    """Application factory."""
    configure_logging()
    logger = logging.getLogger(__name__)

    if not testing:
        settings.validate()

    app = Flask(__name__)
    app.config["TESTING"] = testing
    app.register_blueprint(api_blueprint)

    @app.before_request
    def log_request() -> None:
        logging.getLogger("http").info(
            "request method=%s path=%s remote=%s",
            request.method,
            request.path,
            request.remote_addr,
        )

    @app.after_request
    def log_response(response):
        logging.getLogger("http").info(
            "response method=%s path=%s status=%s",
            request.method,
            request.path,
            response.status_code,
        )
        return response

    logger.info("Flask app created")
    return app


if __name__ == "__main__":
    app = create_app(testing=False)
    logging.getLogger(__name__).info(
        "Starting backend on port=%s debug=%s",
        settings.API_PORT,
        settings.DEBUG,
    )
    app.run(host="0.0.0.0", port=settings.API_PORT, debug=settings.DEBUG)
