from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

SlotType = Literal["Bike", "Car", "SUV"]
SlotStatus = Literal["available", "occupied", "reserved"]


class Create_Slot(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )
    slot_id: str = Field(
        min_length=3,
        max_length=6,
        description="Slot ID",
        examples=["P04"]
    )
    slot_type: SlotType = Field(
        description="Type of Vehicle"
    )
    status: SlotStatus = Field(
        description="Position of Slot"
    )

    @field_validator("status", mode="before")
    @classmethod
    def normalize_status(cls, value: str) -> str:
        return value.lower() if isinstance(value, str) else value


class Update_Slot(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )
    slot_id: str | None = Field(
        default=None,
        min_length=3,
        max_length=6
    )
    slot_type: SlotType | None = None
    status: SlotStatus | None = None

    @field_validator("status", mode="before")
    @classmethod
    def normalize_status(cls, value: str | None) -> str | None:
        return value.lower() if isinstance(value, str) else value

class Slot_Response(BaseModel):
    slot_id: str
    slot_type: SlotType
    status: SlotStatus