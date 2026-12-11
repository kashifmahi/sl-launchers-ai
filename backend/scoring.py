"""Jev decision-model lead scoring for the enquiry form.

One Jev call per enquiry answers three questions at once:
  - genuine: noul spam/gibberish gate (use case #2)
  - service: choice routing to the right service line (use case #1)
  - urgency: score triage low/medium/high/critical (use case #3)

Fails soft: if Jev is unavailable the enquiry is stored with ai_classified=False.
"""
import logging
from typing import Optional

from typesafe_sdk import Choice, Noul, Score, TypeSafeAPIError, TypeSafeError

from jev import get_jev_client, jev_error_code

logger = logging.getLogger(__name__)

SERVICE_CRITERIA = {
    "web_development": "Websites, web applications, e-commerce, landing pages, redesigns, site performance",
    "ai_development": "AI assistants, chatbots, machine learning, automation, data pipelines, LLM features",
    "blockchain_development": "Smart contracts, Web3, tokens, wallets, DeFi, NFTs, audits",
    "seo": "Search rankings, organic traffic, technical SEO, content strategy, link building",
    "ppc": "Google Ads, paid ads, PPC, ad spend, paid acquisition, retargeting",
    "social_media_marketing": "Social media content, Instagram/LinkedIn/TikTok, community, brand awareness",
    "general": "Does not clearly fit one service, or spans several",
}


async def score_enquiry(name: str, email: str, message: str, company: Optional[str] = None, service: Optional[str] = None) -> Optional[dict]:
    state = {
        "name": name,
        "email": email,
        "company": company or "",
        "service_requested": service or "",
        "message": message,
    }
    try:
        r = await get_jev_client().system_one(
            model="jev-latest",
            state=state,
            questions={
                "genuine": Noul(instructions="Is this a genuine business enquiry from a real potential client (not spam, gibberish, a bot, a test, an SEO/backlink offer, or a job/pitch solicitation)?"),
                "service": Choice(
                    instructions="Which service line best matches this enquiry?",
                    criteria=SERVICE_CRITERIA,
                ),
                "urgency": Score(
                    instructions="How urgently does this lead need a follow-up, based on their stated timeline and business pressure?",
                    criteria=["low", "medium", "high", "critical"],
                ),
            },
        )
    except TypeSafeAPIError as exc:
        logger.warning("Jev scoring failed (%s): %s", jev_error_code(exc), exc)
        return None
    except TypeSafeError as exc:
        logger.warning("Jev unavailable: %s", exc)
        return None

    genuine = r.nouls["genuine"].noul
    svc = r.choices["service"]
    urg = r.scores["urgency"]
    level = max(urg.probabilities, key=urg.probabilities.get)
    urgency_label = urg.legend[level]

    if genuine < 0.4:
        lead_tier = "spam"
    elif urgency_label in ("high", "critical") and genuine >= 0.75:
        lead_tier = "hot"
    elif urgency_label == "medium":
        lead_tier = "warm"
    else:
        lead_tier = "cold"

    return {
        "ai_classified": True,
        "lead_tier": lead_tier,
        "genuine_probability": round(genuine, 3),
        "routed_service": svc.choice,
        "routed_service_confidence": round(svc.confidence, 3),
        "urgency": urgency_label,
        "urgency_scores": {str(k): round(v, 3) for k, v in urg.probabilities.items()},
    }
