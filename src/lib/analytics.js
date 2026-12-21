// Google Analytics 4 — aggregate stats only, consent-gated.
// Measurement ID is public (not a secret). Env var can override it.
// GA loads ONLY after visitor clicks Accept (localStorage cookie-consent=accepted).
const MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || "G-06NY2RXX1Q").trim();
export function initAnalytics() {
  if (!/^G-[A-Z0-9]{6,}$/.test(MEASUREMENT_ID)) return;
  if (typeof window === "undefined" || window.__ga4Loaded) return;
  let consent = null;
  try { consent = localStorage.getItem("cookie-consent"); } catch {}
  if (consent !== "accepted") return;
  window.__ga4Loaded = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(script);
}
