from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_subcategories_api_suite():
    # 1. Test GET /api/subcategories
    res = client.get("/api/subcategories")
    assert res.status_code == 200
    data = res.json()
    assert isinstance(data, list)
    assert len(data) >= 1

    item = data[0]
    assert "id" in item
    assert "name" in item
    assert "image" in item
    assert "category" in item
    assert "productCount" in item
    assert "slug" in item

    # 2. Test Search & Category Filter
    search_res = client.get("/api/subcategories?q=Leafy&category=Vegetables&sort_by=most_products")
    assert search_res.status_code == 200
    s_data = search_res.json()
    assert isinstance(s_data, list)

    print("ALL SUBCATEGORIES REST APIs PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_subcategories_api_suite()
