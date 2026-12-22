import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services import parking_services


@pytest.fixture
def client(monkeypatch, parking_data):

    def fake_load():
        return dict(parking_data)

    def fake_save(data):
        parking_data.clear()
        parking_data.update(data)

    monkeypatch.setattr(
        parking_services,
        "load_parking_Records",
        fake_load
    )

    monkeypatch.setattr(
        parking_services,
        "save_parking_Records",
        fake_save
    )

    return TestClient(app)