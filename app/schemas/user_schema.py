from pydantic import BaseModel , ConfigDict ,Field , EmailStr ,field_validator

class User_Create(BaseModel):
    id : int  = Field(ge= 1 , examples=["1" , "2"] ,description="User ID")
    name : str = Field(min_length=3 ,max_length=10 , examples=["Rahul"] , description="Name of User")
    email : EmailStr = Field(description="User Email Details")
    phone : int =  Field(min_length=10 , description="User Phone Number" , examples=["9425415143"])

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        if not value.isdigit():
            raise ValueError("Phone number must contain only digits")
        if len(value) != 10:
            raise ValueError("Phone number must contain exactly 10 digits")
        return value
    @field_validator("email")
    @classmethod
    def validate_email(cls , value):
        if not value.endswith("@gmail.com"):
            raise ValueError("Only Gmail Address are valid")
        return value

class User_Update(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True ,
        extra="forbid"
    )
    id : int  | None = Field(ge= 1 , examples=["1" , "2"] ,description="User ID")
    name : str | None= Field(min_length=3 ,max_length=10 , examples=["Rahul"] , description="Name of User")
    email : EmailStr | None = Field(description="User Email Details")
    phone : int  | None=  Field(min_length=10 , description="User Phone Number" , examples=["9425415143"])

class User_Response(User_Create):
    id: int = Field(ge=1)