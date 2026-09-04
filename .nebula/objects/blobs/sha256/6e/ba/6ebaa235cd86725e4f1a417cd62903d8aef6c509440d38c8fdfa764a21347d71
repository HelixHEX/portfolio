import Link from "next/link";
import { site, navLinks } from "@/lib/content/site";
import { Separator } from "@/components/ui/separator";

export const SiteFooter = () => {
  const socialEntries = Object.values(site.socials);

  return (
    <footer className="mt-auto border-t border-border/60 bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="font-display text-3xl text-foreground">{site.name}</p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.tagline} Based in {site.location}.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Navigate
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Socials
            </p>
            <ul className="space-y-2">
              {socialEntries.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {social.label} · @{social.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Engineer · Creative director · Founder</p>
        </div>
      </div>
    </footer>
  );
};
