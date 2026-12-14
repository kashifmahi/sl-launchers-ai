import asyncio
import hashlib
import hmac
import json
import time
from collections import defaultdict, deque
from contextlib import suppress
from fastapi import FastAPI, APIRouter, Query, Request, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from scoring import score_enquiry
from enrichment import enrich_person
from notifications import notify_enquiry, notify_booking


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "enquiries": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
    "newsletter_subscribers": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("email", ASCENDING)], name="email", unique=True),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")


def _require_admin(x_admin_token: Optional[str]) -> None:
    """Gate for lead-data endpoints: 401 unless the X-Admin-Token header matches
    the ADMIN_LEADS_TOKEN secret. Fail-closed when the secret is not configured."""
    expected = os.environ.get("ADMIN_LEADS_TOKEN")
    if not expected or not x_admin_token or not hmac.compare_digest(x_admin_token, expected):
        raise HTTPException(status_code=401, detail="Unauthorized")


# Basic per-IP rate limit for public write endpoints (5 submissions / 10 min).
_RATE_WINDOW_S = 600
_RATE_MAX = 5
_rate_hits: dict[str, deque] = defaultdict(deque)


def _rate_limit(request: Request) -> None:
    ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    hits = _rate_hits[ip]
    while hits and hits[0] < now - _RATE_WINDOW_S:
        hits.popleft()
    if len(hits) >= _RATE_MAX:
        raise HTTPException(status_code=429, detail="Too many submissions. Please try again later or email us directly.")
    hits.append(now)


class EnquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    company: Optional[str] = Field(default=None, max_length=160)
    email: EmailStr
    website: Optional[str] = Field(default=None, max_length=200)  # honeypot: humans never fill this
    phone: Optional[str] = Field(default=None, max_length=40)
    service: Optional[str] = Field(default=None, max_length=120)
    message: str = Field(min_length=10, max_length=4000)


class Enquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: Optional[str] = None
    email: EmailStr
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str
    scoring: Optional[dict] = None
    enrichment: Optional[dict] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class NewsletterSubscribe(BaseModel):
    email: EmailStr


class NewsletterSubscriber(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


@api_router.get("/")
async def root():
    return {"message": "SL Launchers API"}


@api_router.post("/enquiries", response_model=Enquiry)
async def create_enquiry(input: EnquiryCreate, request: Request):
    if input.website:  # honeypot filled = bot; pretend success, store nothing
        raise HTTPException(status_code=400, detail="Invalid submission")
    _rate_limit(request)
    obj = Enquiry(**input.model_dump(exclude={"website"}))
    scoring, enrichment = await asyncio.gather(
        score_enquiry(obj.name, obj.email, obj.message, obj.company, obj.service),
        enrich_person(obj.email, obj.name, obj.company),
    )
    obj.scoring = scoring or {"ai_classified": False}
    obj.enrichment = enrichment
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.enquiries.insert_one(doc)
    asyncio.create_task(notify_enquiry(obj.name, obj.email, obj.message, obj.company, obj.phone, obj.service, obj.scoring))
    return obj


@api_router.get("/enquiries", response_model=List[Enquiry])
async def list_enquiries(request: Request, limit: int = Query(50, ge=1, le=200)):
    _require_admin(request.headers.get("x-admin-token"))
    docs = await db.enquiries.find({}, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    for d in docs:
        if isinstance(d['created_at'], str):
            d['created_at'] = datetime.fromisoformat(d['created_at'])
    return docs


@api_router.post("/newsletter", response_model=NewsletterSubscriber)
async def subscribe_newsletter(input: NewsletterSubscribe):
    existing = await db.newsletter_subscribers.find_one({"email": input.email}, {"_id": 0})
    if existing:
        if isinstance(existing['created_at'], str):
            existing['created_at'] = datetime.fromisoformat(existing['created_at'])
        return NewsletterSubscriber(**existing)
    obj = NewsletterSubscriber(email=input.email)
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.newsletter_subscribers.insert_one(doc)
    return obj


class CalendlyEvent(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    event: str
    invitee_name: Optional[str] = None
    invitee_email: Optional[str] = None
    invitee_timezone: Optional[str] = None
    event_start: Optional[str] = None
    event_end: Optional[str] = None
    event_type_name: Optional[str] = None
    meeting_url: Optional[str] = None
    cancel_url: Optional[str] = None
    reschedule_url: Optional[str] = None
    payload: dict = Field(default_factory=dict)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


def _verify_calendly_signature(raw_body: bytes, signature_header: Optional[str]) -> bool:
    key = os.environ.get('CALENDLY_WEBHOOK_SIGNING_KEY')
    if not key or not signature_header:
        return False
    parts = dict(p.split('=', 1) for p in signature_header.split(',') if '=' in p)
    t, v1 = parts.get('t'), parts.get('v1')
    if not t or not v1:
        return False
    expected = hmac.new(key.encode(), f"{t}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, v1)


@api_router.post("/webhooks/calendly")
async def calendly_webhook(request: Request):
    raw = await request.body()
    sig = request.headers.get('Calendly-Webhook-Signature')
    if not _verify_calendly_signature(raw, sig):
        raise HTTPException(status_code=401, detail="Invalid webhook signature")
    try:
        body = json.loads(raw)
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON")
    payload = body.get('payload') or {}
    invitee = payload.get('invitee') or {}
    scheduled = payload.get('scheduled_event') or {}
    location = scheduled.get('location') or {}
    event = CalendlyEvent(
        event=body.get('event', ''),
        invitee_name=invitee.get('name'),
        invitee_email=invitee.get('email'),
        invitee_timezone=invitee.get('timezone'),
        event_start=scheduled.get('start_time'),
        event_end=scheduled.get('end_time'),
        event_type_name=(scheduled.get('event_type') or {}).get('name') or payload.get('event_type', {}).get('name') if isinstance(payload.get('event_type'), dict) else None,
        meeting_url=location.get('join_url') or location.get('location'),
        cancel_url=payload.get('cancel_url'),
        reschedule_url=payload.get('reschedule_url'),
        payload=body,
    )
    doc = event.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.calendly_events.insert_one(doc)
    logger.info("Calendly webhook: %s from %s <%s>", event.event, event.invitee_name, event.invitee_email)
    if event.event == "invitee.created":
        await notify_booking(
            invitee_name=event.invitee_name or "Unknown",
            invitee_email=event.invitee_email or "—",
            event_start=event.event_start or "—",
            event_end=event.event_end,
            event_type=event.event_type_name,
            meeting_url=event.meeting_url,
        )
    return {"received": True}


@api_router.get("/calendly-events", response_model=List[CalendlyEvent])
async def list_calendly_events(request: Request, limit: int = Query(50, ge=1, le=200)):
    _require_admin(request.headers.get("x-admin-token"))
    docs = await db.calendly_events.find({}, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    for d in docs:
        if isinstance(d['created_at'], str):
            d['created_at'] = datetime.fromisoformat(d['created_at'])
    return docs


app.include_router(api_router)

_DEFAULT_ORIGINS = "https://sllaunchers.com,https://www.sllaunchers.com"
_origins = os.environ.get('CORS_ORIGINS') or _DEFAULT_ORIGINS
if _origins.strip() == '*':
    _origins = _DEFAULT_ORIGINS

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=[o.strip() for o in _origins.split(',') if o.strip()],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
