
def test_get_all_records(client):
   
    response = client.get("/parking/")
    assert response.status_code == 200

def test_get_record_by_id(client):
    response = client.get("/parking/1")

    assert response.status_code == 200
    assert response.json()["record_id"] == 1


def test_get_record_not_found(client):
    response = client.get("/parking/999")

    assert response.status_code == 404


def test_create_record(client):
    payload = {
        "record_id": 11,
        "vehicle_id": 111,
        "slot_id": "P11",
        "entry_time": "2026-12-19T09:00:00",
        "exit_time": "2026-12-19T11:00:00",
        "amount": 40,
        "status": "completed"
    }

    response = client.post("/parking/", json=payload)

    assert response.status_code == 200
    assert response.json()["record_id"] == 11


def test_create_duplicate_record(client):
    payload = {
        "record_id": 1,
        "vehicle_id": 101,
        "slot_id": "P01",
        "entry_time": "2026-12-19T09:00:00",
        "exit_time": "2026-12-19T11:00:00",
        "amount": 40,
        "status": "completed"
    }

    response = client.post("/parking/", json=payload)

    assert response.status_code == 409


def test_create_invalid_record(client):
    payload = {
        "record_id": 12,
        "vehicle_id": 112,
        "slot_id": "P12",
        "entry_time": "2026-12-19T11:00:00",
        "exit_time": "2026-12-19T09:00:00",
        "amount": 40,
        "status": "completed"
    }

    response = client.post("/parking/", json=payload)

    assert response.status_code == 422


def test_update_record(client):
    payload = {
        "slot_id": "P05"
    }

    response = client.put("/parking/1", json=payload)

    assert response.status_code == 200
    assert response.json()["slot_id"] == "P05"


def test_update_record_not_found(client):
    payload = {
        "slot_id": "P05"
    }

    response = client.put("/parking/999", json=payload)

    assert response.status_code == 404


def test_delete_record(client):
    response = client.delete("/parking/1")

    assert response.status_code == 200
    assert response.json()["record_id"] == 1

    check = client.get("/parking/1")

    assert check.status_code == 404


def test_delete_record_not_found(client):
    response = client.delete("/parking/999")

    assert response.status_code == 404
