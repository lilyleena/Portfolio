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
export function ProjectFlow({
  name,
  steps,
  priority = false,
  device = "desktop",
}: {
  name: string;
  steps: FlowStep[];
  priority?: boolean;
  /** "phone": portrait mobile screens, shown in a phone frame with the neighbouring screens beside it. */
  device?: "desktop" | "phone";
}) {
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
        {device === "phone" ? (
          <PhoneCarousel name={name} steps={steps} active={active} priority={priority} />
        ) : (
          steps.map((step, i) => (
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
          ))
        )}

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

/** Mobile screens in phone frames: the active one centred, the previous and next ones dimmed beside it. */
function PhoneCarousel({
  name,
  steps,
  active,
  priority,
}: {
  name: string;
  steps: FlowStep[];
  active: number;
  priority: boolean;
}) {
  const n = steps.length;
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(70% 90% at 50% 45%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)",
      }}
    >
      {steps.map((step, i) => {
        // Shortest signed distance from the active step, wrapping around the ends.
        let d = (i - active + n) % n;
        if (d > n / 2) d -= n;
        const visible = Math.abs(d) <= 1;
        return (
          <div
            key={step.image}
            aria-hidden={d !== 0}
            className="absolute top-[7%] bottom-[13%] left-1/2 aspect-[390/844] overflow-hidden rounded-[7%/3.3%] border-[3px] border-fg/80 bg-bg shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] transition-[transform,opacity] duration-700 ease-out"
            style={{
              transform: `translateX(calc(-50% + ${d * 118}%)) scale(${d === 0 ? 1 : 0.84})`,
              opacity: d === 0 ? 1 : visible ? 0.4 : 0,
              zIndex: d === 0 ? 2 : 1,
            }}
          >
            <Image
              src={step.image}
              alt={d === 0 ? `${name}: ${step.label}` : ""}
              fill
              sizes="(min-width: 1024px) 220px, 40vw"
              priority={priority && i === 0}
              unoptimized
              className="object-cover object-top"
            />
          </div>
        );
      })}
    </div>
  );
}
