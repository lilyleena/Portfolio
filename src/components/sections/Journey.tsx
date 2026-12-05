import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { foundation, learningTracks } from "@/data/journey";
import { site } from "@/data/site";
import { MicroservicesMap } from "@/components/journey/MicroservicesMap";
import { RagPipeline } from "@/components/journey/RagPipeline";
import { Reveal } from "@/components/ui/Reveal";

/** Accent colour for each learning track card. */
const trackHues = ["#38bdf8", "#c2a4ff"];

export function Journey() {
  return (
    <div id="journey" className="mt-16 scroll-mt-24 md:mt-20">
      <Reveal>
        <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1]">
          What the Advanced Course <em className="text-accent">added</em>.
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          After the Basic Course, I completed the KSHRD Advanced Course — going deeper into backend architecture and
          AI applications through hands-on training.
        </p>
      </Reveal>

        <Reveal className="mt-8">
          <div className="card flex flex-col gap-3 p-5 text-sm sm:flex-row sm:items-center md:px-6">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-accent" />
              <span className="eyebrow">KSHRD · Advanced Course</span>
            </div>
            <span className="text-muted sm:ml-auto">Completed Dec 2026 — {site.advancedCourseFocus.join(" & ")}</span>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {learningTracks.map((track, i) => (
            <Reveal key={track.index} delay={i * 0.08}>
              <article
                style={{ "--hue": trackHues[i % trackHues.length] } as CSSProperties}
                className="relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-ink-line bg-ink p-6 text-ink-fg md:p-8"
              >
                {/* Coloured glow in the corner, one hue per track */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-(--hue) opacity-20 blur-3xl"
                />
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--hue),transparent)]" />
                <div>
                  <div className="relative flex items-center justify-between gap-4">
                    <p className="flex size-9 items-center justify-center rounded-lg bg-(--hue)/15 font-mono text-sm text-(--hue)">
                      {track.index}
                    </p>
                    <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-(--hue)/40 px-3 py-1 text-(--hue)">
                      <span className="size-1.5 rounded-full bg-(--hue)" /> Completed
                    </p>
                  </div>
                  <h4 className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1]">{track.title}</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{track.description}</p>
                </div>

                <div>
                  {track.visual === "rag" ? <RagPipeline /> : <MicroservicesMap />}
                </div>

                <div className="mt-auto">
                  <p className="eyebrow text-ink-muted">Topics</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {track.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[13px] text-ink-fg/90 transition-colors hover:border-(--hue) hover:text-(--hue)"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="card grid gap-6 p-6 md:grid-cols-[1fr_auto_1fr] md:items-center md:p-8">
            <div>
              <p className="eyebrow text-muted">Foundation · Basic Course</p>
              <p className="mt-2 text-[15px] leading-relaxed md:text-base">{foundation.join(" · ")}</p>
            </div>
            <ArrowRight className="size-5 shrink-0 rotate-90 text-accent md:rotate-0" aria-hidden />
            <div>
              <p className="eyebrow text-muted">Added · Advanced Course</p>
              <p className="mt-2 font-display text-xl">Microservices · Local LLM · RAG</p>
            </div>
          </div>
        </Reveal>
    </div>
  );
}
