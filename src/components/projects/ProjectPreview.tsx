import Image from "next/image";
import { FilePen, LayoutTemplate, Sparkles, Sprout, ArrowUp } from "lucide-react";
import type { Project } from "@/data/projects";

/**
 * Visual preview for a project. Uses the real screenshot when `project.image` is set,
 * otherwise renders a designed, illustrative composition (no real data shown).
 */
export function ProjectPreview({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      {project.image ? (
        <>
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            priority={priority}
            unoptimized
            className={`object-cover object-top ${
              project.scrollOnHover
                ? "transition-[object-position] duration-[1.5s] ease-in-out group-hover:object-bottom group-hover:duration-[9s] motion-reduce:transition-none"
                : ""
            }`}
          />
          {project.imageHover && (
            <Image
              src={project.imageHover}
              alt=""
              fill
              unoptimized
              className="object-cover object-top opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
            />
          )}
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:36px_36px]"
          />
          <div aria-hidden className="absolute inset-0">
            {project.preview === "webblock" && <WebBlockArt />}
            {project.preview === "kasephal" && <KasephalArt />}
            {project.preview === "generic" && <GenericArt name={project.name} />}
          </div>
        </>
      )}
    </div>
  );
}

const frame =
  "rounded-t-xl border border-line-strong/60 bg-bg shadow-[0_40px_90px_-40px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out";

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-fg/12 ${className}`} style={{ width: w }} />;
}

function WebBlockArt() {
  const blocks = ["Hero", "Features", "Gallery", "Pricing", "Contact"];
  return (
    <div className={`absolute inset-x-[5%] top-[8%] -bottom-px flex flex-col text-[10px] group-hover:-translate-y-2 md:inset-x-[7%] lg:text-[13px] ${frame}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
        <span className="size-2 rounded-full bg-fg/15" />
        <span className="size-2 rounded-full bg-fg/15" />
        <span className="size-2 rounded-full bg-fg/15" />
        <span className="ml-3 font-mono text-muted">WebBlock — Editor</span>
      </div>
      <div className="grid flex-1 grid-cols-[30%_1fr] sm:grid-cols-[20%_1fr_22%]">
        <div className="border-r border-line p-3">
          <p className="eyebrow !text-[9px] text-muted">Blocks</p>
          <ul className="mt-3 space-y-2">
            {blocks.map((b, i) => (
              <li
                key={b}
                className={`flex items-center gap-2 rounded px-1.5 py-1 ${i === 0 ? "bg-accent/10 text-accent" : "text-muted"}`}
              >
                <LayoutTemplate className="size-3" strokeWidth={1.6} />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative space-y-3 p-3 md:p-5">
          <div className="flex items-center justify-between">
            <Bar w="18%" />
            <div className="flex gap-2">
              <Bar w="28px" />
              <Bar w="28px" />
              <Bar w="28px" />
            </div>
          </div>
          <div className="relative rounded-md border-[1.5px] border-accent p-4 md:p-6">
            <span className="absolute -top-2.5 left-3 bg-accent px-1.5 py-0.5 font-mono text-[8px] text-white">
              Hero · selected
            </span>
            <span className="block h-3 w-3/4 rounded-full bg-fg/80 md:h-4 lg:h-7" />
            <span className="mt-2 block h-3 w-1/2 rounded-full bg-fg/80 md:h-4 lg:mt-3 lg:h-7" />
            <Bar w="60%" className="mt-4" />
            <Bar w="45%" className="mt-1.5" />
            <span className="mt-4 inline-block h-5 w-20 rounded-full bg-fg lg:h-9 lg:w-36" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-line p-2.5">
                <span className="block aspect-[4/3] rounded bg-fg/[0.06]" />
                <Bar w="70%" className="mt-2" />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden border-l border-line p-3 sm:block">
          <p className="eyebrow !text-[9px] text-muted">Properties</p>
          <div className="mt-3 space-y-3">
            {["Layout", "Typography", "Colors", "Spacing"].map((p) => (
              <div key={p}>
                <p className="text-muted">{p}</p>
                <span className="mt-1 block h-5 rounded border border-line" />
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-md bg-fg p-2.5 text-center font-medium text-bg">Deploy</div>
        </div>
      </div>

      <div className="absolute bottom-[10%] left-1/2 flex w-[78%] -translate-x-1/2 items-center gap-2 rounded-full bg-fg py-2 pr-2 pl-3.5 text-bg shadow-xl sm:w-[52%]">
        <Sparkles className="size-3.5 shrink-0 text-accent" />
        <span className="flex-1 truncate opacity-80">Describe your business to generate a site…</span>
        <span className="flex size-6 items-center justify-center rounded-full bg-accent text-white">
          <ArrowUp className="size-3" />
        </span>
      </div>
    </div>
  );
}

function KasephalArt() {
  return (
    <div className="absolute inset-[7%] grid grid-cols-5 gap-3 text-[10px] md:inset-[9%]">
      <div className={`col-span-3 flex flex-col rounded-xl p-4 group-hover:-translate-y-1.5 ${frame}`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-medium">
            <Sprout className="size-3.5 text-accent" /> Market price
          </span>
          <span className="font-mono text-muted">illustrative</span>
        </div>
        <svg viewBox="0 0 200 80" className="mt-3 w-full flex-1" preserveAspectRatio="none">
          <path d="M0 62 L25 55 L50 58 L75 40 L100 44 L125 30 L150 34 L175 18 L200 22" fill="none" stroke="var(--accent)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <path d="M0 62 L25 55 L50 58 L75 40 L100 44 L125 30 L150 34 L175 18 L200 22 L200 80 L0 80 Z" fill="var(--accent)" opacity="0.08" />
          {[20, 40, 60].map((y) => (
            <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="var(--line)" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="mt-3 space-y-2 border-t border-line pt-3">
          {["Rice", "Cassava", "Mango"].map((p) => (
            <div key={p} className="flex items-center gap-2">
              <span className="flex size-5 items-center justify-center rounded-full bg-fg/10 text-[8px]">{p[0]}</span>
              <span className="flex-1">{p}</span>
              <Bar w="30%" />
            </div>
          ))}
        </div>
      </div>

      <div className={`col-span-2 flex flex-col rounded-xl p-4 transition-transform delay-75 group-hover:-translate-y-3 ${frame}`}>
        <span className="flex items-center gap-1.5 font-medium">
          <FilePen className="size-3.5 text-accent" /> Digital contract
        </span>
        <div className="mt-4 space-y-1.5">
          <Bar w="90%" />
          <Bar w="75%" />
          <Bar w="82%" />
          <Bar w="60%" />
        </div>
        <div className="mt-auto space-y-2 pt-4">
          {["Farmer", "Buyer"].map((r) => (
            <div key={r} className="flex items-center justify-between rounded-md border border-line px-2 py-1.5">
              <span className="text-muted">{r}</span>
              <span className="font-display text-sm italic">signed</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GenericArt({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="font-display text-[8.88vw] leading-none tracking-tight text-fg/10 md:text-[4.44vw]">{name}</span>
    </div>
  );
}
