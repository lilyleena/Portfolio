import { ArrowUpRight, Check, FolderGit2, Plus } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ProjectFlow } from "@/components/projects/ProjectFlow";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectVideo } from "@/components/projects/ProjectVideo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Projects() {
  return (
    <section id="projects" aria-label="Selected projects" className="section">
      <div className="shell">
        <SectionHeader
          index="04"
          label="Featured projects"
          title={
            <>
              Projects I&apos;ve <em className="text-accent">built</em>, from idea to architecture.
            </>
          }
        />

        <div className="mt-10 space-y-6 md:mt-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} number={i + 1} reverse={i % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-line-strong p-6 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="flex items-center gap-3 font-display text-xl">
              <Plus className="size-5 text-accent" strokeWidth={1.5} /> More projects on the way
            </p>
            <p className="max-w-md text-sm text-muted">
              Backend, microservices and RAG projects from my KSHRD Advanced Course will be added here.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.demo) return null;
  return (
    <div className="flex flex-wrap gap-5 text-sm">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
        >
          <FolderGit2 className="size-4" /> Repository
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
        >
          Live demo <ArrowUpRight className="size-4" />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, number, reverse }: { project: Project; number: number; reverse: boolean }) {
  return (
    <Reveal>
      <article
        className={`card group grid gap-6 p-4 md:p-6 lg:items-center lg:gap-10 ${
          reverse ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]"
        }`}
      >
        <div className={reverse ? "lg:order-2" : ""}>
          {project.flow ? (
            <ProjectFlow name={project.name} steps={project.flow} priority={number === 1} device={project.device} />
          ) : (
            <div
              className={`w-full overflow-hidden rounded-xl border border-line ${
                project.image ? "aspect-[1728/1117]" : "aspect-[4/3]"
              }`}
            >
              {project.video ? (
                <ProjectVideo name={project.name} src={project.video} poster={project.image ?? ""} />
              ) : (
                <ProjectPreview project={project} priority={number === 1} />
              )}
            </div>
          )}
        </div>

        <div className={`space-y-5 px-1 pb-2 lg:px-0 lg:pb-0 ${reverse ? "lg:order-1 lg:pl-4" : "lg:pr-4"}`}>
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <span className="text-accent">{String(number).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-6 bg-line-strong" />
            <span>{project.category}</span>
          </p>

          <div>
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05]">
              {project.name}
              {project.alias && (
                <span className="ml-2 align-middle text-[0.45em] font-normal tracking-normal text-muted">
                  ({project.alias})
                </span>
              )}
            </h3>
            {project.note && <p className="mt-2 text-sm text-muted italic">{project.note}</p>}
          </div>

          <p className="text-[15px] leading-relaxed text-muted md:text-base">{project.description}</p>

          {project.contribution && (
            <div className="rounded-xl border border-line p-4">
              <p className="eyebrow text-muted">My contribution</p>
              <dl className="mt-3 space-y-2.5 text-[15px]">
                {project.contribution.map((c) => (
                  <div key={c.area} className="grid gap-x-4 gap-y-0.5 sm:grid-cols-[5.5rem_1fr]">
                    <dt className="pt-0.5 font-mono text-[11px] tracking-wider text-accent uppercase">{c.area}</dt>
                    <dd className="leading-relaxed">{c.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <ul className="grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <Check className="mt-1 size-3.5 shrink-0 text-accent" strokeWidth={2.5} aria-hidden />
                {h}
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="chip font-mono text-[11px]">
                {t}
              </li>
            ))}
          </ul>

          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}
