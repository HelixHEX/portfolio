import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { ContactForm } from "@/components/contact-form";
import { Separator } from "@/components/ui/separator";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a product, brand, or studio project with Elias Wambugu.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something"
        description="Product builds, brand systems, client sites, or an ongoing studio retainer—tell me what you're working on."
      />

      <section className="pb-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <FadeIn>
            <ContactForm />
          </FadeIn>

          <FadeIn delay={0.08} className="space-y-8 md:pt-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Direct
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block text-lg text-foreground underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
              <p className="mt-2 text-sm text-muted-foreground">{site.location}</p>
            </div>

            <Separator />

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Socials
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  site.socials.instagram,
                  site.socials.x,
                  site.socials.tiktok,
                  site.socials.github,
                  site.socials.linkedin,
                ].map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-foreground/85 transition-colors hover:text-foreground"
                    >
                      {social.label} · @{social.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Form submissions are delivered via Loops. Add{" "}
              <code className="rounded bg-muted px-1.5 py-0.5">LOOPS_API_KEY</code>{" "}
              in <code className="rounded bg-muted px-1.5 py-0.5">.env.local</code>{" "}
              to enable sending.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
