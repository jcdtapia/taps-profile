/**
 * All portfolio content lives here. Edit this file to make the template yours —
 * no component changes needed.
 */

export const profile: {
  name: string;
  nickname: string;
  role: string;
  location: string;
  timezone: string;
  email: string;
  resumeUrl: string;
  availability: string;
  intro: string;
  copyrightYear: number;
} = {
  name: "John Christian Tapia",
  nickname: "Taps",
  role: "Frontend Developer",
  location: "Cavite, PH",
  timezone: "GMT+8",
  email: "johnchristiandtapia@gmail.com",
  resumeUrl: "/resume.pdf",
  availability: "Available for new projects",
  intro:
    "Frontend developer focused on design systems, motion, and performance. I turn rough ideas into production-ready products that people actually enjoy using.",
  copyrightYear: 2026,
};

export const navLinks = [
  { id: "about", label: "About", href: "/#about" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "stack", label: "Stack", href: "/#stack" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const about = {
  paragraphs: [
    "I started out tweaking blog themes and never stopped. Today I sit at the seam between design and engineering — the place where a Figma frame becomes something you can click, tab through, and trust.",
    "I care about the boring parts as much as the shiny ones: semantic markup, sensible state, honest loading states, and bundles that respect slow phones.",
  ],
  facts: [
    { label: "Experience", value: "4+ years" },
    { label: "Focus", value: "React, design systems, accessibility" },
    { label: "Based in", value: "Cavite, PH (GMT+8)" },
  ],
};

export const projects: {
  title: string;
  year: string;
  role: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
}[] = [
  {
    title: "Ledgerly",
    year: "2026",
    role: "Lead Frontend",
    description:
      "A finance dashboard for small teams. Rebuilt the charting layer with virtualised tables, cutting interaction latency by 62%.",
    tags: ["Next.js", "TypeScript", "D3", "TanStack Table"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Orbit UI",
    year: "2025",
    role: "Creator",
    description:
      "An open-source, headless component library with 40+ accessible primitives and a token-driven theming engine.",
    tags: ["React", "Radix", "Storybook", "Vitest"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Wayfare",
    year: "2024",
    role: "Frontend Engineer",
    description:
      "A travel booking flow redesigned for mobile-first users. Conversion up 18% after the new step-by-step checkout.",
    tags: ["React Native Web", "Zustand", "Framer Motion"],
    liveUrl: "#",
  },
  {
    title: "Kiln Studio",
    year: "2023",
    role: "Freelance",
    description:
      "Marketing site and CMS for a ceramics studio. Scroll-driven storytelling with a 100 Lighthouse performance score.",
    tags: ["Astro", "Sanity", "GSAP"],
    liveUrl: "#",
  },
];

export const experience = [
  {
    period: "2024 — Now",
    role: "Senior Frontend Engineer",
    company: "Company One",
    summary:
      "Own the design system and web performance budget across three product squads.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    period: "2021 — 2024",
    role: "Frontend Engineer",
    company: "Company Two",
    summary:
      "Shipped the customer portal rewrite and led the migration from CRA to Next.js.",
    stack: ["React", "GraphQL", "Jest"],
  },
  {
    period: "2019 — 2021",
    role: "UI Developer",
    company: "Company Three",
    summary:
      "Built marketing pages and email templates; introduced the team's first component library.",
    stack: ["Vue", "SCSS", "Figma"],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks", items: ["React", "Next.js"] },
  { title: "Styling", items: ["Tailwind CSS", "CSS Modules", "Framer Motion"] },
  { title: "Quality", items: ["Vitest"] },
  { title: "Tooling", items: ["Vite", "Turbopack", "Figma"] },
];

export const exploring = ["WebGPU", "View Transitions API", "React Compiler"];

export const socials = [
  { label: "GitHub", href: "https://github.com/jcdtapia/taps-profile" },
  { label: "LinkedIn", href: "https://linkedin.com/in/johnchristiantapia" },
];
