# Analytics + Search Console setup

## What GA4 shows (and does not show)

GA4 shows **aggregate numbers only**: how many visits, which pages,
rough country/city, device type, and where visitors came from
(Google, Instagram, direct, etc.).

It does **not** show any visitor's name or phone number. Nobody can
see who a visitor is from GA4. Search Console similarly shows search
totals (impressions, clicks, average position), not people.

## Search Console — already done

The `google-site-verification` tag is already live in `index.html`
(added in PR #40), so the property is verified. Remaining check:
Search Console -> Sitemaps -> submit `sitemap.xml` if not already
submitted, then use URL Inspection -> Request indexing for the home page.

## GA4 — pending: create the property (needs Syed Eman's Google login)

1. Open https://analytics.google.com with the same Google account used
   for Search Console.
2. Admin (gear icon) -> Create -> Property. Name: `Emanflow Digital`.
   Time zone: Pakistan. Currency: PKR.
3. Create a **Web** data stream for
   `https://codewithsyed786-official.vercel.app`.
4. Copy the **Measurement ID** (looks like `G-XXXXXXXXXX`).
   This ID is not a password; it is safe to put in the site.
5. In Vercel -> project -> Settings -> Environment Variables add
   `VITE_GA_MEASUREMENT_ID` = that ID, then redeploy.
6. Visit the site once, then check GA4 -> Reports -> Realtime.
   Your own visit should appear within a minute.

Until step 5 is done, the code in `src/lib/analytics.js` loads nothing.
After it, GA4 collects aggregate stats with Google Signals and ad
personalization switched off, and no personal data is sent.

Tip: in GA4 Admin -> Data Settings -> Data Collection, keep Google
Signals off. In Admin -> Data Retention, 14 months is a good choice.
Link GA4 with Search Console (Admin -> Product Links) to see search
queries next to visit stats.
