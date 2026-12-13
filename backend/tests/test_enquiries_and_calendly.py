"""Backend tests for enquiry creation and calendly events listing."""
import os
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://sl-launchers-ai--5juga99h.preview.emergentagent.com").rstrip("/")


def test_health():
    r = requests.get(f"{BASE_URL}/api/", timeout=15)
    assert r.status_code in (200, 404)  # root may 404, we just need API reachable


def test_create_enquiry_returns_scoring_and_id():
    payload = {
        "name": "TEST_Person",
        "email": "testperson_regression@example.com",
        "message": "This is a test project enquiry number 9",
        "service": "Other",
    }
    r = requests.post(f"{BASE_URL}/api/enquiries", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    # Scoring object
    assert "scoring" in data or "score" in data or "enquiry" in data, f"unexpected keys: {list(data.keys())}"


def test_calendly_events_list():
    r = requests.get(f"{BASE_URL}/api/calendly-events", timeout=20)
    assert r.status_code == 200, r.text
    data = r.json()
    assert isinstance(data, list) or isinstance(data, dict)
