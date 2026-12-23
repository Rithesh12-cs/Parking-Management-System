from datetime import datetime

from pydantic import BaseModel, Field


class Payment_Response(BaseModel):
    payment_id: int = Field(description="ID of the completed parking record")
    record_id: int = Field(description="Related parking record ID")
    vehicle_id: int
    amount: int = Field(ge=0)
    payment_date: datetime | None = None
