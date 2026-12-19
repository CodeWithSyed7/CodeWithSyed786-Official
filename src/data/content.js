import { drKinzaCover, emanAiCover, weatherCover } from "./covers";
/**
 * EDIT YOUR WEBSITE TEXT HERE.
 *
 * This one file holds almost everything visitors read: your name and
 * links, skills, services, projects, journey and resume facts.
 * To change wording, just edit the text between the quotes and save —
 * you do not need to touch the component files for normal updates.
 * To add a project or skill, copy one existing { ... } block, paste it
 * below, and change the words inside.
 */

/**
 * Honesty rules for editors:
 * - Only list skills, projects and services that can be evidenced.
 * - Give every project a truthful status; concepts are labelled as concepts.
 * - Only add a link when it has been verified to work and to be his.
 * - No statistics, testimonials or achievements without a real source.
 */

import { portraitPhoto } from "./photos";

export const profile = {
  name: "Syed Eman Ali Shah",
  shortName: "Syed Eman",
  location: "Pakistan",
  brand: "CodeWithSyed786",
  role: "Frontend developer",
  study: "Computer Information Technology student",
  // PORTRAIT PHOTO: to swap in a new photo, change ONLY this one line.
  // Either paste a new image URL, or put the file in public/ (for
  // example public/portrait.jpg) and set this to "/portrait.jpg"
  // (currently the embedded photo from src/data/photos.js).
  // The hero and About sections both use it automatically.
  avatarUrl: portraitPhoto,
  email: "sg541914@gmail.com",
  whatsappUrl: "https://wa.me/923416130231",
  siteUrl: "https://codewithsyed786-official.vercel.app/",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/CodeWithSyed7", handle: "CodeWithSyed7" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/CodeWithSyed786",
    handle: "CodeWithSyed786",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/CodeWithSyed786",
    handle: "CodeWithSyed786",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/CodeWithSyed786",
    handle: "CodeWithSyed786",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@CodeWithSyed786",
    handle: "@CodeWithSyed786",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@CodeWithSyed786",
    handle: "@CodeWithSyed786",
  },
  {
    label: "Threads",
    href: "https://www.threads.net/@CodeWithSyed786",
    handle: "@CodeWithSyed786",
  },
];

/**
 * FAQ — keep in sync with the FAQPage schema in index.html.
 * Plain factual answers so search engines and AI assistants describe
 * Emanflow Digital correctly. No invented claims.
 */
export const faqs = [
  {
    question: "What is Emanflow Digital?",
    answer:
      "Emanflow Digital is a Pakistan-based web studio founded by Syed Eman Ali Shah, known online as CodeWithSyed786. It builds modern websites, WhatsApp AI agents and social media marketing for small businesses, shops and clinics.",
  },
  {
    question: "Who is Syed Eman Ali Shah (CodeWithSyed786)?",
    answer:
      "Syed Eman Ali Shah is a website developer and 3rd-year Computer Information Technology student in Pakistan. He is the founder of Emanflow Digital and posts as CodeWithSyed786 on Instagram, YouTube, Facebook, TikTok, Threads, LinkedIn and GitHub.",
  },
  {
    question: "What services does Emanflow Digital offer?",
    answer:
      "Emanflow Digital offers website development as its main service, plus WhatsApp AI agents that answer customer messages, and social media marketing and advertising for businesses.",
  },
  {
    question: "How can I get a website made by Emanflow Digital?",
    answer:
      "Message Syed Eman on WhatsApp or use the contact form on this portfolio. Tell him about your business and what you need; he will reply with a clear scope and price before any work starts.",
  },
  {
    question: "Where is Emanflow Digital based?",
    answer:
      "Emanflow Digital is based in Pakistan and works with businesses online, so clients anywhere in Pakistan can order a website, a WhatsApp AI agent or social media marketing.",
  },
];

