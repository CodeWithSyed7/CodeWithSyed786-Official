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
];

/** Primary navigation, in page order. "Resume" is handled separately in the header/footer. */
export const navLinks = [
  { label: "Home", href: "#explore" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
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

/** Featured work — the three projects shown first, as in the design references. */
export const featuredProjects = [
  {
    name: "Eman AI",
    status: "Built project",
    category: "Islamic Assistant",
    summary: "Islamic knowledge assistant with a calm, focused chat interface.",
    description:
      "A conversational Islamic knowledge assistant designed to make learning resources easier to explore through a focused, accessible web interface, bringing AI-assisted interaction and a clean user experience together.",
    highlights: [
      "Conversational interface centred on asking and reading",
      "AI-assisted responses presented in a calm, readable layout",
    ],
    tech: ["React", "AI", "Web"],
    image: "", // permanent cover, e.g. "/projects/eman-ai.png" (see note above)
    // No verified public link yet — add one here only after checking it.
  },
  {
    name: "Quespry",
    status: "Built project",
    category: "Math Scanner App",
    summary: "Math question scanner that helps students work through problems.",
    description:
      "A math question scanner for students — point it at a maths question and get help working through it, instead of staring at a blank page.",
    highlights: [],
    tech: [],
    image: "", // permanent cover, e.g. "/projects/quespry.png" (see note above)
    // No verified public link yet — add one here only after checking it.
  },
  {
    name: "PromptForge",
    status: "Built project",
    category: "Prompt Manager",
    summary: "Save, organise and reuse the AI prompts that actually work.",
    description:
      "A smart prompt manager app for saving, organising and reusing the AI prompts that actually work, instead of losing them in old chat threads.",
    highlights: [],
    tech: [],
    image: "", // permanent cover, e.g. "/projects/promptforge.png" (see note above)
    // No verified public link yet — add one here only after checking it.
  },
];

/** More real work, shown after the featured three so nothing is lost. */
export const moreProjects = [
  {
    name: "AstraFlow AI",
    status: "Concept in development",
    category: "AI Workspace",
    summary: "Concept workspace where specialist AI assistants share tasks.",
    description:
      "A multi-agent AI workspace concept for organising development tasks and working with specialist assistants, built around practical workflows and a streamlined developer experience.",
    highlights: [
      "Explores how specialist AI assistants could share one workspace",
      "Focused on developer task organisation, not a finished product",
    ],
    tech: ["React", "AI", "Workflow"],
    image: "", // permanent cover, e.g. "/projects/astraflow-ai.png" (see note above)
  },
  {
    name: "Dr. Kinza Saleem",
    status: "Client portfolio",
    category: "Professional Portfolio",
    summary: "Professional portfolio website built for a real client.",
    description:
      "A responsive professional portfolio created for a real client, with clear content structure and a polished interface presenting services, information and contact details across desktop and mobile screens.",
    highlights: [
      "Services, information and contact details in one clear structure",
      "Responsive layout checked across desktop and mobile",
    ],
    tech: ["React", "CSS", "Responsive UI"],
    image: "", // permanent cover, e.g. "/projects/dr-kinza-saleem.png" (see note above)
    link: { label: "View live site", href: "https://dr-kinza-portfolio.web.app" },
  },
];

/**
 * Named in the project brief with short verified descriptions only.
 * Do not add features, technologies or links until they are confirmed.
 */
export const conceptProjects = [
  {
    name: "ARVIONEX",
    status: "In development",
    summary: "Architecture and AI website, currently in development.",
    description: "An architecture and AI-related website project, currently in development.",
    highlights: [],
    tech: [],
    image: "", // permanent cover, e.g. "/projects/my-project.png" (see note above)
  },
  {
    name: "Hospital Connect",
    status: "Academic concept",
    summary: "Academic concept for appointments and issue reporting.",
    description:
      "An academic project concept for hospital appointments and issue reporting. A study concept, not a deployed hospital system.",
    highlights: [],
    tech: [],
    image: "", // permanent cover, e.g. "/projects/my-project.png" (see note above)
  },
  {
    name: "JARVIS",
    status: "Concept",
    summary: "AI personal assistant concept — not a finished product.",
    description:
      "An AI personal assistant application concept. It is presented here as a concept only — there is no assistant embedded in this portfolio.",
    highlights: [],
    tech: [],
    image: "", // permanent cover, e.g. "/projects/my-project.png" (see note above)
  },
];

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
