from pydantic import BaseModel , ConfigDict ,Field

class Create_Slot(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True , extra="forbid")

    slot_id : str = Field(min_length=3 , max_length=6 , description="Slot ID" ,examples=["P04"])
    slot_type : str = Field(gt= 1 , description="Type of Vehicle" , examples=["Bike"])
    status : str = Field(min_length= 3 , description="Position of Slot" ,examples=["Occupied"])

# class Update_Slot(BaseModel):


# class Slot_Response(BaseModel):
