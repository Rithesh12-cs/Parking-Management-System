import json
from pathlib import Path

def load_parking_Records() -> list:
    fp1 = Path("data/park_records.json")
    if not fp1.exists():
        return []
    with open(fp1,'r' ,encoding="utf-8") as f1:
        c1 = f1.read().strip()
        datapr = json.loads(c1) if c1 else []
        if not isinstance(datapr, list):
            return []
        return datapr
def save_parking_Records(parking_Records : list) ->None:
    fp1 = Path("data/park_records.json")
    fp1.parent.mkdir(parents=True, exist_ok=True)
    with open(fp1, "w", encoding="utf-8") as f1:
        json.dump(parking_Records, f1, indent=2)

def load_slots() -> dict:
    fp2 = Path("data/slots.json")
    if not fp2.exists():
        return {}
    with open(fp2 , 'r' , encoding="utf-8") as f2:
        c2 = f2.read().strip()
        dataslots = json.loads(c2) if c2 else {}
        if not isinstance(dataslots ,dict):
            return {}
        return dataslots

def save_slots(slots : dict) -> None:
    fp2 = Path("data/slots.json")
    fp2.parent.mkdir(parents=True , exist_ok=True)
    with open(fp2 ,'w' , encoding="utf-8") as f2:
        json.dump(slots ,f2 , indent=4)


def load_users():
    fp3 = Path("data/users.json")
    if not fp3.exists():
        return {}
    with open(fp3 , "r" , encoding="utf-8") as f3:
        c3 = f3.read().strip()
        datausers = json.loads(c3) if c3 else {}
        if not isinstance(datausers ,dict):
            return {}
        return datausers

def save_users(users : dict) -> None:
    fp3 = Path("data/users.json")
    fp3.parent.mkdir(parents=True,exist_ok=True)
    with open(fp3 ,"w" , encoding="utf-8") as f3:
        json.dump(users , f3 , indent=2)


def load_vehicles():
    fp4  = Path("data/vehicle.json")
    if not fp4.exists():
        return {}
    with open(fp4 , "r" , encoding="utf-8") as f4:
        c4 = f4.read().strip()
        dataveh = json.loads(c4) if c4 else {}
        if not isinstance(dataveh , dict):
            return {}
        return dataveh

def save_vehicles(vehicles : dict) -> None:
    fp4 = Path("data/vehicle.json")
    fp4.parent.mkdir(parents=True , exist_ok=True)
    with open(fp4 , "w" , encoding="utf-8") as f4:
        json.dump(vehicles ,f4 ,indent=3 )