/** Primary navigation, in page order. "Resume" is handled separately in the header/footer. */
export const navLinks = [
  { label: "Home", href: "#explore" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Core web",
    summary: "The fundamentals every project here is built on.",
    skills: [
      { name: "HTML", level: "Building with" },
      { name: "CSS", level: "Building with" },
      { name: "JavaScript", level: "Building with" },
      { name: "Responsive UI", level: "Building with" },
      { name: "TypeScript", level: "Learning" },
    ],
  },
  {
    title: "Frontend development",
    summary: "Component-based interfaces and the styling tools around them.",
    skills: [
      { name: "React", level: "Building with" },
      { name: "Tailwind CSS", level: "Learning" },
      { name: "Bootstrap", level: "Exploring" },
    ],
  },
  {
    title: "Tools & workflow",
    summary: "How the work gets written, versioned and debugged.",
    skills: [
      { name: "Git", level: "Building with" },
      { name: "GitHub", level: "Building with" },
      { name: "Visual Studio Code", level: "Building with" },
    ],
  },
  {
    title: "AI & backend tools",
    summary: "Used practically in projects; deeper backend work is still ahead.",
    skills: [
      { name: "AI tools (OpenAI, Gemini)", level: "Building with" },
      { name: "Firebase", level: "Exploring" },
    ],
  },
  {
    title: "Programming foundations",
    summary: "From CIT coursework, still being strengthened.",
    skills: [{ name: "C++", level: "Learning" }],
  },
];

export const services = [
  {
    title: "Website Development",
    status: "Core offering",
    description:
      "Fast, modern websites for businesses — built with React and checked on real phone sizes.",
    includes: ["Mobile-first, responsive layouts", "Basic SEO and accessible markup", "Deployment help (e.g. Vercel)"],
  },
  {
    title: "WhatsApp AI Agent Development",
    status: "AI offering",
    description:
      "WhatsApp agents that answer common customer questions and guide people to the right information.",
    includes: ["Question-answering flows", "Careful prompts, human fallback", "Clear, honest limits"],
  },
  {
    title: "Social Media Marketing & Advertising",
    status: "Marketing offering",
    description:
      "Content, posts and ads that help local businesses get seen and bring customers to their website.",
    includes: ["Profile and content planning", "Promotional posts and ads", "Consistent branding and links"],
  },
];

/**
 * PROJECT COVER IMAGES — two ways to set one:
 *
 * 1) PERMANENT (recommended, ships with the site for every visitor):
 *    Save your screenshot into the `public/projects/` folder, then set
 *    the project's `image` field below to that path, for example:
 *        image: "/projects/eman-ai.png",
 *    JPG, PNG or WebP all work. A wide screenshot (about 16:10, e.g.
 *    1280x800) fits the card best; it is cropped to fill, never stretched.
 *
 * 2) QUICK PREVIEW (no code): use the "Manage covers" button in the
 *    Projects section to upload/replace/remove a cover right in the
 *    browser. That copy is saved only in that browser (IndexedDB), so
 *    other visitors won't see it — use option 1 to publish a cover.
 *
 * Leave `image: ""` and the card shows a clean designed placeholder
 * with the project name instead of a fake screenshot.
 */

