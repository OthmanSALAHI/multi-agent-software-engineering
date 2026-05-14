"""API endpoint tests."""

import pytest

from app import create_app


@pytest.fixture
def client():
    app = create_app(testing=True)
    with app.test_client() as test_client:
        yield test_client


def test_health_returns_ok(client):
    response = client.get("/health")
    assert response.status_code == 200
    payload = response.get_json()
    assert payload["status"] == "ok"


def test_health_has_only_status_field(client):
    response = client.get("/health")
    payload = response.get_json()
    assert list(payload.keys()) == ["status"]


def test_run_requires_prompt(client):
    response = client.post("/run", json={})
    assert response.status_code == 400
