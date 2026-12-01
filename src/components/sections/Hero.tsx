"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site, socialLinks } from "@/data/site";
import { PortraitCard } from "@/components/about/PortraitCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { easeOut } from "@/components/ui/Reveal";

const headline = [
  { text: "Building ideas into" },
  { text: "meaningful", italic: true },
  { text: "digital experiences." },
];

const highlights = ["Computer Science student", "Backend engineering", "Continuous learner", "Practical projects"];

const facts = [
  { label: "Based in", value: site.location },
  { label: "Studying", value: "Computer Science, Norton University" },
  { label: "Training", value: "HRD Center — Advanced Course" },
  { label: "Focus", value: "Java backend, Spring Boot, Microservices" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: easeOut, delay },
});

export function Hero() {
  const hasPortrait = site.portrait.length > 0;

  return (
    <section
      id="home"
      aria-label="Introduction and about me"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Old in-page links to #about land here. */}
      <span id="about" aria-hidden className="absolute top-0" />

      {/* Two slow, soft glows drifting behind the content. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 80, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 size-96 rounded-full bg-[#aed9e0] opacity-[0.22] blur-3xl dark:bg-[#b8f2e6] dark:opacity-[0.12]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, -60, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-1/4 bottom-1/4 size-80 rounded-full bg-[#aed9e0] opacity-[0.22] blur-3xl dark:bg-[#b8f2e6] dark:opacity-[0.12]"
        />
      </div>

      <div className="shell flex flex-1 flex-col pt-28 pb-6 md:pt-32 md:pb-8">
        <div className="eyebrow flex items-start justify-between gap-6 text-muted">
          <motion.p {...fadeUp(0.1)}>Hello, I&apos;m {site.name}</motion.p>
          <motion.p {...fadeUp(0.2)} className="hidden text-right md:block">
            Full-Stack Developer
            <br />
            Java Backend Developer
          </motion.p>
        </div>

        <div
          className={`my-auto grid gap-12 pt-12 md:pt-14 lg:items-center lg:gap-14 ${
            hasPortrait ? "lg:grid-cols-12" : ""
          }`}
        >
          {/* Left: headline, bio and calls to action */}
          <div className={hasPortrait ? "lg:col-span-7" : ""}>
            <h1 className="font-display text-[clamp(2.4rem,6.2vw,5.25rem)] leading-[1]">
              {headline.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.16em]">
                  <motion.span
                    className={`block ${line.italic ? "italic text-accent" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, ease: easeOut, delay: 0.2 + i * 0.12 }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div {...fadeUp(0.6)} className="mt-6 max-w-xl space-y-4 md:mt-8">
              <p className="text-[17px] leading-relaxed text-fg md:text-xl">
                Computer Science student passionate about Java backend development, modern web technologies, and
                AI-powered applications.
              </p>
              <p className="text-[15px] leading-relaxed text-muted md:text-base">
                I&apos;m studying at Norton University and training at HRD Center, where I enjoy understanding{" "}
                <span className="text-fg">how applications work behind the scenes</span>. Right now I&apos;m going
                deeper into <span className="text-fg">Spring Boot Microservices</span> and{" "}
                <span className="text-fg">Local LLM (RAG)</span>, turning concepts into software that actually runs.
              </p>
            </motion.div>

            <motion.ul {...fadeUp(0.7)} className="mt-6 flex flex-wrap gap-2 text-sm">
              {highlights.map((h) => (
                <li key={h} className="chip">
                  {h}
                </li>
              ))}
            </motion.ul>

            <motion.div {...fadeUp(0.8)} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#projects">
                View my projects
                <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:rotate-[-45deg]" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="outline">
                Get in touch
              </ButtonLink>
            </motion.div>
          </div>

          {/* Right: photocard */}
          {hasPortrait && (
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.1, ease: easeOut, delay: 0.45 }}
              className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[400px]"
            >
              <PortraitCard />
            </motion.div>
          )}
        </div>

        {/* Quick facts */}
        <motion.dl
          {...fadeUp(0.9)}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 md:mt-16 lg:grid-cols-4"
        >
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="eyebrow text-muted">{f.label}</dt>
              <dd className="mt-1.5 text-[14px] leading-snug md:text-[15px]">{f.value}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          {...fadeUp(1)}
          className="mt-6 flex flex-col gap-4 text-[13px] text-muted md:flex-row md:items-center md:justify-between"
        >
          <p className="flex items-start gap-2.5">
            <span className="relative mt-1.5 flex size-2 shrink-0">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            <span>
              <span className="text-fg">Currently learning</span> — {site.currentlyLearning.join(" · ")}
            </span>
          </p>

          <div className="flex items-center gap-5">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-fg"
              >
                {s.label}
                <ArrowUpRight className="size-3" />
              </a>
            ))}
            <a
              href="#projects"
              className="ml-2 hidden items-center gap-2 transition-colors hover:text-fg md:inline-flex"
              aria-label="Scroll to Projects section"
            >
              Scroll <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
