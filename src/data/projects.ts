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
  /** Screen recording of the live site (mp4), played on hover. `image` is used as its poster. */
  video?: string;
  /** Ordered real screens that play as an animated "how it works" walkthrough instead of a single image. */
  flow?: FlowStep[];
  /** Screens in `flow` are portrait mobile screenshots: show them in a phone frame. */
  device?: "desktop" | "phone";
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
  {
    slug: "quizly",
    name: "Quizly",
    category: "Classroom Quiz App",
    description:
      "Quizly is a quiz app for the classroom. Teachers create quizzes with points and explanations, students take the quizzes assigned to their class, and the results show each score and how every question went.",
    highlights: [
      "Quiz builder with points and explanations",
      "Classrooms with assigned quizzes",
      "Multiple-choice and true/false questions",
      "Instant grading with a running score",
      "Score and per-question analytics",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Java", "Spring Boot", "PostgreSQL", "Keycloak", "Docker"],
    layout: "feature",
    preview: "generic",
    image: "/projects/quizly-1-dashboard.webp",
    flow: [
      {
        image: "/projects/quizly-1-dashboard.webp",
        label: "Teacher dashboard",
        caption: "Quizzes, classrooms, open assignments and the latest submissions at a glance.",
      },
      {
        image: "/projects/quizly-2-quizzes.webp",
        label: "Manage quizzes",
        caption: "Drafts and published quizzes in one list, by subject and question count.",
      },
      {
        image: "/projects/quizly-3-questions.webp",
        label: "Write questions",
        caption: "Single-choice and true/false questions with points, answers and explanations.",
      },
      {
        image: "/projects/quizly-4-classroom.webp",
        label: "Run a classroom",
        caption: "Share a join code, then assign quizzes with opening times and deadlines.",
      },
      {
        image: "/projects/quizly-5-results.webp",
        label: "See results",
        caption: "Completion, average score and each student's best attempt.",
      },
      {
        image: "/projects/quizly-6-analysis.webp",
        label: "Analyze questions",
        caption: "How the class answered each question, to see what needs reteaching.",
      },
    ],
    github: "",
    demo: "https://quizly-pied.vercel.app/",
  },
  {
    slug: "flushii",
    name: "Flushii",
    category: "Telegram Mini App",
    description:
      "Flushii is a privacy-first social photobooth that runs inside Telegram. Snap or upload photos, style them into photo strips with filters, pixel stickers, text and frames, or invite friends to fill the slots in real time, then download or share the result.",
    highlights: [
      "Photo strip templates and custom grid layouts",
      "Editor with filters, pixel stickers, text and frames",
      "Live group booths with invite links and QR codes",
      "Photos sent peer to peer over WebRTC, never stored on a server",
      "Telegram login, haptics and sharing, with export sized for stories",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Telegram Mini Apps", "WebSocket", "WebRTC", "Canvas API", "Zustand", "Playwright"],
    layout: "feature",
    preview: "generic",
    image: "/projects/flushii-1-home.webp",
    device: "phone",
    flow: [
      {
        image: "/projects/flushii-1-home.webp",
        label: "Open in Telegram",
        caption: "Start a photo strip on your own or invite friends to a group booth.",
      },
      {
        image: "/projects/flushii-2-photos.webp",
        label: "Add photos",
        caption: "Take shots with the camera booth or upload them to fill each slot.",
      },
      {
        image: "/projects/flushii-3-editor.webp",
        label: "Decorate the strip",
        caption: "Add filters, pixel stickers, text and frames, then drag them into place.",
      },
      {
        image: "/projects/flushii-4-export.webp",
        label: "Export",
        caption: "Download as a photo strip, story or square, in PNG or JPEG.",
      },
      {
        image: "/projects/flushii-5-booth.webp",
        label: "Group booth",
        caption: "Friends each fill a slot live. Their photos go straight to the host's device.",
      },
      {
        image: "/projects/flushii-6-invite.webp",
        label: "Invite friends",
        caption: "Share a link in Telegram or let friends nearby scan the QR code.",
      },
    ],
    github: "https://github.com/lilyleena/flushii",
    demo: "https://t.me/flushiibot/flushii",
  },
  {
    slug: "koh-kong",
    name: "Koh Kong",
    category: "Destination Landing Page",
    note: "A visual portfolio piece, not a booking or travel service.",
    description:
      "An editorial landing page for Koh Kong, on Cambodia's southern coast. It tells the story of the coast, the ocean, five places on the map and the wild interior through large type, scroll-driven photo sequences and hand-drawn details.",
    highlights: [
      "Full-screen drone video hero",
      "Horizontal scroll photo sequence for the ocean",
      "Illustrated map that pins each destination as you scroll",
      "Full-bleed nature sections with hand-drawn annotations",
      "Responsive editorial layout with credited photography",
    ],
    tech: ["Next.js"],
    layout: "split",
    preview: "generic",
    image: "/projects/kohkong-poster.webp",
    video: "/projects/kohkong-scroll.mp4",
    github: "",
    demo: "https://kohkong-landing.vercel.app/",
  },
  {
    slug: "acne-studios",
    name: "Acne Studios Clone",
    category: "E-commerce Website",
    note: "My first project: a study clone of the Acne Studios store, not affiliated with the brand.",
    description:
      "A multi-page fashion store built with plain HTML, CSS and JavaScript while learning web development. It recreates the Acne Studios shopping experience, from browsing collections to a working cart.",
    highlights: [
      "Men, women, accessories and shoes collections",
      "Product detail popup with Add to Cart",
      "Cart saved in localStorage, with quantities and totals",
      "Responsive layout for mobile, tablet and desktop",
      "About, contact, FAQ and login pages",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    layout: "split",
    preview: "generic",
    image: "/projects/acne-studios-1-home.webp",
    flow: [
      {
        image: "/projects/acne-studios-1-home.webp",
        label: "Home page",
        caption: "A full-width campaign banner with links to every collection.",
      },
      {
        image: "/projects/acne-studios-2-collection.webp",
        label: "Browse a collection",
        caption: "Product cards with image, name and price for each category.",
      },
      {
        image: "/projects/acne-studios-3-product.webp",
        label: "View a product",
        caption: "A detail popup opens over the page with an Add to Cart button.",
      },
      {
        image: "/projects/acne-studios-4-cart.webp",
        label: "Shopping cart",
        caption: "Change quantities and see the summary with shipping and total.",
      },
    ],
    github: "https://github.com/lilyleena/Acne-Studios",
    demo: "https://acne-studios-tau.vercel.app/",
  },
];
