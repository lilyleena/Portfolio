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
const DENSITY = 80;
const LINK_DISTANCE = 180;
const LINK_OPACITY = 0.2;
const GRAB_DISTANCE = 150;
const SPEED = 1;

/**
 * Fixed, decorative particle network behind the whole page: drifting dots joined by
 * faint lines, with lines reaching out to the pointer. Colours come from the
 * `--particle` / `--particle-link` tokens, so it follows the light/dark theme.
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
    let link = "#00bfff";
    let frame = 0;
    const pointer = { x: -9999, y: -9999 };

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      dot = styles.getPropertyValue("--particle").trim() || dot;
      link = styles.getPropertyValue("--particle-link").trim() || link;
    };

    const spawn = (): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * SPEED * 0.5;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 2.5 + Math.random() * 0.5,
        alpha: 0.3 + Math.random() * 0.3,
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
      const count = Math.max(24, Math.min(target, 140));
      if (particles.length > count) particles.length = count;
      while (particles.length < count) particles.push(spawn());
      draw();
    };

    const line = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = link;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) line(a.x, a.y, b.x, b.y, LINK_OPACITY * (1 - d / LINK_DISTANCE));
        }
        const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dp < GRAB_DISTANCE) line(a.x, a.y, pointer.x, pointer.y, LINK_OPACITY * (1 - dp / GRAB_DISTANCE) + 0.1);
      }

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

        p.alpha += p.alphaDir * 0.002;
        if (p.alpha > 0.6 || p.alpha < 0.3) p.alphaDir *= -1;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches || document.hidden) draw();
      else frame = requestAnimationFrame(step);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = pointer.y = -9999;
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
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", start);
    reduceMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", start);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
