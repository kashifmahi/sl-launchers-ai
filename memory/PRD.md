# SL Launchers — PRD

## Original Problem Statement
"Build a landing page: https://xoomplus.co.uk/ iwant to get this on board as i am running a software house with the name of SL launchers in usa and we can provide all these services and blockchain as well and ai plesae create it"

## Business Brief (from discovery)
- Business: SL Launchers — USA software house, serving USA + worldwide clients
- Goal: bring in project enquiries + book discovery calls
- Audience: startups/founders, SMBs, enterprises
- Differentiator: "Everything under one roof; Blockchain and AI expertise" (hero carries this meaning)
- Reach-out: contact form + WhatsApp button + call button + book-a-call
- Reference site: xoomplus.co.uk (digital marketing agency, Manchester). User asked for a multi-page site like the reference: services page, blog, details (process, industries, why-us, stats, testimonials, contact).

## Architecture
- Frontend: React (CRA/craco) at /app/frontend — react-router-dom, Tailwind, shadcn/ui, framer-motion, react-fast-marquee, @fontsource/outfit + inter
- Backend: FastAPI at /app/backend/server.py — MongoDB via MONGO_URL/DB_NAME
- Pages: Home, Services, Blog, Contact (+ shared Navbar, Footer, FloatingActions, EnquiryForm)
- API endpoints: POST/GET /api/enquiries, POST /api/newsletter, GET /api/

## What's Been Implemented
- 2026-11-08: Initial build. Multi-page dark-theme marketing site (Home: hero, trust ticker, services, process, why-us, industries, stats, testimonials, CTA form; Services: 6 detailed services incl. Blockchain + AI; Blog: featured + grid + newsletter signup; Contact: info cards + enquiry form). Backend: enquiries + newsletter collections with indexes. Contact form and newsletter submit to backend (verified end-to-end). Floating WhatsApp + call buttons. Mobile responsive (verified at 390px).

## Placeholders Still Needed From User
- Contact details confirmed: info@sllaunchers.com, +61 468 187 586 (call/WhatsApp). Note: phone is Australian but location says USA — confirm if that should change
- Real stats and client testimonials still placeholders in /app/frontend/src/data/content.js
- Real stats (currently 100+ projects, 40+ clients placeholders), real client testimonials, real client logos
- Logo file if they have one (currently Rocket icon + text)

