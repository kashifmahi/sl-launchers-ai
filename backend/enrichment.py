"""Enrichment of a new enquiry: Apollo person/company lookup.

Fails soft: any Apollo error returns None and the enquiry is still stored.
Never raises into the request path.
"""
import logging
import os
from typing import Optional

from connectors import call_provider, ConnectorError

logger = logging.getLogger(__name__)

FREE_EMAIL_DOMAINS = {"gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com", "aol.com", "proton.me", "protonmail.com"}


def _connection_id() -> str:
    return os.environ.get("APOLLO_CONNECTION_ID", "")


def _domain(email: str) -> str:
    try:
        return email.split("@", 1)[1].lower()
    except IndexError:
        return ""


async def enrich_person(email: str, name: Optional[str] = None, company: Optional[str] = None) -> Optional[dict]:
    if not _connection_id():
        logger.warning("APOLLO_CONNECTION_ID not set in backend env")
        return None
    domain = company or _domain(email)
    body = {"email": email}
    if name:
        body["name"] = name
    if domain and domain not in FREE_EMAIL_DOMAINS:
        body["domain"] = domain
    try:
        r = await call_provider(_connection_id(), "POST", "https://api.apollo.io/api/v1/people/match", json=body)
        if r.status_code == 403:
            logger.warning("Apollo enrich blocked: Free plan has no API access (api/v1/people/match). Upgrade Apollo to enable lead enrichment.")
            return {"apollo_found": False, "reason": "apollo_free_plan"}
        if r.status_code != 200:
            logger.info("Apollo enrich %s: status %s %s", email, r.status_code, r.text[:200])
            return None
        p = (r.json() or {}).get("person") or {}
        org = p.get("organization") or {}
        return {
            "apollo_found": True,
            "title": p.get("title"),
            "seniority": p.get("seniority"),
            "linkedin_url": p.get("linkedin_url"),
            "city": p.get("city"),
            "country": p.get("country"),
            "organization_name": org.get("name"),
            "organization_domain": org.get("primary_domain") or org.get("website_url"),
            "organization_industry": org.get("industry"),
            "organization_size": org.get("estimated_num_employees"),
            "organization_linkedin": org.get("linkedin_url"),
        }
    except ConnectorError as exc:
        logger.warning("Apollo connector error %s: %s", exc.code, exc)
    except Exception as exc:
        logger.warning("Apollo enrich failed for %s: %s", email, exc)
    return None
