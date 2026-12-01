import { ArrowUpRight, Mail } from "lucide-react";
import { site, socialLinks } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell">
        <Reveal>
          <div className="card flex flex-col items-center px-6 py-14 text-center md:px-12 md:py-20">
            <p className="eyebrow text-muted">
              <span className="text-accent">05</span>
              <span className="mx-2">/</span>Contact
            </p>

            <h2
              id="contact-title"
              className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] text-balance"
            >
              Let&apos;s create something <em className="text-accent">meaningful</em> together.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              I&apos;m always interested in learning, collaborating, and building new things. Feel free to reach out.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="mt-8 font-display text-[clamp(1.2rem,2.4vw,1.75rem)] break-all underline-offset-8 hover:underline"
            >
              {site.email}
            </a>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href={`mailto:${site.email}`}>
                <Mail className="size-4" /> Send an email
              </ButtonLink>
              <CopyEmail email={site.email} />
              {socialLinks.map((s) => (
                <ButtonLink key={s.label} href={s.href} variant="outline" external>
                  {s.label} <ArrowUpRight className="size-3.5" />
                </ButtonLink>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
