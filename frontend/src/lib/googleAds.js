// Google Ads conversion reporting + plain analytics events.
//
// SEND_TO values come from google_ads_create_conversion_event. These are the
// ONLY real Google Ads conversions, and must fire only on a genuinely
// completed, server-confirmed action — never on a page view or a bare click,
// because that reports false conversions to a live campaign.
const SEND_TO = {
  SUBMIT_LEAD_FORM: "AW-18612251807/c68jCM7h3cQdEJ_ZgatF",
  BOOK_APPOINTMENT: "AW-18612251807/7V5oCIT43MQdEJ_ZgatF",
  SIGNUP: "AW-18612251807/9Lo4CJOy4sQdEJ_ZgatF",
};

// reportConversion tells Google Ads that a REAL conversion happened.
// Call ONLY after the action succeeded (form saved / booking confirmed
// server-side). Never on page load, never on a click that may not convert.
export function reportConversion(category, details = {}) {
  if (typeof window.gtag !== "function" || !SEND_TO[category]) return;
  window.gtag("event", "conversion", { send_to: SEND_TO[category], ...details });
}

// trackEvent sends a PLAIN analytics event (not an Ads conversion). Use for
// engagement signals: WhatsApp click, phone click, booking-page view.
export function trackEvent(action, params = {}) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", action, params);
}

// Convenience wrappers for the engagement events (plain analytics only).
export const trackWhatsAppClick = () => trackEvent("whatsapp_click", { event_category: "engagement" });
export const trackPhoneClick = () => trackEvent("phone_click", { event_category: "engagement" });
export const trackBookingPageView = () => trackEvent("booking_page_view", { event_category: "engagement" });
