/**
 * 06 — Achievements: certifications, milestones and recognition.
 *
 * To add a certificate, append an object to `certificates`:
 * - `image`: optional picture of the certificate in /public (e.g. "/certificates/hrd-basic.webp").
 * - `credential`: optional link to verify it online. Empty strings hide the link.
 * While the list is empty, a "coming soon" card is shown instead.
 */
export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  credential?: string;
};

export type Milestone = {
  date: string;
  title: string;
  detail: string;
};

export const certificates: Certificate[] = [
  {
    title: "14th Generation Advanced Course — AI Engineering & Advanced Spring / Android",
    issuer: "Korea Software HRD Center",
    date: "Dec 2026",
    image: "/certificates/hrd-advanced-course.webp",
    credential: "/certificates/hrd-advanced-course.webp",
  },
  {
    title: "Software Experts Training Program — 14th Basic Course",
    issuer: "Korea Software HRD Center",
    date: "Jul 2026",
    image: "/certificates/hrd-basic-course.webp",
    // No online verification exists, so link to the full-size scan instead.
    credential: "/certificates/hrd-basic-course.webp",
  },
  {
    title: "Website Development and UX/UI Design — 14-week Employment Skills Program",
    issuer: "Sisters of Code",
    date: "Sep 2025",
    image: "/certificates/sisters-of-code.webp",
    credential: "/certificates/sisters-of-code.webp",
  },
  {
    title: "Writing Competition — Runner-up",
    issuer: "Norton University · College of Arts, Humanities and Languages",
    date: "Nov 2024",
    image: "/certificates/norton-writing-competition.webp",
    credential: "/certificates/norton-writing-competition.webp",
  },
];

export const milestones: Milestone[] = [
  {
    date: "Dec 2026",
    title: "Completed HRD Center Advanced Course",
    detail: "630 hours: AI engineering with local LLMs, plus Spring Cloud and native Android.",
  },
  {
    date: "Jul 2026",
    title: "Completed HRD Center Basic Course",
    detail: "810 hours of Java, Spring Boot, web and database training.",
  },
  {
    date: "Aug 2025",
    title: "Completed Sisters of Code program",
    detail: "UX/UI design and web development fundamentals.",
  },
  {
    date: "Sep 2024",
    title: "Runner-up, Norton University Writing Competition",
    detail: "English writing competition held by the College of Arts, Humanities and Languages.",
  },
];
