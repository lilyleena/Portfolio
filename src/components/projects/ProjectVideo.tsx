"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A screen recording of a live site. Shows the poster at rest and plays while the project
 * card is hovered (or, on touch screens, while it is on screen). Never plays with reduced motion.
 */
export function ProjectVideo({
  name,
  src,
  poster,
}: {
  name: string;
  src: string;
  poster: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest("article");
    if (!video || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      video.play().catch(() => {});
    };
    const reset = () => {
      video.pause();
      video.currentTime = 0;
    };

    if (window.matchMedia("(hover: hover)").matches) {
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", reset);
      return () => {
        card.removeEventListener("pointerenter", play);
        card.removeEventListener("pointerleave", reset);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : video.pause()),
      {
        threshold: 0.6,
      },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative h-full w-full bg-surface">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${name}: recording of scrolling through the live site`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover object-top"
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute hidden [@media(hover:hover)]:block motion-reduce:hidden bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur-sm transition-opacity duration-300 ${
          playing ? "opacity-0" : "opacity-100"
        }`}
      >
        Hover to scroll the site
      </span>
    </div>
  );
}
