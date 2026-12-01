/**
 * Personal information used across the whole site.
 * Edit this file to update your details — every section reads from here.
 */
export const site = {
  name: "Tha Lina",
  title: "Full-Stack Developer | Java Backend Developer",
  location: "Phnom Penh, Cambodia",
  email: "linatha2406@gmail.com",

  // Add your real profile URLs. Empty strings hide the link everywhere on the site.
  github: "https://github.com/lilyleena",
  linkedin: "https://www.linkedin.com/in/lina-tha/",
  // Telegram, opened by phone number: 096 548 1110 in international form (+855, no leading 0).
  // If you set a Telegram username, "https://t.me/<username>" is more reliable.
  telegram: "https://t.me/+855965481110",

  // Optional portrait shown in the About section, e.g. "/images/portrait.jpg" (put the file in /public/images).
  // Any photo works; it is cropped to a tall frame (crop position: object-[..] in PortraitCard.tsx).
  portrait: "/images/portrait.webp",

  currentlyLearning: ["Spring Boot Microservices", "Local LLM (RAG)"],

  copyrightYear: 2026,
} as const;

export type SocialLink = { label: string; href: string };

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Telegram", href: site.telegram },
].filter((link) => link.href.length > 0);

export const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Learning Journey" },
  { id: "contact", label: "Contact" },
] as const;
