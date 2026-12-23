from fastapi import APIRouter

from app.schemas.payment_schema import Payment_Response
from app.services.payment_services import get_payment, get_payments

payment_router = APIRouter(prefix="/payments", tags=["payments"])


@payment_router.get("/", response_model=dict[str, Payment_Response])
def read_payments():
    return get_payments()


@payment_router.get("/{payment_id}", response_model=Payment_Response)
def read_payment(payment_id: int):
    return get_payment(payment_id)
