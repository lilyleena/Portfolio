import {
  SquareCode,
  Database,
  LayoutPanelTop,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillGroups, type Skill, type SkillGroup } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";

const fallbackIcons: Record<SkillGroup["icon"], typeof SquareCode> = {
  code: SquareCode,
  server: Server,
  layout: LayoutPanelTop,
  database: Database,
  smartphone: Smartphone,
  sparkles: Sparkles,
  wrench: Wrench,
};

type Tile = Skill & { group: SkillGroup["icon"] };

/** Row lengths of the pyramid, widest first. Anything left over lands in the last row. */
const ROW_SIZES = [8, 6, 4, 2];

function buildRows(): Tile[][] {
  const tiles: Tile[] = skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({ ...skill, group: group.icon })),
  );
  const rows: Tile[][] = [];
  let start = 0;
  ROW_SIZES.forEach((size, i) => {
    const end = i === ROW_SIZES.length - 1 ? tiles.length : start + size;
    if (start < tiles.length) rows.push(tiles.slice(start, end));
    start = end;
  });
  return rows;
}

const rows = buildRows();

function LogoImg({
  file,
  invert,
  visibility,
}: {
  file: string;
  invert?: boolean;
  visibility: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/tech/${file}.svg`}
      alt=""
      loading="lazy"
      decoding="async"
      className={`size-6 object-contain opacity-85 transition-[filter,opacity] duration-300 group-hover:opacity-100 md:size-[30px] ${visibility} ${
        invert
          ? "dark:invert"
          : "grayscale group-hover:grayscale-0 dark:[filter:grayscale(100%)_contrast(1.2)_brightness(1.5)] dark:group-hover:[filter:none]"
      }`}
    />
  );
}

function SkillTile({ skill }: { skill: Tile }) {
  const Fallback = fallbackIcons[skill.group];
  return (
    <li
      title={skill.learning ? `${skill.name} (currently learning)` : skill.name}
      className="group relative flex h-[62px] w-[62px] flex-col items-center justify-center rounded-[10px] border border-line bg-fg/[0.03] p-1.5 backdrop-blur-[8px] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.08] hover:border-(--tech-accent) hover:bg-(--tech-accent)/10 hover:shadow-[0_8px_30px_rgba(194,164,255,0.25)] motion-reduce:transform-none md:h-[76px] md:w-[80px] md:px-1 md:py-2"
    >
      {skill.logo ? (
        <>
          <LogoImg
            file={skill.logo}
            invert={skill.invert}
            visibility={skill.logoDark ? "dark:hidden" : ""}
          />
          {skill.logoDark && (
            <LogoImg file={skill.logoDark} visibility="hidden dark:block" />
          )}
        </>
      ) : (
        <Fallback
          aria-hidden
          strokeWidth={1.5}
          className="size-6 text-fg/80 transition-colors duration-300 group-hover:text-(--tech-accent) md:size-[30px]"
        />
      )}
      <span className="mt-1 max-w-full truncate text-center text-[8px] leading-tight text-muted transition-colors duration-300 group-hover:text-fg md:mt-[5px] md:text-[10px]">
        {skill.short ?? skill.name}
      </span>
      {skill.learning && (
        <>
          <span
            aria-hidden
            className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-accent"
          />
          <span className="sr-only"> (currently learning)</span>
        </>
      )}
    </li>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="section"
    >
      <div className="mx-auto w-full max-w-[1000px] px-5">
        <p className="eyebrow text-center text-muted">
          <span className="text-accent">03</span>
          <span className="mx-2">/</span>Tech stack
        </p>
        <Reveal>
          <h2 className="mt-4 mb-10 bg-[linear-gradient(180deg,var(--fg),var(--tech-accent))] bg-clip-text text-center font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] uppercase text-transparent md:mb-12">
            Tech Stack
          </h2>
        </Reveal>

        {/* Small screens: one evenly wrapping grid. */}
        <Reveal className="md:hidden">
          <ul className="flex flex-wrap justify-center gap-2">
            {rows.flat().map((skill) => (
              <SkillTile key={skill.name} skill={skill} />
            ))}
          </ul>
        </Reveal>

        {/* md and up: the pyramid. */}
        <div className="hidden flex-col items-center gap-3 md:flex">
          {rows.map((row, ri) => (
            <Reveal key={ri} delay={ri * 0.06}>
              <ul className="flex flex-wrap justify-center gap-2.5">
                {row.map((skill) => (
                  <SkillTile key={skill.name} skill={skill} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {rows.flat().some((s) => s.learning) && (
          <Reveal className="mt-8 flex items-center justify-center gap-2 text-xs text-muted md:mt-10">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />{" "}
            Currently learning
          </Reveal>
        )}
      </div>
    </section>
  );
}
