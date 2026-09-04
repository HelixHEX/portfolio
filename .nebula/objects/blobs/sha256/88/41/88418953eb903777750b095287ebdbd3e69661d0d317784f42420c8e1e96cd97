import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { lens } from "@/lib/content/studio";
import { site } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Lens",
  description:
    "Visual studies and photography under @shootsbyelias—light, form, and atmosphere.",
};

export default function LensPage() {
  return (
    <>
      <PageHero
        eyebrow="Lens"
        title="Seeing as practice"
        description="Photography and visual studies under @shootsbyelias—quiet light, material texture, and the same editorial restraint that shows up in product work."
      >
        <Button asChild variant="outline">
          <a
            href={site.socials.instagram.href}
            target="_blank"
            rel="noreferrer"
          >
            @{site.socials.instagram.handle} on Instagram
          </a>
        </Button>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto columns-1 gap-5 px-6 sm:columns-2 md:px-8 lg:columns-3">
          {lens.map((piece, index) => (
            <FadeIn
              key={piece.slug}
              delay={index * 0.04}
              className="mb-5 break-inside-avoid"
            >
              <figure className="group overflow-hidden rounded-xl border border-border/70 bg-card">
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    piece.aspect === "square" ? "aspect-square" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={piece.src}
                    alt={piece.title}
                    fill
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="space-y-1 p-4">
                  <p className="font-display text-xl text-foreground">
                    {piece.title}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {piece.caption}
                  </p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-6xl px-6 md:px-8">
          <p className="text-sm text-muted-foreground">
            Want brand photography or visual direction for a campaign?{" "}
            <Link href="/contact" className="underline underline-offset-4">
              Get in touch
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
