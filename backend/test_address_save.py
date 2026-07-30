import sys
import os

# Ensure parent directory is in path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_address_saving():
    print("Testing Address Saving Endpoints...")

    payload = {
        "user_id": 1,
        "full_name": "Dev Bhagat",
        "phone": "8432724518",
        "flat_house": "Satav Patil Heights",
        "area_street": "Baif Road",
        "city": "Pune",
        "state": "Maharashtra",
        "pincode": "412207",
        "is_default": True
    }

    # Test POST /addresses/add
    res = client.post("/addresses/add", json=payload)
    print(f"POST /addresses/add -> Status: {res.status_code}, Response: {res.json()}")
    assert res.status_code == 200
    assert res.json()["success"] is True
    assert res.json()["address"]["full_name"] == "Dev Bhagat"

    # Test POST /addresses
    res2 = client.post("/addresses", json=payload)
    print(f"POST /addresses -> Status: {res2.status_code}, Response: {res2.json()}")
    assert res2.status_code == 200
    assert res2.json()["success"] is True

    # Test GET /addresses/1
    res_get = client.get("/addresses/1")
    print(f"GET /addresses/1 -> Status: {res_get.status_code}, Addresses Count: {len(res_get.json()['addresses'])}")
    assert res_get.status_code == 200
    assert len(res_get.json()["addresses"]) > 0

    print("ALL ADDRESS SAVING APIS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    test_address_saving()
