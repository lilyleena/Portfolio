/**
 * Projects shown in the "Selected work" section.
 *
 * To add a project, append an object to `projects`.
 * - `image`: path to a screenshot in /public (e.g. "/projects/webblock.png").
 *   When empty, a designed illustration (`preview`) is shown instead.
 * - `github` / `demo`: leave empty to hide the link.
 * - `layout`: kept for reference; every project currently uses the same card.
 */
export type ProjectPreviewKind = "webblock" | "kasephal" | "generic";

/** One screen in a project walkthrough. */
export type FlowStep = { image: string; label: string; caption: string };

/** One area of a team project that I personally worked on. */
export type Contribution = { area: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  alias?: string;
  category: string;
  description: string;
  /** What I personally did on a team project. Omit for solo projects. */
  contribution?: Contribution[];
  highlights: string[];
  tech: string[];
  layout: "feature" | "split";
  note?: string;
  preview: ProjectPreviewKind;
  image?: string;
  /** Optional second screenshot, cross-faded in while the card is hovered. */
  imageHover?: string;
  /** For a tall full-page screenshot: show the top, and scroll down the page while the card is hovered. */
  scrollOnHover?: boolean;
  /** Ordered real screens that play as an animated "how it works" walkthrough instead of a single image. */
  flow?: FlowStep[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "webblock",
    name: "WebBlock",
    category: "AI-Powered No-Code Platform",
    description:
      "WebBlock is a no-code, AI-powered web application builder that helps small businesses create, customize, deploy, and manage professional web applications with built-in hosting, backend, database, and infrastructure management.",
    highlights: [
      "AI-assisted website generation",
      "Visual website customization",
      "Generated website management",
      "Backend and database architecture",
      "Deployment and hosting management",
    ],
    contribution: [
      { area: "UX/UI", detail: "Designed the user flows and interface of the platform." },
      {
        area: "Frontend",
        detail: "Built the Visual Web Editor, integrating Puck with shadcn/ui components.",
      },
      { area: "Android", detail: "Worked on the Android app." },
      { area: "Backend", detail: "Built the notification service." },
      { area: "Docs", detail: "Wrote the project documentation." },
    ],
    tech: ["Next.js", "TypeScript", "Puck", "shadcn/ui", "Java", "Spring Boot", "PostgreSQL", "Docker", "AI Integration"],
    layout: "feature",
    preview: "webblock",
    image: "/projects/webblock-3-editor.webp",
    flow: [
      {
        image: "/projects/webblock-1-templates.webp",
        label: "Pick a template",
        caption: "Start from a ready-made website that already looks like the business.",
      },
      {
        image: "/projects/webblock-2-business.webp",
        label: "Describe the business",
        caption: "Name, type and description are used to fill the site with real content.",
      },
      {
        image: "/projects/webblock-3-editor.webp",
        label: "Customize visually",
        caption: "Reorder blocks and change layout, colours, fonts and buttons — no code.",
      },
      {
        image: "/projects/webblock-4-ai.webp",
        label: "Ask the AI",
        caption: "Describe a change in plain words and WebBlock AI edits the page.",
      },
      {
        image: "/projects/webblock-5-deploying.webp",
        label: "Deploy",
        caption: "One click builds the site and sets up hosting, storage and the domain.",
      },
      {
        image: "/projects/webblock-6-live.webp",
        label: "Website is live",
        caption: "Customers can visit the site on its own WebBlock address.",
      },
    ],
    github: "",
    demo: "",
  },
  {
    slug: "kasephal",
    name: "Kasephal",
    alias: "Agri-Link",
    category: "Digital Agriculture Marketplace",
    description:
      "Kasephal is a digital agriculture marketplace designed to connect farmers with buyers, providing a platform for agricultural product discovery, digital contracts, and market-price transparency.",
    highlights: [
      "Farmer and buyer connections",
      "Digital contract system",
      "Market-price transparency",
      "Product management",
      "Role-based application functionality",
    ],
    contribution: [
      { area: "UX/UI", detail: "Designed the user flows and interface for farmers and buyers." },
      { area: "Frontend", detail: "Implemented the frontend and integrated it with the backend API." },
      { area: "Docs", detail: "Wrote the project documentation." },
    ],
    tech: ["Next.js", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    layout: "split",
    preview: "kasephal",
    image: "/projects/kasephal-landing.webp",
    scrollOnHover: true,
    github: "",
    demo: "",
  },
  {
    slug: "cozytask",
    name: "CozyTask",
    category: "Gamified Daily Planner",
    description:
      "CozyTask is a cozy, gamified daily planner with a pixel companion. Finishing tasks and focus sessions earns XP that helps your buddy level up, unlock outfits, and collect treats, so planning the day feels rewarding.",
    highlights: [
      "Task management with categories, priorities, and deadlines",
      "Month and week calendar with Google Calendar connection",
      "Pomodoro focus timer with configurable sessions",
      "Pixel companion with XP, levels, wardrobe, and treats",
      "Productivity stats, streaks, and completion history",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    layout: "feature",
    preview: "generic",
    image: "/projects/cozytask-1-home.webp",
    flow: [
      {
        image: "/projects/cozytask-1-home.webp",
        label: "Plan the day",
        caption: "The home dashboard shows today's tasks, daily progress, and your companion.",
      },
      {
        image: "/projects/cozytask-2-tasks.webp",
        label: "Organize tasks",
        caption: "Search, filter, and sort tasks by category, priority, and deadline.",
      },
      {
        image: "/projects/cozytask-3-calendar.webp",
        label: "See the calendar",
        caption: "Month and week views, with an option to connect Google Calendar.",
      },
      {
        image: "/projects/cozytask-4-focus.webp",
        label: "Focus in sprints",
        caption: "A Pomodoro timer where every focus minute earns your buddy XP.",
      },
      {
        image: "/projects/cozytask-5-companion.webp",
        label: "Grow your buddy",
        caption: "Level up the pixel companion, unlock its wardrobe, and earn treats.",
      },
      {
        image: "/projects/cozytask-6-stats.webp",
        label: "Track progress",
        caption: "Streaks, weekly charts, and a completion history heatmap.",
      },
    ],
    github: "",
    demo: "https://cozy-task.vercel.app/",
  },
];