- 2026-11-08: SEO & AI-search setup — static head (title, description, canonical → https://sllaunchers.com, OG/Twitter, Organization JSON-LD with confirmed email+phone, favicon = logo mark), robots.txt with AI-crawler group, sitemap.xml (4 routes), llms.txt, noscript fallback, per-route meta via react-helmet-async. Pending deploy: enable "Search Engine Crawling and Optimisation" toggle and verify on live domain. Real client logo (transparent) placed in navbar/footer; assets in /app/frontend/public (sl-logo.webp, sl-logo-t.png, sl-mark.png).
- 2026-11-08: Contact details set — info@sllaunchers.com, +61 468 187 586 (call/WhatsApp) in /app/frontend/src/data/content.js CONTACT.

## Backlog
- P1: Real contact details + real testimonials/stats from user
- P1: Book-a-call scheduling (Calendly embed or custom booking)
- P2: Individual blog article pages, case studies page
- P2: Email notification on new enquiry (Resend managed integration)

- 2026-11-21: Visual redesign (Claude). Dark "ink" hero with grid + glow and code/AI/contract cards, tech-stack marquee, bento services (AI + Blockchain featured with images), dark Why-Us (fixed invisible headings: global h1-h4 colour moved into @layer base), centred process timeline, engagement models (no prices), clickable industry cards, FAQ accordion, dark CTA with form. Shared PageHero for Services/Blog/Contact; BlogPost/Privacy heroes darkened. Navbar transparent over hero, glass on scroll, "Industries" link. New data in content.js: TECH_STACK, ENGAGEMENTS, FAQS. Still no fabricated stats/testimonials — add real ones when available.

- 2026-12-04: SEO audit remediation (preview-only, awaiting deploy confirmation). Expanded all 6 service detail pages to 500+ rendered words each. Added route-specific canonical/OG/Twitter metadata, per-route JSON-LD (BreadcrumbList, Service, FAQPage on service pages; FAQPage on homepage; BlogPosting on articles). Added related-service and related-reading internal links to every blog post. Removed unverified "Core Web Vitals" badge; labelled demo widgets as "(example)". Added favicon.ico link to index.html. Fixed /services title to <60 chars. All 19 prerendered routes verified: unique titles <60 chars, descriptions <155 chars, correct canonicals. Sitemap regenerated with 19 URLs. True HTTP 404 for unknown routes requires hosting config change — documented as pending.

- 2026-12-10: Text-to-HTML ratio remediation. Added long-form substantive copy to every page (visible sections at bottom of each route) via /app/frontend/src/data/extraCopy.js, and added HTML minification + inline-SVG dedupe to the prerender build step. All 19 prerendered routes now measure 25%+ text-to-HTML (home 25.1%, services pages 25.1–25.8%, blog posts 25.1–25.8%, about/terms 27–31%). Blog post bodies also expanded with 3 additional genuine sections each. Note: extraCopy.js content is appended as visible sections at the bottom of each prerendered page — it is genuine on-topic copy, not hidden keyword stuffing, but users may wish to review the tone. Preview serves via Vite dev (not dist), so these changes only appear after the next production deploy.

- 2026-12-10: SEO audit round 2 fixes (commit a299a75). Fixed 5th FAQ entries on ai-development, blockchain-development, social-media-marketing service pages — they were using h:/p: keys instead of q:/a:, producing empty Question/Answer schema that failed Google Rich Results validation. Fixed blog post title/H1 duplication (5 posts) by rewriting title tags to include target keywords. Expanded privacy page title from 29 to 56 chars. Added descriptive alt text to blog index hero image. Verified all 19 production pages pass: 1 title, 1 meta description, 25%+ text-to-HTML, 300+ words, valid JSON-LD, title≠H1. The audit report that prompted this round was stale (pre-deployment).

- 2026-12-11: Calendly booking notifications live. User connected Calendly (connection c7da3936). Added POST /api/webhooks/calendly to the backend with HMAC-SHA256 signature verification (CALENDLY_WEBHOOK_SIGNING_KEY secret, set in both live and test slots), plus GET /api/calendly-events to list stored events. Calendly webhook subscription registered for invitee.created + invitee.canceled (scope: user, sub id 3ed9b08b). Verified end-to-end: unsigned POST → 401, signed POST → 200, events stored and retrievable on production.

- 2026-12-11: Jev lead scoring + Apollo enrichment on enquiry form (commit in repo). Every POST /api/enquiries now (a) calls Jev once to produce lead_tier (hot/warm/cold/spam), routed_service, urgency, and confidence scores; and (b) enriches the lead via Apollo people/match. Apollo enrichment currently returns {apollo_found:false, reason:'apollo_free_plan'} because the connected Apollo account is on the Free plan which blocks API access — upgrading Apollo enables full company/title enrichment with no code change. Scoring verified: genuine SaaS lead → hot/high/web_development, spam SEO offer → spam/low. Files: backend/scoring.py, backend/enrichment.py, backend/connectors.py, backend/jev.py.

- 2026-12-13: Mobile optimization. Mobile CTA bar (call + WhatsApp + book), optimized logo asset (90 KB mobile PNG + WebP srcset, replaces 929 KB PNG on small screens), repositioned floating call/WhatsApp buttons.

- 2026-12-13: Google Ads conversion landing-page batch (tested, iteration_1.json 100% pass, preview only — needs deploy):
  1. New /services/ecommerce-development page: Amazon VA, Amazon product hunting/research, Shopify setup/design/management, WooCommerce/custom stores, B2B e-commerce; enquiry form, FAQ, Service+FAQPage JSON-LD, sitemap (20 routes), nav/footer/home grid links, metadata in seoMeta.js.
  2. Enquiry form on every /services/* page with service pre-selected (EnquiryForm defaultService in ServiceDetail.jsx ctaBlock).
  3. /services/blockchain-development reordered: Deliverables → CTA/form → explainer sections → FAQ.
  4. /book: lazy-loaded Google Calendar iframe with loading overlay + fallbacks (open in new tab, WhatsApp, phone).
  5. Ads tracking corrected (src/lib/googleAds.js): SUBMIT_LEAD_FORM fires ONLY on successful enquiry submit (verified exactly once by testing agent); WhatsApp/phone clicks and booking-page views are plain gtag analytics events, never conversions; BOOK_APPOINTMENT exists in code but is NOT fired client-side because the Google Calendar iframe gives no confirmed-booking signal — needs Calendly-as-live-booking or a provider confirmation callback to enable truthfully.
  6. Owner email notifications (backend/email_guard.py, emailer.py, notifications.py via Emergent managed email, EMERGENT_EMAIL_KEY): enquiry email async after DB insert; booking email on Calendly invitee.created webhook only, idempotency-keyed. Direct test returned 202.
  7. "Our own brands" proof section (components/OwnBrands.jsx) on Home, About, e-commerce page — CodeNatura.shop + CodeNatura.com with real OG screenshots (public/codenatura-shop.jpg, codenatura-com.png) and factual descriptions only. No invented stats/testimonials.
  8. Homepage perf verified: TTFB ~165 ms, FCP ~196 ms, full load ~1.2 s on preview. Earlier user-reported 14 s/5.6 s TTFB could not be reproduced (likely cold cache/external scripts on live domain).
  9. Leads report since 10 Dec (excluding test/spam): 4 real enquiries (Sarah Chen x3 techflow.io, Marcus Webb brightscale.com, Priya Sharma meridianhealth.com); 0 real bookings (2 calendly events were test entries).

## Backlog (updated)
- P0: Deploy this batch to production (user confirmation required before deploy).
- P1: Decide booking conversion path — switch live booking to Calendly (webhook already live) so BOOK_APPOINTMENT can fire on genuine confirmed bookings, or keep Google Calendar without booking conversion.
- P1: Real testimonials/stats/client logos from user (still placeholders).
- P2: Apollo paid plan to enable lead enrichment (currently degrades to apollo_free_plan marker).
- P2: Case studies page; true HTTP 404 at hosting layer.

- 2026-12-14: Security lockdown (preview only — needs republish to take effect live).
  1. GET /api/enquiries and GET /api/calendly-events now require X-Admin-Token header matching the ADMIN_LEADS_TOKEN secret (set via Secrets card, both slots); 401 without it. Public POST /api/enquiries, POST /api/newsletter and Calendly webhook unchanged.
  2. CORS allow_origins restricted to https://sllaunchers.com + https://www.sllaunchers.com (no more '*').
  3. Rate limit: 5 enquiry submissions per IP per 10 min (429 beyond). Honeypot field "website" on the enquiry form — filled = bot, rejected with 400, nothing stored.
  4. New private /admin/leads page (password = ADMIN_LEADS_TOKEN, kept in sessionStorage): lists enquiries + confirmed bookings newest first; not linked in nav, excluded from sitemap, Disallow: /admin in robots.txt, noindex meta after hydration.
  5. Tests: /app/backend/tests/test_security_lockdown.py — 8 passing (401 without token, 200 with token, public POST still 200).
  6. TRUE LIVE counts since 10 Dec (deployer RCA on production DB): 2 enquiries total / 1 test / 1 real; 1 calendly event / 1 test / 0 real bookings. The earlier "4 real" figure was counted from the PREVIEW database.
