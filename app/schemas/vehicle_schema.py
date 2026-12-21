from pydantic import BaseModel , ConfigDict , Field ,field_validator
from typing import Literal

class Vehicle_Create(BaseModel):
    model_config =ConfigDict(
        str_strip_whitespace=True , 
        extra="forbid"
    )
    id : int = Field(
        min_length= 3 , 
        max_length=6 ,
        examples= [101 , 102] ,
        description="Vehicle ID"
    )
    user_id : int  = Field(
        ge= 1 , 
        examples=[1 ,2] ,
        description="User ID"
    )
    vehicle_number : Literal["TS09AB1234"] = Field(
        description="Vehicle Number"
    )
    vehicle_type : Literal["Bike", "Car"] = Field(
            description="Type of Vehicle"
    )
    @field_validator("vehicle_number")
    @classmethod
    def validate_vehicle_num(cls , value):
        if not len(value) != 10:
            raise ValueError("Invalid Vehicle Number")
        return  value

    @field_validator("vehicle_type")
    @classmethod
    def validate_vehicle_type(cls , value):
        veh = ["Bike" , "Car" ,"SUV"]
        if value not in veh:
            raise ValueError("Invalid Vehicle Type")
        return value

class Vehicle_Upate(BaseModel):
    model_config =ConfigDict(
            str_strip_whitespace=True , 
            extra="forbid"
        )
    id : int | None = Field(
        min_length= 3 , 
        max_length=6 ,
        examples= [101 , 102] ,
        description="Vehicle ID"
    )
    user_id : int | None = Field(
        ge= 1 , 
        examples=[1 ,2] ,
        description="User ID"
    )
    vehicle_number : Literal["TS09AB1234"] | None= Field(
        description="Vehicle Number"
    )
    vehicle_type : Literal["Bike", "Car"] | None = Field(
        description="Type of Vehicle"
    )

class Vehicle_Response(Vehicle_Create):
    id : int = Field(
        min_length= 3 , 
        max_length=6 ,
        examples= [101 , 102] ,
        description="Vehicle ID"
    )


