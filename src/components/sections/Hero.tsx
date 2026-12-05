"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site, socialLinks } from "@/data/site";
import { PortraitCard } from "@/components/about/PortraitCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { easeOut } from "@/components/ui/Reveal";

const headline = [
  { text: "Building ideas into" },
  { text: "real-world", italic: true },
  { text: "software." },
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
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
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

            <motion.p
              {...fadeUp(0.6)}
              className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:mt-8 md:text-xl"
            >
              I&apos;m <span className="text-fg">{site.name}</span>, a Full-Stack and Java Backend Developer in{" "}
              {site.location}. I build reliable APIs and web apps with Spring Boot and Next.js, and I&apos;m exploring
              microservices and AI with Local LLMs.
            </motion.p>

            <motion.div {...fadeUp(0.75)} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#projects">
                View Projects
                <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:rotate-[-45deg]" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="outline">
                Contact Me
              </ButtonLink>
            </motion.div>
          </div>

          {/* Right: portrait */}
          {hasPortrait && (
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.1, ease: easeOut, delay: 0.45 }}
              className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[440px]"
            >
              <PortraitCard />
            </motion.div>
          )}
        </div>

        <motion.div
          {...fadeUp(1)}
          className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-[13px] md:mt-16 text-muted md:flex-row md:items-center md:justify-between"
        >
          <p className="flex items-start gap-2.5">
            <span className="relative mt-1.5 flex size-2 shrink-0">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            <span>
              <span className="text-fg">Completed the KSHRD Advanced Course</span> — {site.advancedCourseFocus.join(" · ")}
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
              href="#about"
              className="ml-2 hidden items-center gap-2 transition-colors hover:text-fg md:inline-flex"
              aria-label="Scroll to About section"
            >
              Scroll <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
