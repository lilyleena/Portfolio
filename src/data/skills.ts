/**
 * Technical skills. Set `learning: true` on anything you are still learning —
 * it is rendered differently so visitors can tell current skills from learning topics.
 *
 * `logo`   — file name in /public/tech (without .svg). Skills without a logo get a generic icon.
 * `short`  — shorter label for the small tile, when the full name would not fit.
 * `invert` — set for black logos so they flip to white in dark mode.
 * `logoDark` — separate logo file used in dark mode (for multi-colour logos that `invert` would distort).
 */
export type Skill = {
  name: string;
  learning?: boolean;
  logo?: string;
  logoDark?: string;
  short?: string;
  invert?: boolean;
};

export type SkillGroup = {
  id: string;
  title: string;
  icon: "code" | "server" | "layout" | "database" | "smartphone" | "sparkles" | "wrench";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "code",
    skills: [
      { name: "Java", logo: "java" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "Python", logo: "python" },
      { name: "Kotlin", logo: "kotlin", learning: true },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "server",
    skills: [
      { name: "Spring Boot", logo: "spring" },
      { name: "Microservices", learning: true },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "layout",
    skills: [
      { name: "HTML", logo: "html5" },
      { name: "CSS", logo: "css3" },
      { name: "Tailwind CSS", short: "Tailwind", logo: "tailwindcss" },
      { name: "Next.js", logo: "nextjs", invert: true },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: "smartphone",
    skills: [{ name: "Android", logo: "android", learning: true }],
  },
  {
    id: "database",
    title: "Database",
    icon: "database",
    skills: [{ name: "PostgreSQL", logo: "postgresql" }],
  },
  {
    id: "ai",
    title: "AI & Emerging Technologies",
    icon: "sparkles",
    skills: [
      { name: "Ollama", logo: "ollama", invert: true, learning: true },
      { name: "LangChain", logo: "langchain", invert: true, learning: true },
      { name: "Hugging Face", short: "HuggingFace", logo: "huggingface", learning: true },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    icon: "wrench",
    skills: [
      { name: "Docker", logo: "docker" },
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github", invert: true },
      { name: "Linux", logo: "linux" },
    ],
  },
];
