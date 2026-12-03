// Google Ads conversion reporting. send_to values come from google_ads_create_conversion_event.
const SEND_TO = {
  SUBMIT_LEAD_FORM: "AW-18612251807/c68jCM7h3cQdEJ_ZgatF",
  BOOK_APPOINTMENT: "AW-18612251807/7V5oCIT43MQdEJ_ZgatF",
  SIGNUP: "AW-18612251807/9Lo4CJOy4sQdEJ_ZgatF",
};

// reportConversion tells Google Ads that one conversion happened.
export function reportConversion(category, details = {}) {
  if (typeof window.gtag !== "function" || !SEND_TO[category]) return;
  window.gtag("event", "conversion", { send_to: SEND_TO[category], ...details });
}
