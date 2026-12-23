from fastapi.testclient import TestClient

from app.main import app
from app.services import payment_services, slot_services


def test_slot_routes_read_filter_and_mutate_storage(monkeypatch):
    slots = {
        "P01": {"slot_id": "P01", "slot_type": "Car", "status": "available"},
        "P02": {"slot_id": "P02", "slot_type": "Bike", "status": "occupied"},
    }

    def save_slots(updated):
        slots.clear()
        slots.update(updated)

    monkeypatch.setattr(slot_services, "load_slots", lambda: dict(slots))
    monkeypatch.setattr(slot_services, "save_slots", save_slots)
    client = TestClient(app)

    assert client.get("/slots/").json() == slots
    assert client.get("/slots/available").json() == {"P01": slots["P01"]}

    created = client.post(
        "/slots/",
        json={"slot_id": "P03", "slot_type": "SUV", "status": "Available"},
    )
    assert created.status_code == 200
    assert created.json()["status"] == "available"

    updated = client.put("/slots/P02", json={"status": "Available"})
    assert updated.status_code == 200
    assert updated.json()["status"] == "available"

    deleted = client.delete("/slots/P02")
    assert deleted.status_code == 200
    assert deleted.json()["slot_id"] == "P02"
    assert "P02" not in slots


def test_payments_are_derived_from_completed_parking_records(monkeypatch):
    records = {
        "1": {
            "record_id": 1,
            "vehicle_id": 101,
            "entry_time": "2026-12-19T09:00:00",
            "exit_time": "2026-12-19T11:00:00",
            "amount": 100,
            "status": "completed",
        },
        "2": {
            "record_id": 2,
            "vehicle_id": 102,
            "entry_time": "2026-12-20T09:00:00",
            "exit_time": None,
            "amount": 0,
            "status": "active",
        },
    }
    monkeypatch.setattr(
        payment_services,
        "load_parking_Records",
        lambda: dict(records),
    )
    client = TestClient(app)

    payments = client.get("/payments/")
    assert payments.status_code == 200
    assert list(payments.json()) == ["1"]
    assert payments.json()["1"]["amount"] == 100
    assert payments.json()["1"]["payment_date"] == "2026-12-19T11:00:00"

    payment = client.get("/payments/1")
    assert payment.status_code == 200
    assert payment.json()["record_id"] == 1
    assert client.get("/payments/2").status_code == 404
