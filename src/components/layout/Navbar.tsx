"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, site, socialLinks } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { easeOut } from "@/components/ui/Reveal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 text-fg md:px-6 md:pt-4">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-full border pr-2 pl-5 transition-[background-color,border-color,box-shadow] duration-500 md:h-16 md:pl-7 ${
          solid
            ? "border-fg/15 bg-gradient-to-br from-fg/[0.12] via-bg/60 to-accent/20 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.25),0_8px_30px_rgb(0_0_0/0.1)] backdrop-blur-xl backdrop-saturate-150"
            : "border-fg/10 bg-gradient-to-br from-fg/[0.07] via-bg/25 to-accent/10 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.25)] backdrop-blur-lg backdrop-saturate-150"
        }`}
      >
        <a href="#home" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl leading-none tracking-tight">{site.name}</span>
          <span className="size-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className="relative rounded-full px-3.5 py-2 text-[13px] tracking-tight opacity-75 transition-opacity hover:opacity-100 aria-[current]:opacity-100"
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                    transition={{ duration: 0.5, ease: easeOut }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={`mailto:${site.email}`}
            className="hidden h-10 items-center gap-1.5 rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition-colors hover:bg-accent hover:text-white lg:inline-flex"
          >
            Let&apos;s talk <ArrowUpRight className="size-3.5" />
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-current/25 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto fixed inset-0 -z-10 flex flex-col bg-bg pt-20 text-fg lg:hidden"
          >
            <ul className="shell flex flex-1 flex-col justify-center gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easeOut, delay: 0.05 + i * 0.05 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-3"
                  >
                    <span className="eyebrow w-6 text-muted">0{i + 1}</span>
                    <span className="font-display text-[1.92rem] leading-none tracking-tight">{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="shell flex flex-wrap items-center justify-between gap-4 pb-8 text-sm text-muted">
              <a href={`mailto:${site.email}`} className="text-fg underline-offset-4 hover:underline">
                {site.email}
              </a>
              <div className="flex gap-5">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
