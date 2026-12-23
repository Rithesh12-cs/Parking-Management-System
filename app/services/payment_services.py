from fastapi import HTTPException, status

from app.utils.json_storage import load_parking_Records


def _payment_for_record(record_id: str, record: dict) -> dict:
    payment_id = int(record.get("record_id", record_id))
    return {
        "payment_id": payment_id,
        "record_id": int(record.get("record_id", record_id)),
        "vehicle_id": record["vehicle_id"],
        "amount": record["amount"],
        "payment_date": record.get("exit_time"),
    }


def get_payments() -> dict:
    payments = {}
    for record_id, record in load_parking_Records().items():
        if record.get("status") == "completed":
            payment = _payment_for_record(record_id, record)
            payments[str(payment["payment_id"])] = payment
    return payments


def get_payment(payment_id: int) -> dict:
    record = load_parking_Records().get(str(payment_id))
    if record is None or record.get("status") != "completed":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Payment with ID {payment_id} not found",
        )
    return _payment_for_record(str(payment_id), record)