/** Only projects that genuinely work are listed here (owner's rule). */
export const featuredProjects = [
  {
    name: "Eman AI",
    status: "Working project",
    category: "Islamic Assistant",
    summary: "Islamic knowledge assistant with a calm, focused chat interface.",
    description:
      "A conversational Islamic knowledge assistant designed to make learning resources easier to explore through a focused, accessible web interface, bringing AI-assisted interaction and a clean user experience together.",
    highlights: [
      "Conversational interface centred on asking and reading",
      "AI-assisted responses presented in a calm, readable layout",
    ],
    tech: ["React", "AI", "Web"],
    image: emanAiCover,
  },
  {
    name: "Dr. Kinza Saleem",
    status: "Client portfolio — live",
    category: "Professional Portfolio",
    summary: "Professional portfolio website built for a real client.",
    description:
      "A responsive professional portfolio created for a real client, with clear content structure and a polished interface presenting services, information and contact details across desktop and mobile screens.",
    highlights: [
      "Services, information and contact details in one clear structure",
      "Responsive layout checked across desktop and mobile",
    ],
    tech: ["React", "CSS", "Responsive UI"],
    image: drKinzaCover,
    link: { label: "View live site", href: "https://dr-kinza-portfolio.web.app" },
  },
  {
    name: "Weather App",
    status: "Small tool project — live",
    category: "Web App",
    summary: "Live weather for any city, with a 5-day forecast.",
    description:
      "A small practice/tool project built with plain HTML, CSS and JavaScript. Search any city to see current temperature, condition, humidity, wind and a 5-day forecast, using live data from the free Open-Meteo API.",
    highlights: [
      "Real live data — no API key, no fake numbers",
      "One simple file of plain JavaScript, easy to read and edit",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Open-Meteo API"],
    image: weatherCover,
    link: { label: "Open live app", href: "/weather/" },
  },
];

/** Kept for layout compatibility; only working projects are listed. */
export const moreProjects = [];
export const conceptProjects = [];

/** Broad, truthful stages. Specific dates are intentionally not claimed. */
export const journey = [
  {
    phase: "Foundation",
    title: "Computer Information Technology studies",
    description:
      "Studying CIT, with coursework across programming, web development, computer networks, digital logic and applied mathematics — the base everything else builds on.",
  },
  {
    phase: "First steps",
    title: "Web fundamentals",
    description:
      "Learning HTML and CSS properly: semantic markup, layout, and making pages that hold together on a small phone screen, not just a desktop monitor.",
  },
  {
    phase: "Building",
    title: "JavaScript and React projects",
    description:
      "Moving from static pages to interactive interfaces with JavaScript and React, using Git and GitHub for version control, and learning through debugging real errors rather than only tutorials.",
  },
  {
    phase: "Exploring",
    title: "AI-assisted projects",
    description:
      "Experimenting with AI tools in practical projects — assistants, workflows and content — while learning where AI genuinely helps and where it needs careful limits.",
  },
  {
    phase: "Now",
    title: "Current focus",
    description:
      "Strengthening React and JavaScript, learning TypeScript, and building websites, WhatsApp AI agents and social media marketing skills. The working style stays the same: build, debug, improve.",
  },
];

export const resumeFacts = {
  summary:
    "Computer Information Technology student with a strong interest in web development, AI and digital creativity. Building real projects with HTML, CSS, JavaScript and React, and growing through practical experience, debugging and consistent practice.",
  education: {
    qualification: "Diploma in Computer Information Technology (DAE CIT)",
    institution: "Punjab Board of Technical Education (PBTE) — Rasul",
    subjects: [
      "Programming",
      "Web Development",
      "Computer Networks",
      "Digital Logic",
      "Mathematics (Applied)",
      "Graphics & Computer Applications",
    ],
  },
  experience: {
    title: "Social Media & Digital Content Experience",
    detail: "1 month — content creation & management",
    points: [
      "Created and managed digital content for social media",
      "Worked with AI-assisted image and video creation",
      "Created promotional content and advertisements",
    ],
  },
  languages: [
    "English — Professional",
    "Urdu — Fluent",
    "Punjabi — Fluent",
    "Hindi — Fluent",
    "Arabic, Chinese, Indonesian, Bengali, Persian — Basic",
  ],
  interests: [
    "Web Development",
    "Artificial Intelligence",
    "Programming",
    "Cybersecurity (learning)",
    "Design & UI/UX",
  ],
};

/**
 * PRICING — edit prices here, the Pricing section updates itself.
 * Prices approved by Syed Eman on 2026-12-19 (Version 2 pricing file).
 * Special offer = first 5 customers only, then normal price applies.
 * Domain/hosting, Meta message fees and ad budget are always separate
 * and billed at actual cost in the client's own name.
 */
export const pricingNote =
  "Special offer sirf pehle 5 customers ke liye hai. Slots khatam hote hi normal price lagegi. Domain aur hosting ki asal qeemat alag hai, hamesha aap ke apne naam par, bill ke saath.";

export const pricingGroups = [
  {
    id: "website",
    label: "Website",
    heading: "Website Development",
    packages: [
      {
        name: "Starter Dukaan",
        problem: "Customer Google par aap ki dukaan dhoondhta hai, kuch nahi milta, aur wo doosri dukaan se le leta hai.",
        solution: "5-page website jo mobile par tez chale — services, timing, location aur WhatsApp button ek hi jagah.",
        includes: ["5 pages tak, mobile-first design", "WhatsApp button + contact form", "Google Maps aur basic SEO setup", "2 revision rounds, delivery 5–7 din"],
        normal: "PKR 24,999",
        special: "PKR 17,499",
        period: "one-time",
      },
      {
        name: "Business",
        badge: "Recommended",
        problem: "Har cheez ki price WhatsApp par poochni parti hai. Jawab late ho to customer thak kar chala jata hai.",
        solution: "10 pages tak ki website catalog ke saath — customer khud cheez dekhe, pasand kare, ek click se WhatsApp par order bheje.",
        includes: ["Product / service catalog", "WhatsApp order aur FAQ section", "Advanced SEO aur speed optimization", "3 revision rounds, delivery 7–12 din"],
        normal: "PKR 44,999",
        special: "PKR 32,999",
        period: "one-time",
      },
      {
        name: "Premium",
        problem: "Business barh raha hai lekin website purani lagti hai, bare customer ka bharosa nahi banta.",
        solution: "15 pages tak ki premium website booking system, blog aur mazboot SEO ke saath — bari company jaisa bharosa.",
        includes: ["Booking / enquiry system", "Blog section aur schema SEO", "1 month free chhoti updates", "4 revision rounds, delivery 14–21 din"],
        normal: "PKR 74,999",
        special: "PKR 53,499",
        period: "one-time",
      },
    ],
  },
  {
    id: "whatsapp",
    label: "WhatsApp AI",
    heading: "WhatsApp AI Agent",
    packages: [
      {
        name: "Starter Jawab",
        problem: "Raat ko ya rush mein message aata hai, jawab ghanton baad milta hai. Har late jawab ek gaya hua order hai.",
        solution: "Agent foran jawab deta hai — price, timing, location, delivery. Mushkil sawal aaye to baat aap ko de deta hai.",
        includes: ["Aam sawalon ke foran jawab", "Menu aur insaan ko handover", "Official WhatsApp Business API setup"],
        normal: "Setup PKR 19,999 + PKR 4,999/month",
        special: "Setup PKR 14,399 + PKR 3,699/month",
        period: "special monthly rate pehle 3 month",
      },
      {
        name: "Business Order",
        badge: "Recommended",
        problem: "Customer sirf price nahi poochta, order bhi karna chahta hai. Har message khud dein to dukaan ka kaam rukta hai.",
        solution: "AI agent Roman Urdu aur English mein aap ki price list se jawab deta hai, catalog bhejta hai, order le kar aap ko tayyar bhej deta hai.",
        includes: ["Starter wala sab kuch", "AI jawab aap ki price list se", "Catalog aur order / appointment lena"],
        normal: "Setup PKR 34,999 + PKR 7,999/month",
        special: "Setup PKR 25,749 + PKR 5,974/month",
        period: "special monthly rate pehle 3 month",
      },
      {
        name: "Growth",
        problem: "Customer ek dafa le kar bhool jata hai. Dobara bulane ka system nahi, har month naye customer ke peeche bhagna parta hai.",
        solution: "Follow-up messages, har month agent ki tuning aur report, priority support. Purana customer wapas aata hai.",
        includes: ["Business wala sab kuch", "Follow-up message setting", "Monthly tuning, report, priority support"],
        normal: "Setup PKR 59,999 + PKR 12,999/month",
        special: "Setup PKR 44,299 + PKR 9,682/month",
        period: "special monthly rate pehle 3 month",
      },
    ],
  },
  {
    id: "social",
    label: "Social Media",
    heading: "Social Media Marketing",
    packages: [
      {
        name: "Starter",
        problem: "Page bana hai lekin hafton se koi post nahi. Customer samajhta hai business band hai.",
        solution: "Har month 8 posts tayyar aur schedule, captions ke saath. Page zinda lagta hai, bharosa banta hai.",
        includes: ["1 platform, 8 posts/month", "Captions aur scheduling", "Pehle month profile safai"],
        normal: "PKR 14,999/month",
        special: "PKR 11,124/month",
        period: "special rate pehla month",
      },
      {
        name: "Business",
        badge: "Recommended",
        problem: "Sirf photo wali posts par log rukte nahi. Reel na ho to naye logon tak pohanch nahi banti.",
        solution: "2 platforms par 12 posts aur 4 reels har month, report ke saath ke kya chala aur kya nahi.",
        includes: ["12 posts + 4 reels/month", "Captions aur scheduling", "Monthly report"],
        normal: "PKR 24,999/month",
        special: "PKR 18,540/month",
        period: "special rate pehla month",
      },
      {
        name: "Growth",
        problem: "Posts ho rahi hain lekin order nahi aa raha, kyun ke sahi logon tak pohanch nahi rahi.",
        solution: "3 platforms, 16 posts, 8 reels aur ad campaign ki setting — post un logon ko dikhe jo khareed sakte hain.",
        includes: ["16 posts + 8 reels/month", "Ad campaign setting aur dekh bhaal", "Monthly report aur mashwara"],
        normal: "PKR 39,999/month",
        special: "PKR 29,870/month",
        period: "special rate pehla month",
      },
    ],
  },
  {
    id: "repair",
    label: "Repairing + Bundle",
    heading: "Website Repairing aur Bundle",
    packages: [
      {
        name: "Repairing Check-up",
        problem: "Website mein kuch kharab hai lekin pata nahi kya, aur har developer alag qeemat batata hai.",
        solution: "Poori website check kar ke fault ki list aur fixed repair quote. Repair karwayein to ye qeemat us mein adjust ho jati hai.",
        includes: ["Fault ki mukammal list", "Fixed repair quote, koi surprise bill nahi"],
        normal: "PKR 1,999",
        special: "PKR 1,499",
        period: "one-time",
      },
      {
        name: "Small Repair",
        problem: "Form kaam nahi karta, button toota hai, mobile par design bigra hai — customer message hi nahi kar pata.",
        solution: "Fault theek kar ke test kar ke dete hain. Kaam shuru hone se pehle fixed qeemat tay ho jati hai.",
        includes: ["Form, button, mobile design fixing", "Test kar ke delivery"],
        normal: "PKR 4,999 se shuru",
        special: "PKR 3,699 se shuru",
        period: "fault ke hisaab se fixed quote",
      },
      {
        name: "Care Plan",
        problem: "Website ban gayi lekin updates, backup aur security ka khayal na rakha to ek din site band ho sakti hai.",
        solution: "Har month chhoti updates, backup aur security check. Kharabi par pehle jawab, sukoon wala system.",
        includes: ["Monthly updates aur backup check", "Security check", "Kharabi par priority jawab"],
        normal: "PKR 2,999/month",
        special: "PKR 2,149/month",
        period: "special rate pehle 3 month",
      },
      {
        name: "Bundle: Dukaan Launch",
        badge: "Best value",
        problem: "Dukaan online bhi nahi, aur WhatsApp jawab bhi late. Dono taraf se customer ja raha hai.",
        solution: "Starter website + WhatsApp Starter agent ek saath. Dukaan Google par bhi mile, raat ko jawab bhi mile.",
        includes: ["Starter Dukaan website", "WhatsApp Starter agent", "Alag alag PKR 44,998 ka kaam bundle mein kam"],
        normal: "PKR 39,999 + PKR 4,999/month",
        special: "PKR 29,870 + PKR 3,699/month",
        period: "one-time + monthly",
      },
    ],
  },
];
