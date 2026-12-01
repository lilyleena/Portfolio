"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { FlowStep } from "@/data/projects";

const STEP_MS = 3200;

/**
 * Walkthrough of how a product works: real screens cross-fade in order while a step bar
 * shows progress. Hovering pauses it; clicking a step jumps to it.
 */
export function ProjectFlow({ name, steps, priority = false }: { name: string; steps: FlowStep[]; priority?: boolean }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const playing = !hovered && !stopped && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, active, steps.length]);

  const current = steps[active];

  return (
    <figure
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`How ${name} works, step by step`}
    >
      <div className="relative aspect-[1728/1117] w-full overflow-hidden rounded-xl border border-line bg-surface">
        {steps.map((step, i) => (
          <Image
            key={step.image}
            src={step.image}
            alt={i === active ? `${name}: ${step.label}` : ""}
            aria-hidden={i !== active}
            fill
            priority={priority && i === 0}
            // Served as-is: the files are already sized for sharp text on high-density screens.
            unoptimized
            className={`object-cover object-top transition-[opacity,transform] duration-700 ease-out ${
              i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
            }`}
          />
        ))}

        {/* Step badge + play/pause over the screen */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-black/75 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-sm">
            <span className="text-accent">
              {String(active + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
            </span>{" "}
            {current.label}
          </span>
          {!reduced && (
            <button
              type="button"
              onClick={() => setStopped((s) => !s)}
              aria-label={stopped ? "Play walkthrough" : "Pause walkthrough"}
              className="flex size-8 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-sm transition-colors hover:bg-black"
            >
              {stopped ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Step bar */}
      <ol className="mt-3 flex gap-1.5">
        {steps.map((step, i) => (
          <li key={step.image} className="flex-1">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Step ${i + 1}: ${step.label}`}
              aria-current={i === active ? "step" : undefined}
              className="group/step block w-full py-1.5"
            >
              <span className="relative block h-1 overflow-hidden rounded-full bg-fg/12 transition-colors group-hover/step:bg-fg/25">
                {i < active && <span className="absolute inset-0 bg-accent" />}
                {i === active && (
                  <span
                    key={`${active}-${playing}`}
                    className={`absolute inset-0 origin-left bg-accent ${playing ? "flow-progress" : ""}`}
                    style={{ animationDuration: `${STEP_MS}ms` }}
                  />
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <figcaption className="mt-1.5 min-h-[2.8em] text-sm leading-snug text-muted" aria-live="off">
        <span className="font-medium text-fg">{current.label}.</span> {current.caption}
      </figcaption>
    </figure>
  );
}
