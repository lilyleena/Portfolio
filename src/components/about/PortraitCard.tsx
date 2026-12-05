import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { education } from "@/data/education";
import { site } from "@/data/site";

/** Stack logos that orbit the photo (files in /public/tech). `invert` flips black logos in dark mode. */
const orbitLogos = [
  { file: "java", label: "Java" },
  { file: "spring", label: "Spring Boot" },
  { file: "postgresql", label: "PostgreSQL" },
  { file: "docker", label: "Docker" },
  { file: "nextjs", label: "Next.js", invert: true },
];

/** Total KSHRD training hours, read from the "· 810 hours" part of each course in education.ts. */
const kshrdHours = education
  .filter((e) => e.institution.includes("KSHRD") && e.status === "completed")
  .reduce((sum, e) => sum + Number(/(\d[\d,]*)\s*hours/.exec(e.program)?.[1].replace(",", "") ?? 0), 0);

/**
 * Hero portrait: the photo sits inside a slowly rotating dashed orbit carrying
 * stack logos, with a glass stat card overlapping the corner.
 * The orbit pauses on hover; everything is still with reduced motion.
 *
 * The source photo is landscape; the 4:5 frame crops it around the person
 * (crop position: object-[..] on the Image below).
 */
export function PortraitCard() {
  return (
    <figure className="group relative mx-auto aspect-square w-full max-w-[420px]">
      {/* Soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[18%] -z-10 rounded-full bg-accent opacity-30 blur-3xl dark:opacity-20"
      />

      {/* Faint inner ring */}
      <div aria-hidden className="absolute inset-[14%] rounded-full border border-fg/10" />

      {/* Orbit ring with logos. The ring turns; each logo counter-turns so it stays upright. */}
      <div
        aria-hidden
        className="absolute inset-[4%] animate-[spin_48s_linear_infinite] rounded-full border border-dashed border-fg/25 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {orbitLogos.map((logo, i) => {
          const angle = (-90 + (360 / orbitLogos.length) * i) * (Math.PI / 180);
          return (
            <span
              key={logo.file}
              title={logo.label}
              className="absolute flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center md:size-12"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <span className="flex size-full animate-[spin_48s_linear_infinite_reverse] items-center justify-center rounded-full border border-line bg-bg shadow-[0_6px_20px_-8px_rgb(0_0_0/0.35)] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/tech/${logo.file}.svg`}
                  alt=""
                  className={`size-5 object-contain md:size-6 ${logo.invert ? "dark:invert" : ""}`}
                />
              </span>
            </span>
          );
        })}
      </div>

      {/* Photo */}
      <div className="absolute top-1/2 left-1/2 aspect-[4/5] w-[58%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.75rem] border border-line-strong bg-fg/[0.04] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.5)]">
        <Image
          src={site.portrait}
          alt={`Photo of ${site.name}`}
          fill
          priority
          className="object-cover object-[55%_50%] transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          sizes="(min-width: 1024px) 250px, 200px"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-white/10 ring-inset" />
      </div>

      {/* Glass stat card */}
      {kshrdHours > 0 && (
        <figcaption className="absolute bottom-[6%] left-0 rounded-2xl border border-line bg-bg/70 px-4 py-3 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.35)] backdrop-blur-md transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none md:left-[-2%]">
          <span className="block font-display text-2xl leading-none">
            {kshrdHours.toLocaleString("en-US")}
            <span className="ml-1 text-sm text-muted">hrs</span>
          </span>
          <span className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium">
            <BadgeCheck className="size-3.5 text-accent" strokeWidth={2} /> KSHRD graduate
          </span>
        </figcaption>
      )}
    </figure>
  );
}
