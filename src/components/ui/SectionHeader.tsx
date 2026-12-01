import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "default" | "ink";
  /** Set when the visible title should not be the section's heading (e.g. it is a full sentence). */
  id?: string;
};

/** Shared section opener: small numbered label, then the title, then an optional intro. */
export function SectionHeader({ index, label, title, intro, tone = "default", id }: SectionHeaderProps) {
  const muted = tone === "ink" ? "text-ink-muted" : "text-muted";

  return (
    <header className="max-w-3xl">
      <p className={`eyebrow ${muted}`}>
        <span className="text-accent">{index}</span>
        <span className="mx-2">/</span>
        {label}
      </p>
      <Reveal>
        <h2 id={id} className="mt-4 font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] text-balance">
          {title}
        </h2>
        {intro && <p className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${muted}`}>{intro}</p>}
      </Reveal>
    </header>
  );
}
