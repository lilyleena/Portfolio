import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Coffee,
  Database,
  Globe,
  GraduationCap,
  Languages,
  Laptop,
  Leaf,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { education, languages, softSkills, type EducationEntry } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Icon + colour for each topic group of a course, matched by its label. */
const topicStyles: Record<string, { icon: LucideIcon; hue: string }> = {
  java: { icon: Coffee, hue: "#e5622b" },
  web: { icon: Globe, hue: "#0ea5e9" },
  spring: { icon: Leaf, hue: "#22a55b" },
  database: { icon: Database, hue: "#8b5cf6" },
  additional: { icon: Wrench, hue: "#d98a06" },
};
const fallbackTopic = { icon: Sparkles, hue: "#8b5cf6" };

/** How many of the three level dots are filled for each language level. */
const levelDots: Record<string, number> = { Native: 3, Intermediate: 2, Beginner: 1 };

/** "Basic Course · 810 hours" → program "Basic Course" + a separate "810 hours" badge. */
function splitProgram(program: string) {
  const [name, ...rest] = program.split(" · ");
  return { name, extra: rest.join(" · ") };
}

function TimelineEntry({ entry }: { entry: EducationEntry }) {
  const current = entry.status === "current";
  const Icon = /university/i.test(entry.institution) ? GraduationCap : Laptop;
  const { name, extra } = splitProgram(entry.program);

  return (
    <li className="relative pl-12 md:pl-16">
      {/* Marker on the rail */}
      <span
        aria-hidden
        className={`absolute top-5 left-0 flex size-9 items-center justify-center rounded-full border md:size-11 ${
          current ? "border-accent bg-accent text-white" : "border-line-strong bg-bg text-muted"
        }`}
      >
        {current && (
          <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-30 motion-reduce:hidden" />
        )}
        <Icon className="relative size-4 md:size-5" strokeWidth={1.7} />
      </span>

      <Reveal>
        <article
          className={`card relative overflow-hidden p-5 md:p-7 ${
            current ? "border-accent/40 [--card-hover-border:var(--accent)]" : ""
          }`}
        >
          {current && (
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-accent opacity-10 blur-3xl glow-drift"
            />
          )}

          <div className="relative flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div>
              <h3 className="font-display text-xl leading-tight md:text-2xl">{entry.institution}</h3>
              <p className="mt-1 text-muted">{name}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {extra && (
                <span className="chip inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <Clock className="size-3" /> {extra}
                </span>
              )}
              <span className="chip inline-flex items-center gap-1.5 font-mono text-[11px]">
                <CalendarDays className="size-3" /> {entry.period}
              </span>
              {current && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3 py-1 font-mono text-[11px] tracking-wider text-accent uppercase">
                  <span className="size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" /> Ongoing
                </span>
              )}
            </div>
          </div>

          {(entry.summary || entry.href) && (
            <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3">
              {entry.summary && <p className="text-[15px]">{entry.summary}</p>}
              {entry.href && (
                <a
                  href={entry.href}
                  className="group/link inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  See learning journey
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:rotate-45" />
                </a>
              )}
            </div>
          )}

          {entry.topics && (
            <ul className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {entry.topics.map((group, i) => {
                const style = topicStyles[group.label.toLowerCase()] ?? fallbackTopic;
                const TopicIcon = style.icon;
                return (
                  <li key={group.label} style={{ "--hue": style.hue } as CSSProperties}>
                    {/* Tiles rise in one after another once the card is on screen. */}
                    <Reveal delay={0.15 + i * 0.08} y={16} className="tile group/tile h-full p-4">
                    <p className="flex items-center gap-2.5 text-sm font-medium">
                      <span className="flex size-7 items-center justify-center rounded-full bg-(--hue)/15 text-(--hue) transition-transform duration-500 ease-out group-hover/tile:scale-110 group-hover/tile:-rotate-6 motion-reduce:transition-none">
                        <TopicIcon className="size-3.5" strokeWidth={1.8} />
                      </span>
                      {group.label}
                      <span className="ml-auto font-mono text-[11px] text-muted">{group.items.length}</span>
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="rounded-xl bg-fg/[0.06] px-2.5 py-1 text-[12.5px] leading-tight">
                          {item}
                        </li>
                      ))}
                    </ul>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          )}
        </article>
      </Reveal>
    </li>
  );
}

export function Education() {
  return (
    <section id="education" aria-label="Education and training" className="section">
      <div className="shell">
        <SectionHeader
          index="04"
          label="Education & training"
          title={
            <>
              Learning in <em className="text-accent">classrooms</em>, labs and late nights.
            </>
          }
        />

        <div className="relative mt-10 md:mt-12">
          {/* Timeline rail */}
          <div
            aria-hidden
            className="absolute top-5 bottom-5 left-[17px] w-px bg-[linear-gradient(to_bottom,var(--accent),var(--line-strong)_30%,var(--line)_100%)] md:left-[21px]"
          />
          <ol className="space-y-4">
            {education.map((entry) => (
              <TimelineEntry key={`${entry.institution}-${entry.program}`} entry={entry} />
            ))}
          </ol>
        </div>

        <Reveal className="mt-4 pl-12 md:pl-16">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card p-5 md:p-7">
              <h3 className="flex items-center gap-2.5 text-sm font-medium">
                <span className="flex size-7 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <Sparkles className="size-3.5" strokeWidth={1.8} />
                </span>
                Soft skills
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <li key={s} className="chip text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-5 md:p-7">
              <h3 className="flex items-center gap-2.5 text-sm font-medium">
                <span className="flex size-7 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <Languages className="size-3.5" strokeWidth={1.8} />
                </span>
                Languages
              </h3>
              <ul className="mt-3 divide-y divide-line">
                {languages.map((l) => {
                  const filled = levelDots[l.level] ?? 0;
                  return (
                    <li key={l.name} className="flex items-center justify-between gap-4 py-2.5">
                      <span className="text-base font-medium">{l.name}</span>
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[12px] text-muted">{l.level}</span>
                        <span className="flex gap-1" aria-hidden>
                          {[0, 1, 2].map((i) => (
                            <span key={i} className={`h-1.5 w-5 rounded-full ${i < filled ? "bg-accent" : "bg-fg/12"}`} />
                          ))}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
