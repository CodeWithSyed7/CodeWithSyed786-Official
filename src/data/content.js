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

// Pricing lives in src/data/pricing.js. Edit prices there only.
