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
    question: "How long does a website take?",
    answer:
      "It depends on the pages and content. Before work starts you get a clear scope, price and delivery estimate in writing. Half is paid to start and the rest when the work is live.",
  },
  {
    question: "Who owns the domain and hosting?",
    answer:
      "You do. Domain and hosting stay in your own name and email, and you see the real bill. Nothing is locked to Emanflow Digital.",
  },
  {
    question: "What does maintenance cover?",
    answer:
      "The Care Plan at PKR 999 a month covers a monthly check, small updates, backup and security check, and priority repair if something breaks.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Starter includes 1 free revision, Business 2 and Premium 3, for small changes after delivery. Bigger changes are quoted before work starts.",
  },
  {
    question: "What extra costs can there be?",
    answer:
      "Domain and hosting at actual cost, Meta message fees for WhatsApp AI, and ad budget paid directly to Meta. Every extra cost is told before you pay.",
  },
  {
    question: "Can you repair my existing website?",
    answer:
      "Yes. A repairing check-up costs PKR 999 and is adjusted in the repair bill. You get the fault list and a fixed quote before any repair starts.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your business name, services, prices, photos if you have them, and the WhatsApp number customers should reach. The rest is agreed together in simple words.",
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
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Core web",
    icon: "globe",
    summary: "The fundamentals every project here is built on.",
    skills: [
      { name: "HTML", level: "Building with", note: "Strong foundation" },
      { name: "CSS", level: "Building with", note: "Clean & responsive" },
      { name: "JavaScript", level: "Building with", note: "Dynamic & interactive" },
    ],
  },
  {
    title: "Frontend",
    icon: "layout",
    summary: "Component-based interfaces that work well on phones first.",
    skills: [
      { name: "React", level: "Building with", note: "UI library of choice" },
      { name: "Responsive UI", level: "Building with", note: "Mobile-first design" },
      { name: "Tailwind CSS", level: "Learning", note: "Utility-first CSS" },
    ],
  },
  {
    title: "Tools",
    icon: "wrench",
    summary: "How the work gets written, versioned and debugged.",
    skills: [
      { name: "Git", level: "Building with", note: "Version control" },
      { name: "GitHub", level: "Building with", note: "Code hosting" },
      { name: "Visual Studio Code", level: "Building with", note: "My daily editor" },
    ],
  },
  {
    title: "Currently learning",
    icon: "book",
    summary: "In progress, one project at a time. Not sold as expertise yet.",
    skills: [
      { name: "TypeScript", level: "Learning", note: "Better JavaScript" },
      { name: "Firebase", level: "Exploring", note: "Backend services" },
      { name: "C++", level: "Coursework", note: "Programming basics" },
    ],
  },
  {
    title: "AI & integrations",
    icon: "sparkles",
    summary: "Only what is genuinely used in the projects above.",
    skills: [
      { name: "AI tools (OpenAI, Gemini)", level: "Building with", note: "Smart features" },
      { name: "Open-Meteo API", level: "Used in", note: "Weather App" },
    ],
  },
];

export const services = [
  {
    title: "Website Development",
    status: "Core offering",
    description:
      "Business websites, portfolio websites and landing pages that load fast and work properly on a phone.",
    includes: [
      "Mobile-first, responsive layouts",
      "WhatsApp and call buttons customers can tap",
      "Basic SEO and accessible markup",
      "Deployment help, for example on Vercel",
      "Website maintenance through the Care Plan",
    ],
    limits:
      "Online stores and large custom systems are quoted separately after we agree the full scope in writing.",
    workflow: "We agree the pages and price first, you approve the design, then the site is built, tested on phone sizes and launched.",
  },
  {
    title: "WhatsApp AI Solutions",
    status: "AI offering",
    description:
      "A WhatsApp agent that answers common customer questions and hands over to a person when needed.",
    includes: [
      "Customer question automation in Roman Urdu and English",
      "FAQ workflows for price, timing and location",
      "Inquiry and order handling inside the chat",
      "Human handover button on every flow",
    ],
    limits:
      "Meta charges a small fee per message, paid at actual cost. The agent answers from information you approve; it does not invent prices.",
    workflow: "We write your answers together, test the chat with real questions, then connect it to your number.",
  },
  {
    title: "Social Media Creative Services",
    status: "Marketing offering",
    description:
      "Advertisement reels, designed posts and a simple monthly plan that keeps your business visible.",
    includes: [
      "Short-form advertisement video content",
      "Promotional post designs with captions",
      "Social media planning for the month",
      "Profile, bio and links fixed properly",
    ],
    limits:
      "Ad budget is paid by you directly to Meta. We promise the listed work on time, never guaranteed sales or followers.",
    workflow: "We agree the monthly plan, you approve the content list, then reels and posts are made and scheduled.",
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
    status: "Live Project",
    type: "Personal Project",
    contribution: "Designed and built the chat interface and AI-assisted responses.",
    category: "Islamic Knowledge Assistant",
    summary: "AI assistant that provides authentic Islamic knowledge with a calm, focused chat interface.",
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
    status: "Live Project",
    type: "Client Project",
    contribution: "Designed and built the full portfolio website for the client.",
    category: "Professional Portfolio",
    summary: "Professional portfolio website built for a real client to showcase her services and expertise.",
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
    status: "Live Project",
    type: "Personal Project",
    contribution: "Built with plain HTML, CSS and JavaScript using the Open-Meteo API.",
    category: "Web Application",
    summary: "Live weather app for any city with a 5-day forecast using Open-Meteo API.",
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

// Pricing lives in src/data/pricing.js. Edit prices there only.
