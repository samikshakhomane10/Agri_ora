from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_dashboard_home():
    res = client.get("/api/dashboard/home")
    assert res.status_code == 200
    data = res.json()
    assert data["success"] is True
    assert "categories" in data
    assert "featured_products" in data
    assert "featured_farmers" in data
    assert "marketplace_stats" in data
    assert "testimonials" in data
    assert "farmer_stories" in data
    assert len(data["categories"]) >= 5
    assert data["marketplace_stats"]["verified_farmers"] >= 1000

    print("DASHBOARD HOME BACKEND API TEST PASSED!")


if __name__ == "__main__":
    test_dashboard_home()
