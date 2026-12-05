/**
 * 07 — Beyond Coding: interests, learning and the personal side.
 * Edit freely — add hobbies, things you enjoy, or what you're reading.
 * `icon` picks a lucide icon in BeyondCoding.tsx.
 */
export type BeyondItem = {
  icon: "palette" | "languages" | "sparkles" | "book";
  title: string;
  text: string;
};

export const beyondItems: BeyondItem[] = [
  {
    icon: "palette",
    title: "Design that feels good",
    text: "I care about how software looks and feels, from my UX/UI start at Sisters of Code to cozy pixel touches like CozyTask's companion.",
  },
  {
    icon: "languages",
    title: "Learning Korean",
    text: "Picking up a new language, one word at a time, alongside Khmer and English.",
  },
  {
    icon: "sparkles",
    title: "Exploring AI tools",
    text: "Experimenting with local models and AI coding assistants to see how they change the way we build.",
  },
  {
    icon: "book",
    title: "Always learning",
    text: "Courses, docs and side projects. I learn best by turning a new idea into something that runs.",
  },
];

export const softSkills = ["Time Management", "Communication", "Teamwork"];

export const languages = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Intermediate" },
  { name: "Korean", level: "Beginner" },
];
