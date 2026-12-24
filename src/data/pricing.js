/**
 * Emanflow Digital pricing. Launch prices approved by Syed Eman.
 * Edit prices here only. The Pricing section updates itself.
 * Domain and hosting stay in the client name at actual cost.
 * Ad budget is separate at actual cost.
 */
export const pricingGroups = [
  {
    id: "website",
    icon: "globe",
    label: "Website Development",
    heading: "Website development packages",
    sub: "Fast, secure and mobile-first websites that bring customers to your business.",
    extra:
      "Extra page PKR 999. Database for Business PKR 4,999. Care Plan PKR 999 / month. Domain and hosting cost extra. We tell you the price first. Domain stays in your name.",
    packages: [
      {
        name: "Starter",
        subtitle: "For small shops",
        price: "PKR 7,999",
        period: "one-time payment",
        cta: "Start with Starter",
        waLabel: "Website Starter",
        includes: [
          "Up to 5 pages for your business",
          "Fast mobile design",
          "WhatsApp chat button on every page",
          "Call button on every page",
          "Contact form to your email and WhatsApp",
          "Google Maps location",
          "Address and timings",
          "Services with prices",
          "Basic Google SEO",
          "Padlock security and spam protection",
          "1 free revision after delivery",
          "7 days free support",
        ],
      },
      {
        name: "Business",
        badge: "Recommended",
        subtitle: "For growing businesses",
        price: "PKR 14,999",
        period: "one-time payment",
        cta: "Start with Business",
        waLabel: "Website Business",
        includes: [
          "Everything in Starter plus",
          "Up to 10 pages",
          "Better design with animations",
          "Online order and booking form",
          "Orders on your WhatsApp and email",
          "Products with prices",
          "Customer reviews",
          "Photo gallery",
          "Google Business Profile help",
          "Google Maps and timings",
          "SEO for every page",
          "Extra security for forms",
          "Padlock security and spam protection",
          "2 free revisions after delivery",
          "15 days free support",
        ],
      },
      {
        name: "Premium",
        subtitle: "Full package",
        price: "PKR 24,999",
        period: "one-time payment",
        cta: "Start with Premium",
        waLabel: "Website Premium",
        includes: [
          "Everything in Business plus",
          "Up to 15 pages",
          "Best design with animations",
          "Database for orders and products",
          "Update prices yourself",
          "Order form to WhatsApp and email",
          "Chatbot on your site",
          "Reviews and photo gallery",
          "Advanced SEO and Search Console",
          "Fast loading speed",
          "Backup setup",
          "Full security setup",
          "Priority support for one month",
          "3 free revisions after delivery",
        ],
      },
    ],
    note: "Online store starts from PKR 24,999 after we agree the full scope in writing.",
  },
  {     id: "social",     icon: "megaphone",     label: "Social Media Marketing",     heading: "Social media marketing packages",     sub: "Monthly content and ads that keep your business visible and bring in enquiries.",     extra:       "Ad budget is separate at actual cost. Setup is included in the monthly price.",     packages: [       {         name: "Starter",         subtitle: "For a steady presence",         price: "PKR 9,999",         period: "/ month",         cta: "Start with Starter",         waLabel: "Social Media Starter",         includes: [           "8 posts per month",           "Captions in English and Urdu",           "Profile cover and highlights",           "Monthly results summary",         ],       },       {         name: "Growth",         subtitle: "For growing enquiries",         price: "PKR 19,999",         period: "/ month",         badge: "Most popular",         cta: "Start with Growth",         waLabel: "Social Media Growth",         includes: [           "16 posts per month",           "4 short videos per month",           "Ad setup and management",           "Captions in English and Urdu",           "Monthly results summary",         ],       },       {         name: "Premium",         subtitle: "For a full push",         price: "PKR 34,999",         period: "/ month",         cta: "Start with Premium",         waLabel: "Social Media Premium",         includes: [           "24 posts per month",           "8 short videos per month",           "Ad setup and management",           "Priority support",           "Monthly results summary",         ],       },     ],     note: "Prices in PKR. Ad budget is separate at actual cost.",   },  {
    id: "repair",
    icon: "wrench",
    label: "Website Repairing",
    heading: "Website repairing packages",
    sub: "Slow site or broken form. First we check the problem. Then we give a fixed price.",
    extra:
      "New features and redesign work are quoted separately. The check-up fee is adjusted in the repair bill.",
    packages: [
      {
        name: "Check-up",
        subtitle: "Know the problem",
        price: "PKR 999",
        period: "one-time payment",
        cta: "Book a check-up",
        waLabel: "Website Check-up",
        includes: [
          "Full website check",
          "Speed and security test",
          "Form and WhatsApp button test",
          "Simple report",
          "Fixed repair price",
          "Fee adjusted in repair",
        ],
      },
      {
        name: "Small Repair",
        badge: "Recommended",
        subtitle: "Fixed price repair",
        price: "PKR 2,999–5,999",
        period: "fixed quote after check-up",
        cta: "Repair my website",
        waLabel: "Small Repair",
        includes: [
          "Broken pages fixed",
          "Form and WhatsApp button fixed",
          "Speed fixed",
          "Security fixed",
          "Mobile view fixed",
          "Tested before delivery",
          "Check-up fee adjusted",
          "1 free recheck within 7 days",
        ],
      },
      {
        name: "Care Plan",
        subtitle: "Monthly website care",
        price: "PKR 999",
        period: "/ month",
        cta: "Start the Care Plan",
        waLabel: "Website Care Plan",
        includes: [
          "Monthly check",
          "2 small updates monthly for text and photos",
          "Backup checked monthly",
          "Priority repair",
          "Big work price told first",
        ],
      },
    ],
      },
    ],
    note: "Launch offer for our first few customers. Repairing and support on our own work stay free for the first month, within limits agreed in writing.",
  },
];

export const paymentSteps = [
  {
    icon: "cart",
    title: "Choose a package",
    text: "Message us the package name. We confirm the total price first.",
  },
  {
    icon: "wallet",
    title: "Pay half to start",
    text: "You pay 50% to start. Rest when your website is live.",
  },
  {
    icon: "chat",
    title: "Get payment number",
    text: "We send you JazzCash, EasyPaisa or bank number in the chat.",
  },
];

export const pricingFaqs = [
  {
    icon: "globe",
    q: "Are domain and hosting charged separately?",
    a: "Yes. Domain and hosting cost extra. We tell you the real price and confirm it with you before work starts. The domain stays in your own name.",
  },
  {
    icon: "card",
    q: "How do I pay?",
    a: "First choose a package and confirm the total price. You pay half to start and the rest when your website is live. We send the JazzCash, EasyPaisa or bank details in the chat.",
  },
  {
    icon: "refresh",
    q: "Can I stop a social media plan at any time?",
    a: "Before you stop, please confirm the current billing period and any work already planned, so no post or reel is left half done. We never add hidden charges.",
  },
  {
    icon: "help",
    q: "What happens after I choose a package?",
    a: "We confirm what you need, the work included, the time it will take and the total price. Work starts after the agreed advance payment and your content reach us. We test everything before delivery.",
  },
];
