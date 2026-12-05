import type { ReactNode } from "react";
import { Compass, Heart, Target } from "lucide-react";
import { aboutFacts, aboutStory, goals, interests } from "@/data/about";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

function CardTitle({ icon: Icon, children }: { icon: typeof Target; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-2.5 text-sm font-medium">
      <span className="flex size-7 items-center justify-center rounded-full bg-accent/12 text-accent">
        <Icon className="size-3.5" strokeWidth={1.8} />
      </span>
      {children}
    </h3>
  );
}

export function About() {
  return (
    <section id="about" aria-label="About me" className="section">
      <div className="shell">
        <SectionHeader
          index="02"
          label="About me"
          title={
            <>
              Curious about what happens <em className="text-accent">behind the scenes</em>.
            </>
          }
        />

        <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-[16px] leading-relaxed md:text-lg">
              {aboutStory.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="card p-5 md:p-7">
              <CardTitle icon={Compass}>Background</CardTitle>
              <dl className="mt-3 divide-y divide-line">
                {aboutFacts.map((f) => (
                  <div key={f.label} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="eyebrow shrink-0 text-muted">{f.label}</dt>
                    <dd className="text-[15px] sm:text-right">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card h-full p-5 md:p-7">
              <CardTitle icon={Target}>Goals</CardTitle>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {goals.map((g) => (
                  <li key={g} className="flex items-start gap-3">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card h-full p-5 md:p-7">
              <CardTitle icon={Heart}>Interests</CardTitle>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <li key={i} className="chip text-sm">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
