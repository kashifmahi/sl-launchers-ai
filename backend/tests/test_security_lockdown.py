"""Security regression tests: lead-data endpoints locked, public form still open.

Run: pytest tests/test_security_lockdown.py -v
Uses the live preview backend URL from /app/frontend/.env (VITE_BACKEND_URL).
"""
import os
import uuid

import pytest
import requests
from dotenv import load_dotenv

load_dotenv("/app/frontend/.env")
BASE = os.environ.get("VITE_BACKEND_URL") or os.environ.get("REACT_APP_BACKEND_URL")
load_dotenv("/app/backend/.env")
ADMIN_TOKEN = os.environ.get("ADMIN_LEADS_TOKEN", "")

pytestmark = pytest.mark.skipif(not BASE, reason="no backend URL configured")


def test_enquiries_requires_token():
    r = requests.get(f"{BASE}/api/enquiries", timeout=15)
    assert r.status_code == 401, f"expected 401 without token, got {r.status_code}"


def test_calendly_events_requires_token():
    r = requests.get(f"{BASE}/api/calendly-events", timeout=15)
    assert r.status_code == 401, f"expected 401 without token, got {r.status_code}"


def test_enquiries_rejects_wrong_token():
    r = requests.get(f"{BASE}/api/enquiries", headers={"X-Admin-Token": "wrong-token"}, timeout=15)
    assert r.status_code == 401


@pytest.mark.skipif(not ADMIN_TOKEN, reason="ADMIN_LEADS_TOKEN not set in backend env")
def test_enquiries_with_token_returns_list():
    r = requests.get(f"{BASE}/api/enquiries", headers={"X-Admin-Token": ADMIN_TOKEN}, timeout=15)
    assert r.status_code == 200
    assert isinstance(r.json(), list)


@pytest.mark.skipif(not ADMIN_TOKEN, reason="ADMIN_LEADS_TOKEN not set in backend env")
def test_calendly_events_with_token_returns_list():
    r = requests.get(f"{BASE}/api/calendly-events", headers={"X-Admin-Token": ADMIN_TOKEN}, timeout=15)
    assert r.status_code == 200
    assert isinstance(r.json(), list)


def test_public_enquiry_submission_still_works():
    payload = {
        "name": "Test Person",
        "email": f"test{uuid.uuid4().hex[:8]}@example.com",
        "message": "This is a test project enquiry for the security lockdown check.",
    }
    r = requests.post(f"{BASE}/api/enquiries", json=payload, timeout=30)
    assert r.status_code == 200, f"public enquiry POST failed: {r.status_code} {r.text[:200]}"
    assert r.json().get("id")


def test_honeypot_submission_rejected():
    payload = {
        "name": "Bot Person",
        "email": f"bot{uuid.uuid4().hex[:8]}@example.com",
        "message": "This is a bot submission that should be rejected.",
        "website": "http://spam.example.com",
    }
    r = requests.post(f"{BASE}/api/enquiries", json=payload, timeout=15)
    assert r.status_code == 400


def test_newsletter_still_works():
    r = requests.post(f"{BASE}/api/newsletter", json={"email": f"test{uuid.uuid4().hex[:8]}@example.com"}, timeout=15)
    assert r.status_code == 200
