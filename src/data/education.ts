/** Education & training timeline. Optional fields are hidden when empty. */
export type TopicGroup = { label: string; items: string[] };

export type EducationEntry = {
  period: string;
  institution: string;
  program: string;
  status?: "current" | "completed";
  summary?: string;
  topics?: TopicGroup[];
  href?: string;
};

export const education: EducationEntry[] = [
  {
    period: "Jul 27 – Dec 3, 2026",
    institution: "HRD Center",
    program: "Advanced Course · 630 hours",
    status: "current",
    summary: "Spring Boot Microservices and Local LLM (RAG).",
    topics: [
      {
        label: "AI Engineering",
        items: ["Local LLM", "Python", "Ollama", "Hugging Face", "RAG", "LangChain"],
      },
      {
        label: "Spring Advanced",
        items: ["Spring Boot", "Microservices", "API Gateway", "Service Discovery", "Docker Compose"],
      },
      { label: "Native Android", items: ["Kotlin", "Jetpack Compose", "MVVM", "Firebase"] },
    ],
    href: "#journey",
  },
  {
    period: "Feb 2 – Jul 9, 2026",
    institution: "HRD Center",
    program: "Basic Course · 810 hours",
    status: "completed",
    topics: [
      { label: "Java", items: ["J2SE", "Basic Java", "OOP", "J2EE", "Maven", "MVC Pattern"] },
      {
        label: "Web",
        items: ["HTML", "CSS", "JavaScript", "CSS Flexbox", "Tailwind CSS", "JSON", "Next.js"],
      },
      {
        label: "Spring",
        items: [
          "Spring Boot",
          "MyBatis Data Access",
          "Spring RESTful Web Service",
          "Spring Security",
          "JSON Web Token",
          "Thymeleaf Engine",
        ],
      },
      { label: "Database", items: ["Data Modeling", "PostgreSQL", "Basic SQL"] },
      {
        label: "Additional",
        items: ["Linux", "Docker", "GitHub", "UI/UX", "AI Coding Tools (ChatGPT, Claude Code, Codex)"],
      },
    ],
  },
  {
    period: "May – Aug 2025",
    institution: "Sister of Code",
    program: "UX/UI and Web Development",
    status: "completed",
  },
  {
    period: "2024 – Present",
    institution: "Norton University",
    program: "Bachelor's Degree in Computer Science",
    status: "current",
  },
];

export const softSkills = ["Time Management", "Communication", "Teamwork"];

export const languages = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Intermediate" },
  { name: "Korean", level: "Beginner" },
];
