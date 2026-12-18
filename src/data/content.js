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

export const profile = {
  name: "Syed Eman Ali Shah",
  brand: "CodeWithSyed786",
  role: "Frontend developer",
  study: "Computer Information Technology student",
  avatarUrl: "https://avatars.githubusercontent.com/u/284961348?v=4",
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

/** Primary navigation. "Explore" and "Resume" are handled separately in the header/footer. */
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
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
      "Responsive websites and landing pages — portfolios, business sites and small web apps — built with clean HTML, CSS, JavaScript and React, and checked on real mobile sizes before delivery.",
    includes: [
      "Mobile-first, responsive layouts",
      "Clear content structure and readable typography",
      "Basic SEO metadata and accessible markup",
      "Deployment help (for example, Vercel)",
    ],
  },
  {
    title: "Mobile App Development",
    status: "Developing offering",
    description:
      "A current area of growth rather than a long track record. If you have a small app idea, I can help shape the interface and a first working version, and I will be upfront about what I can and cannot take on.",
    includes: [
      "App interface design and prototyping",
      "Simple, focused first versions over feature bloat",
      "Honest scoping before any commitment",
    ],
  },
  {
    title: "WhatsApp AI Agent Development",
    status: "Developing offering",
    description:
      "AI-assisted WhatsApp experiences for answering common questions and guiding people to the right information. This builds on my practical work with AI tools; scope and limits are agreed clearly at the start.",
    includes: [
      "Question-answering flows for common enquiries",
      "Careful prompts and fallback to a human",
      "Clear limits — no claims the agent cannot support",
    ],
  },
];

/** Work already shown publicly on the previous portfolio. */
export const featuredProjects = [
  {
    name: "Eman AI Islamic Assistant",
    status: "Built project",
    description:
      "A conversational Islamic knowledge assistant designed to make learning resources easier to explore through a focused, accessible web interface, bringing AI-assisted interaction and a clean user experience together.",
    highlights: [
      "Conversational interface centred on asking and reading",
      "AI-assisted responses presented in a calm, readable layout",
    ],
    tech: ["React", "AI", "Web"],
    // No verified public link yet — add one here only after checking it.
  },
  {
    name: "AstraFlow AI",
    status: "Concept in development",
    description:
      "A multi-agent AI workspace concept for organising development tasks and working with specialist assistants, built around practical workflows and a streamlined developer experience.",
    highlights: [
      "Explores how specialist AI assistants could share one workspace",
      "Focused on developer task organisation, not a finished product",
    ],
    tech: ["React", "AI", "Workflow"],
  },
  {
    name: "Dr. Kinza Saleem",
    status: "Client portfolio",
    description:
      "A responsive professional portfolio created for a real client, with clear content structure and a polished interface presenting services, information and contact details across desktop and mobile screens.",
    highlights: [
      "Services, information and contact details in one clear structure",
      "Responsive layout checked across desktop and mobile",
    ],
    tech: ["React", "CSS", "Responsive UI"],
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
    description: "An architecture and AI-related website project, currently in development.",
    highlights: [],
    tech: [],
  },
  {
    name: "Hospital Connect",
    status: "Academic concept",
    description:
      "An academic project concept for hospital appointments and issue reporting. A study concept, not a deployed hospital system.",
    highlights: [],
    tech: [],
  },
  {
    name: "JARVIS",
    status: "Concept",
    description:
      "An AI personal assistant application concept. It is presented here as a concept only — there is no assistant embedded in this portfolio.",
    highlights: [],
    tech: [],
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
      "Strengthening React and JavaScript, learning TypeScript, and developing mobile app and WhatsApp AI agent skills. The working style stays the same: build, debug, improve.",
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
