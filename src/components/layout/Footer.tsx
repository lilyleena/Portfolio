import { ArrowUp } from "lucide-react";
import { navItems, site, socialLinks } from "@/data/site";
import { ContactIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-line pt-14 pb-8">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl leading-none">
              {site.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm text-muted">{site.title}</p>
            <p className="mt-1 text-sm text-muted">{site.location}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-muted">Navigate</p>
            <ul className="mt-4 space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="underline-offset-4 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-muted">Connect</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 underline-offset-4 hover:underline">
                  <ContactIcon label="Email" className="size-4 shrink-0 text-muted" />
                  {site.email}
                </a>
              </li>
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 underline-offset-4 hover:underline"
                  >
                    <ContactIcon label={s.label} className="size-4 shrink-0 text-muted" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-line pt-6 text-xs text-muted">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <a href="#home" className="inline-flex items-center gap-1.5 hover:text-fg">
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
