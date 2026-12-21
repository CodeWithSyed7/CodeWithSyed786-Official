// Google Analytics 4 (GA4) — privacy-respecting, aggregate stats only.
//
// HOW TO TURN IT ON (see docs/ANALYTICS-SETUP.md):
//   In Vercel -> Settings -> Environment Variables add:
//     VITE_GA_MEASUREMENT_ID = G-XXXXXXXXXX   (your real GA4 Measurement ID)
//   then redeploy. Until a real ID is set, NOTHING loads and no request
//   is sent to Google — the site behaves exactly as before.
//
// Privacy notes:
// - GA4 shows totals only (visits, pages, country/city level, device).
//   It never shows a visitor's name or phone number.
// - Google Signals and ad personalization are switched OFF below.
// - We send no personal data (no names, emails, phone numbers, form text).
// - GA4 does not store full IP addresses.

const MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim();

export function initAnalytics() {
  // Only load when a real-looking GA4 ID is configured.
  if (!/^G-[A-Z0-9]{6,}$/.test(MEASUREMENT_ID)) return;
  if (typeof window === "undefined" || window.__ga4Loaded) return;
  window.__ga4Loaded = true;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(script);
}
