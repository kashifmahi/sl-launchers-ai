"""Owner email alerts for new enquiries and confirmed bookings (transactional, G5).

Owner address comes from env, never from the request (G4).
"""
import logging
import os
from html import escape

from emailer import EMAIL_FROM_NAME, send_email

logger = logging.getLogger(__name__)
OWNER_EMAIL = os.environ.get("OWNER_NOTIFY_EMAIL", "info@sllaunchers.com")


async def notify_enquiry(name: str, email: str, message: str, company=None, phone=None, service=None, scoring=None) -> None:
    try:
        rows = "".join(
            f'<tr><td style="padding:6px 12px;color:#555;vertical-align:top"><strong>{escape(k)}</strong></td>'
            f'<td style="padding:6px 12px;color:#111">{escape(str(v))}</td></tr>'
            for k, v in [
                ("Name", name), ("Email", email), ("Company", company or "—"),
                ("Phone", phone or "—"), ("Service", service or "—"),
            ]
        )
        tier = (scoring or {}).get("lead_tier", "")
        tier_html = (
            f'<p style="margin:12px 0"><strong>Lead tier:</strong> '
            f'<span style="background:#0B1739;color:#fff;padding:3px 10px;border-radius:12px;font-size:13px">{escape(tier)}</span></p>'
            if tier else ""
        )
        html = (
            f'<table role="presentation" width="100%"><tr><td style="padding:24px;font-family:Arial,sans-serif">'
            f'<h2 style="margin:0 0 16px;color:#0B1739">New project enquiry</h2>'
            f'<table role="presentation" style="border-collapse:collapse">{rows}</table>'
            f'{tier_html}'
            f'<p style="margin:16px 0 4px;color:#555"><strong>Project details</strong></p>'
            f'<p style="margin:0;padding:12px;background:#F3F7FF;border-radius:8px;color:#111;white-space:pre-wrap">{escape(message)}</p>'
            f'<p style="font-size:12px;color:#888;margin-top:20px">Sent by {escape(EMAIL_FROM_NAME)} · sllaunchers.com enquiry form. We never ask for your password or card details by email.</p>'
            f'</td></tr></table>'
        )
        await send_email(
            to=[OWNER_EMAIL],
            subject=f"New enquiry: {name}" + (f" [{tier}]" if tier else ""),
            html=html,
            idempotency_key=None,
        )
    except Exception as exc:  # never break the enquiry path on email failure
        logger.warning("Owner enquiry email failed: %s", exc)


async def notify_booking(invitee_name: str, invitee_email: str, event_start: str, event_end: str = None,
                         event_type: str = None, meeting_url: str = None) -> None:
    try:
        rows = "".join(
            f'<tr><td style="padding:6px 12px;color:#555;vertical-align:top"><strong>{escape(k)}</strong></td>'
            f'<td style="padding:6px 12px;color:#111">{escape(str(v))}</td></tr>'
            for k, v in [
                ("Name", invitee_name), ("Email", invitee_email),
                ("Call", event_type or "Discovery call"),
                ("Start", event_start), ("End", event_end or "—"),
                ("Meeting link", meeting_url or "—"),
            ]
        )
        html = (
            f'<table role="presentation" width="100%"><tr><td style="padding:24px;font-family:Arial,sans-serif">'
            f'<h2 style="margin:0 0 16px;color:#0B1739">New booking confirmed</h2>'
            f'<table role="presentation" style="border-collapse:collapse">{rows}</table>'
            f'<p style="font-size:12px;color:#888;margin-top:20px">Sent by {escape(EMAIL_FROM_NAME)} · sllaunchers.com booking webhook.</p>'
            f'</td></tr></table>'
        )
        await send_email(
            to=[OWNER_EMAIL],
            subject=f"New booking: {invitee_name}",
            html=html,
            idempotency_key=f"booking-{invitee_email}-{event_start}",
        )
    except Exception as exc:
        logger.warning("Owner booking email failed: %s", exc)
