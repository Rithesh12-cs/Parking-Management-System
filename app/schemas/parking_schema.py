
from pydantic import BaseModel, Field, model_validator
from datetime import datetime
from typing import Literal

class Parking_Create(BaseModel):
    record_id: int = Field(
        ge=1,
        description="Record Number",
        examples=[1, 2]
    )
    vehicle_id: int = Field(
        ge=100,
        le=999999,
        examples=[101, 102],
        description="Vehicle ID"
    )
    slot_id: str = Field(
        min_length=3,
        max_length=6,
        description="Slot ID",
        examples=["P04"]
    )

    entry_time: datetime = Field(
        description="Vehicle entry date and time",
        examples=["2026-12-19T09:00:00"]
    )
    exit_time: datetime = Field(
        description="Vehicle exit date and time",
        examples=["2026-12-19T11:00:00"]
    )
    amount: int = Field(
        ge=0,
        examples=[20, 40],
        description="Parking Amount"
    )
    status: Literal["completed", "active"] = Field(
        description="Status of Vehicle Parking"
    )
    @model_validator(mode="after")
    def validate_time(self):
        if self.exit_time <= self.entry_time:
            raise ValueError(
                "Exit time must be later than entry time"
            )
        return self

class Parking_Update(BaseModel):
    record_id: int | None= Field(
            ge=1,
            description="Record Number",
            examples=[1, 2]
    )
    vehicle_id: int | None= Field(
            ge=100,
            le=999999,
            examples=[101, 102],
            description="Vehicle ID"
    )
    slot_id: str | None = Field(
            min_length=3,
            max_length=6,
            description="Slot ID",
            examples=["P04"]
    )
    
    entry_time: datetime |None = Field(
            description="Vehicle entry date and time",
            examples=["2026-12-19T09:00:00"]
    )
    exit_time: datetime | None = Field(
            description="Vehicle exit date and time",
            examples=["2026-12-19T11:00:00"]
    )
    amount: int | None= Field(
            ge=0,
            examples=[20, 40],
            description="Parking Amount"
    )
    status: Literal["completed", "active"] | None = Field(
            description="Status of Vehicle Parking"
    )

class Parking_Response(Parking_Create):
    record_id  : int 