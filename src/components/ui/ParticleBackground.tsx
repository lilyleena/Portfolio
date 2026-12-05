"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  alphaDir: number;
};

/** Particles per 1920×1080 of viewport. */
const DENSITY = 40;
const SPEED = 0.25;
const MIN_ALPHA = 0.18;
const MAX_ALPHA = 0.5;

/**
 * Fixed, decorative background for the whole page: a sparse field of small dots
 * that drift slowly and gently fade in and out. No lines, no pointer effects.
 * The colour comes from the `--particle` token, so it follows the light/dark theme.
 */
export function ParticleBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    let dot = "#ffffff";
    let frame = 0;

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      dot = styles.getPropertyValue("--particle").trim() || dot;
    };

    const spawn = (): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const speed = SPEED * (0.3 + Math.random() * 0.7);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 0.8 + Math.random() * 1.2,
        alpha: MIN_ALPHA + Math.random() * (MAX_ALPHA - MIN_ALPHA),
        alphaDir: Math.random() < 0.5 ? -1 : 1,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round((DENSITY * width * height) / (1920 * 1080));
      const count = Math.max(14, Math.min(target, 60));
      if (particles.length > count) particles.length = count;
      while (particles.length < count) particles.push(spawn());
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = dot;
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        // Leave one edge, re-enter from the opposite one.
        if (p.x < -p.r) p.x = width + p.r;
        else if (p.x > width + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = height + p.r;
        else if (p.y > height + p.r) p.y = -p.r;

        p.alpha += p.alphaDir * 0.0015;
        if (p.alpha > MAX_ALPHA || p.alpha < MIN_ALPHA) p.alphaDir *= -1;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches || document.hidden) draw();
      else frame = requestAnimationFrame(step);
    };

    const themeObserver = new MutationObserver(() => {
      readColors();
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    readColors();
    resize();
    start();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    reduceMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
