import Image from "next/image";
import { ArrowUpRight, Award, Flag, Plus } from "lucide-react";
import { certificates, milestones, type Certificate } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

function CertificateCard({ cert }: { cert: Certificate }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      {cert.image && cert.framed ? (
        // Portrait scan: show it at its real shape on a soft mat with a shadow,
        // so it reads as a framed document instead of a thin strip.
        <div className="flex aspect-[4/3] items-center justify-center border-b border-line bg-fg/[0.05] p-4">
          <Image
            src={cert.image}
            alt={`${cert.title} certificate`}
            width={cert.framed.width}
            height={cert.framed.height}
            className="h-full w-auto rounded-[3px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.08),0_10px_24px_-8px_rgb(0_0_0/0.22)] ring-1 ring-black/5"
            sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 60vw"
          />
        </div>
      ) : cert.image ? (
        <div className="relative aspect-[4/3] border-b border-line bg-fg/[0.03]">
          <Image
            src={cert.image}
            alt={`${cert.title} certificate`}
            fill
            className="object-contain p-3"
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      ) : (
        <div aria-hidden className="flex aspect-[4/3] items-center justify-center border-b border-line bg-accent/[0.06]">
          <Award className="size-10 text-accent" strokeWidth={1.3} />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <p className="eyebrow text-muted">{cert.date}</p>
        <h3 className="font-display text-lg leading-snug">{cert.title}</h3>
        <p className="text-sm text-muted">{cert.issuer}</p>
        {cert.credential && (
          <a
            href={cert.credential}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            View credential <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

export function Achievements() {
  return (
    <section id="achievements" aria-label="Achievements" className="section">
      <div className="shell">
        <SectionHeader
          index="06"
          label="Achievements"
          title={
            <>
              Certifications and <em className="text-accent">milestones</em> along the way.
            </>
          }
        />

        <div className="mt-10 md:mt-12">
          {certificates.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert, i) => (
                <li key={`${cert.issuer}-${cert.title}`}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <CertificateCard cert={cert} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal>
              <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-line-strong p-6 md:flex-row md:items-center md:justify-between md:px-8">
                <p className="flex items-center gap-3 font-display text-xl">
                  <Plus className="size-5 text-accent" strokeWidth={1.5} /> Certificates coming soon
                </p>
                <p className="max-w-md text-sm text-muted">
                  Course certificates and credentials will be added here.
                </p>
              </div>
            </Reveal>
          )}
        </div>

        {milestones.length > 0 && (
          <Reveal className="mt-6">
            <div className="card p-5 md:p-7">
              <h3 className="flex items-center gap-2.5 text-sm font-medium">
                <span className="flex size-7 items-center justify-center rounded-full bg-accent/12 text-accent">
                  <Flag className="size-3.5" strokeWidth={1.8} />
                </span>
                Milestones
              </h3>
              <ol className="mt-3 divide-y divide-line">
                {milestones.map((m) => (
                  <li key={m.title} className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-6">
                    <span className="font-mono text-[12px] text-muted sm:pt-0.5">{m.date}</span>
                    <div>
                      <p className="font-medium">{m.title}</p>
                      <p className="mt-0.5 text-sm text-muted">{m.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
