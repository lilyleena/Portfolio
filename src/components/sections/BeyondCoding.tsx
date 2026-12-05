import { BookOpen, Languages, Palette, Sparkles, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { beyondItems, languages, softSkills, type BeyondItem } from "@/data/beyond";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const icons: Record<BeyondItem["icon"], LucideIcon> = {
  palette: Palette,
  languages: Languages,
  sparkles: Sparkles,
  book: BookOpen,
};

/** How many of the three level dots are filled for each language level. */
const levelDots: Record<string, number> = { Native: 3, Intermediate: 2, Beginner: 1 };

function CardTitle({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <h3 className="flex items-center gap-2.5 text-sm font-medium">
      <span className="flex size-7 items-center justify-center rounded-full bg-accent/12 text-accent">
        <Icon className="size-3.5" strokeWidth={1.8} />
      </span>
      {children}
    </h3>
  );
}

export function BeyondCoding() {
  return (
    <section id="beyond" aria-label="Beyond coding" className="section">
      <div className="shell">
        <SectionHeader
          index="07"
          label="Beyond coding"
          title={
            <>
              The person <em className="text-accent">behind</em> the code.
            </>
          }
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {beyondItems.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title}>
                <Reveal delay={i * 0.06} className="tile group/tile h-full p-5">
                  <span className="flex size-9 items-center justify-center rounded-full bg-accent/12 text-accent transition-transform duration-500 ease-out group-hover/tile:scale-110 group-hover/tile:-rotate-6 motion-reduce:transition-none">
                    <Icon className="size-4" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 font-display text-lg leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card p-5 md:p-7">
              <CardTitle icon={Languages}>Languages</CardTitle>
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

            <div className="card p-5 md:p-7">
              <CardTitle icon={Users}>Soft skills</CardTitle>
              <ul className="mt-4 flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <li key={s} className="chip text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
