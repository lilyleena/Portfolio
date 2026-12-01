import Image from "next/image";
import type { CSSProperties } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/data/site";

/** Four-point Y2K sparkle. */
function Sparkle({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`twinkle absolute ${className}`}
      style={{ animationDelay: `${delay}s` } as CSSProperties}
    >
      <path
        fill="currentColor"
        d="M12 0C12.8 7.5 16.5 11.2 24 12 16.5 12.8 12.8 16.5 12 24 11.2 16.5 7.5 12.8 0 12 7.5 11.2 11.2 7.5 12 0Z"
      />
    </svg>
  );
}

/**
 * Portrait as a Y2K-style photocard: pastel frame around the photo, a rotating
 * text stamp, sparkles and tilted sticker labels.
 * Colours are fixed on purpose — the card looks the same in light and dark themes.
 *
 * The card keeps a fixed 4:5 shape (it does not stretch with the column). The photo
 * is landscape, so a taller card would have to zoom in further to fill the frame.
 */
export function PortraitCard() {
  const role = site.title.split(" | ").at(-1) ?? site.title;
  const firstName = site.name.split(" ").at(-1) ?? site.name;
  const stampText = `${role} ✦ ${site.location} ✦ `.toUpperCase();

  return (
    <figure className="photocard group relative mx-auto aspect-[4/5] w-full max-w-[380px] rounded-[1.75rem] border border-white/70 p-2.5">
      {/* Inside the pastel frame: a soft blurred copy of the photo fills the box,
          and the photo itself sits on top as a smaller print, so it is not zoomed in. */}
      <div className="relative size-full overflow-hidden rounded-[1.25rem] border-2 border-white">
        <Image
          src={site.portrait}
          alt=""
          aria-hidden
          fill
          className="scale-125 object-cover object-[57%_50%] blur-xl"
          sizes="120px"
        />
        {/* Pastel wash over the blurred backdrop */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(170deg,rgb(170_205_255/0.6),rgb(214_200_255/0.45)_55%,rgb(255_190_228/0.6))]"
        />

        {/* The photo as a print — shows about three quarters of the full frame */}
        <div className="absolute inset-x-[5%] top-[46%] aspect-[5/4] -translate-y-1/2 rotate-2 overflow-hidden rounded-xl border-[5px] border-white shadow-[0_14px_30px_-10px_rgb(27_63_196/0.6)] transition-[rotate,scale] duration-500 ease-out group-hover:scale-[1.03] group-hover:rotate-0 motion-reduce:transition-none">
          <Image
            src={site.portrait}
            alt={`Photo of ${site.name}`}
            fill
            // The photo is landscape; this keeps the person centred in the crop.
            className="object-cover object-[65%_50%]"
            sizes="(min-width: 1024px) 660px, (min-width: 768px) 520px, 660px"
          />
        </div>

        {/* Holographic sheen drifting across the box */}
        <div aria-hidden className="holo pointer-events-none absolute inset-0" />
      </div>

      {/* Round stamp with rotating text */}
      <div
        aria-hidden
        className="absolute -top-3 -right-3 flex size-[5.5rem] items-center justify-center rounded-full border-2 border-[#1b3fc4] bg-white shadow-[3px_3px_0_#1b3fc4]"
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 animate-[spin_18s_linear_infinite] motion-reduce:animate-none"
        >
          <defs>
            <path id="portrait-stamp" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
          </defs>
          <text fill="#1b3fc4" fontSize="9" fontWeight="700" className="font-mono">
            <textPath href="#portrait-stamp" textLength="228" lengthAdjust="spacing">
              {stampText}
            </textPath>
          </text>
        </svg>
        <Sparkle className="static size-7 text-[#2456f5]" />
      </div>

      {/* Sparkles */}
      <Sparkle className="top-[24%] left-[9%] size-6 text-white drop-shadow-[0_2px_6px_rgb(36_86_245/0.6)]" delay={0.8} />
      <Sparkle className="top-[40%] right-[9%] size-4 text-[#ff8fcf]" delay={1.5} />
      <Sparkle className="bottom-[27%] left-[12%] size-4 text-[#d9ff4f]" delay={2.2} />

      {/* Hello sticker */}
      <p className="float-y absolute top-5 left-5 -rotate-6 rounded-full border-2 border-[#2456f5] bg-white px-3 py-1 text-[13px] font-bold text-[#2456f5] shadow-[3px_3px_0_#2456f5]">
        hi, i&apos;m {firstName} ♡
      </p>

      {/* Name label, taped on at a slight tilt */}
      <figcaption className="absolute inset-x-5 bottom-5 -rotate-2 rounded-2xl border-2 border-[#1b3fc4] bg-white px-4 py-2.5 text-[#1b3fc4] shadow-[4px_4px_0_#1b3fc4] transition-[rotate] duration-500 ease-out group-hover:rotate-0 motion-reduce:transition-none">
        <span className="flex items-center justify-between gap-3">
          <span className="font-display text-xl leading-tight font-extrabold tracking-tight">{site.name}</span>
          <span className="rounded-full bg-[#d9ff4f] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase">
            dev
          </span>
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-[#1b3fc4]/80">
          <MapPin className="size-3" strokeWidth={2.2} /> {site.location}
        </span>
      </figcaption>
    </figure>
  );
}
