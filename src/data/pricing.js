/**
 * Emanflow Digital pricing — Version 4 launch prices.
 * Approved by Syed Eman on 2026-12-20. Edit prices here only;
 * the Pricing section updates itself. Simple, easy English.
 * Domain/hosting, Meta message fees and ad budget are always
 * separate and billed at actual cost in the client's own name.
 */
export const pricingGroups = [
  {
    id: "website",
    label: "Website",
    heading: "Website Development",
    packages: [
      {
        name: "Starter",
        price: "PKR 7,999",
        period: "one-time",
        includes: [
          "Up to 5 pages, fast mobile-first design",
          "WhatsApp chat button on every page",
          "Call button, so customers can reach you in one tap",
          "Contact form: enquiries come to your email and WhatsApp",
          "Google Maps location setup, address and opening hours",
          "Services and price list page",
          "Basic Google SEO setup, so people can find you",
          "HTTPS security (padlock) and spam protection on forms",
          "1 free revision (small text, photo or colour changes after delivery)",
        ],
      },
      {
        name: "Business",
        badge: "Recommended",
        price: "PKR 14,999",
        period: "one-time",
        includes: [
          "Everything in Starter",
          "Up to 10 pages, premium design with smooth animations",
          "Online order / booking form: orders arrive on your WhatsApp and email",
          "Product or service catalogue with prices",
          "Customer reviews section for trust",
          "Google Business Profile setup help",
          "Photo gallery of your shop and work",
          "Better SEO: every page has its own title and description",
          "Security hardening: form validation, rate limit, security headers",
          "Database add-on available for PKR 4,999",
          "2 free revisions (small text, photo or colour changes after delivery)",
        ],
      },
      {
        name: "Premium",
        price: "PKR 24,999",
        period: "one-time",
        includes: [
          "Everything in Business",
          "Up to 15 pages, top design with rich animations",
          "Database included: orders and products saved safely, with a list you can check",
          "Easy product updates",
          "Chatbot widget ready on your website",
          "Advanced SEO setup with sitemap and Google Search Console",
          "Speed optimization and backup setup",
          "Priority support for the first month",
          "3 free revisions (small text, photo or colour changes after delivery)",
        ],
      },
    ],
    note: "Extra page: PKR 999. Online store: quote from PKR 24,999 after we write the full scope together. Website care (updates, backup and security check): PKR 999/month. Domain and hosting are always in your own name, at actual price, with the bill shown to you.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp AI",
    heading: "WhatsApp AI Agent",
    packages: [
      {
        name: "Starter Jawab",
        price: "Setup PKR 4,999 + PKR 999/month",
        period: "setup + monthly",
        includes: [
          "Instant replies, 24 hours a day, 7 days a week",
          "Price, timing and location answers",
          "Welcome message and easy menu buttons",
          "Your catalogue and prices sent inside the chat",
          "Order details collected and sent to you, the owner",
          "Human handover button when a person is needed",
        ],
      },
      {
        name: "Business Order",
        badge: "Recommended",
        price: "Setup PKR 9,999 + PKR 1,499/month",
        period: "setup + monthly",
        includes: [
          "Everything in Starter Jawab",
          "AI understands Roman Urdu and English free text",
          "Full order taking with confirmation",
          "Booking and appointments inside WhatsApp",
          "Safe payment flow: payment number is shared only after you confirm",
          "Customer list saved safely in a database",
          "Daily order summary sent to you",
        ],
      },
      {
        name: "Growth",
        price: "Setup PKR 19,999 + PKR 2,499/month",
        period: "setup + monthly",
        includes: [
          "Everything in Business Order",
          "Follow-up messages to bring old customers back",
          "Offer and broadcast message preparation",
          "Team inbox guidance for more than one number",
          "Monthly report: what customers asked, what sold",
          "Priority changes when your prices or menu change",
        ],
      },
    ],
    note: "Meta's per-message fees are separate and charged at actual cost, told clearly before we start. The first 1,000 service messages each month are free from Meta.",
  },
  {
    id: "social",
    label: "Social Media",
    heading: "Social Media Marketing",
    packages: [
      {
        name: "Starter",
        price: "PKR 1,999/month",
        period: "monthly",
        includes: [
          "15 posts every month",
          "2 platforms handled for you",
          "Captions and hashtags written for every post",
          "Profile setup fixed: photo, bio and links",
        ],
      },
      {
        name: "Business",
        badge: "Recommended",
        price: "PKR 3,999/month",
        period: "monthly",
        includes: [
          "20 posts + 4 reels every month",
          "3 platforms handled for you",
          "Stories to keep your page active",
          "Monthly report: what worked, what did not",
        ],
      },
      {
        name: "Growth",
        price: "PKR 5,999/month",
        period: "monthly",
        includes: [
          "30 posts + 8 reels every month",
          "4 platforms handled for you",
          "Stories and help with comment replies",
          "Monthly report and next month plan",
        ],
      },
    ],
    note: "Ad budget is separate and paid by you directly to Meta, so every rupee of ad spend is in your own account. We never promise sales or followers; we promise the work listed above, done on time.",
  },
  {
    id: "repair",
    label: "Repairing + Bundle",
    heading: "Website Repairing and Bundle",
    packages: [
      {
        name: "Repairing Check-up",
        price: "PKR 999",
        period: "one-time",
        includes: [
          "Full website check: speed, mobile, security, broken links",
          "Clear fault list in simple words",
          "Fixed repair quote before any work starts",
          "This PKR 999 is adjusted in the repair price if you get it repaired",
        ],
      },
      {
        name: "Small Repair",
        badge: "Recommended",
        price: "PKR 2,999 to 5,999",
        period: "fixed quote first",
        includes: [
          "Fix errors, broken forms and WhatsApp button repair",
          "Speed fix, so your site opens fast on mobile data",
          "Security fix and mobile layout fix",
          "Backup taken before changes, so nothing is lost",
          "Tested properly before delivery",
        ],
      },
      {
        name: "Care Plan",
        price: "PKR 999/month",
        period: "monthly",
        includes: [
          "Monthly website check",
          "Small updates done for you",
          "Backup and security check every month",
          "Priority repair if something breaks",
        ],
      },
      {
        name: "Bundle: Dukaan Launch",
        badge: "Best value",
        price: "PKR 11,999 + PKR 999/month",
        period: "one-time + monthly",
        includes: [
          "Starter website (PKR 7,999 value)",
          "WhatsApp Starter Jawab agent (setup PKR 4,999 value)",
          "Together PKR 11,999 instead of PKR 12,998 separately",
          "Your shop is found on Google, and customers get instant replies at night",
        ],
      },
    ],
    note: "Launch offer: the first few customers get free repairing and support for the first month on work built by Emanflow Digital, with clear limits agreed in writing. After that, normal charges apply.",
  },
];

export const paymentSteps = [
  "Choose your package and message us on WhatsApp.",
  "Pay half in advance. Pay the rest when your website is live.",
  "We give you the payment number on message: JazzCash, EasyPaisa or bank.",
];
