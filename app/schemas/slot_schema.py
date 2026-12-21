from pydantic import BaseModel, ConfigDict, Field
from typing import Literal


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
    slot_type: Literal["Bike", "Car"] = Field(
        description="Type of Vehicle"
    )
    status: Literal["Available", "Occupied", "Reserved"] = Field(
        description="Position of Slot"
    )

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
    slot_type: Literal["Bike", "Car"] | None = None
    status: Literal["Available", "Occupied", "Reserved"] | None = None

class Slot_Response(BaseModel):
    slot_id: str
    slot_type: Literal["Bike", "Car"]
    status: Literal["Available", "Occupied", "Reserved"]