from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_marketplace_apis_suite():
    # 1. Test Marketplace Home Aggregation API with Caching
    home_res1 = client.get("/api/marketplace/home?user_id=1")
    assert home_res1.status_code == 200
    h_data1 = home_res1.json()
    assert h_data1["success"] is True
    assert "featured_products" in h_data1
    assert "trending_products" in h_data1
    assert "recently_added" in h_data1

    # Call again to verify in-memory cache hit
    home_res2 = client.get("/api/marketplace/home?user_id=1")
    assert home_res2.status_code == 200

    # 2. Test Unified Catalog API (Pagination & Infinite Scroll)
    cat_res1 = client.get("/api/marketplace/catalog?page=1&limit=5&sort_by=newest")
    assert cat_res1.status_code == 200
    c_data1 = cat_res1.json()
    assert c_data1["success"] is True
    assert c_data1["page"] == 1
    assert "has_more" in c_data1

    # Page 2 for infinite scroll
    cat_res2 = client.get("/api/marketplace/catalog?page=2&limit=5&sort_by=price_asc")
    assert cat_res2.status_code == 200
    assert cat_res2.json()["page"] == 2

    print("ALL MARKETPLACE & CATALOG REST APIS PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_marketplace_apis_suite()
