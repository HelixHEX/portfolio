import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { timeline } from "@/lib/content/studio";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={"Engineer. Creative.\nFounder."}
        description="I make the software and the brand that goes around it. Born out of running an agency, learning to code, and refusing to pick one of the two. Based in Mill Valley, California."
      />

      <section className="pb-16">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-start md:px-8">
          <FadeIn>
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl border border-border/70">
              <Image
                src="/brand/IMG_3996.jpg"
                alt="Warm studio light texture"
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 50vw"
                priority
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.08} className="space-y-6 text-base leading-relaxed text-muted-foreground">
            <p className="text-foreground">
              After running a marketing agency, I got tired of tools that
              didn&apos;t talk to each other—chasing file access, digging through
              Slack for decisions, losing context. That frustration became{" "}
              <strong className="font-medium text-foreground">Astracollab</strong>
              .
            </p>
            <p>
              In parallel I co-founded{" "}
              <strong className="font-medium text-foreground">
                The Next Creatives
              </strong>
              —a San Francisco studio for brand and creative direction—and{" "}
              <strong className="font-medium text-foreground">
                Clutch Coffee Club
              </strong>{" "}
              with Mikayla Hilario, rooted in car culture and a family coffee-farm
              story.
            </p>
            <p>
              I didn&apos;t get into tech the usual way. I got there by building
              things people could actually use — like myresume.guru — writing
              about it publicly, and taking 250+ rejections before a team said
              yes. That team was{" "}
              <a
                href="https://www.replo.app/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
              >
                Replo
              </a>
              , right after I graduated from Dominican University of
              California.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild>
                <Link href="/work">See the work</Link>
              </Button>
              {/* 
              <Button asChild variant="outline">
                <Link href="/writing">Read writing</Link>
              </Button>
              */}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-border/60 py-20">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <FadeIn>
            <h2 className="font-display text-4xl text-foreground">Timeline</h2>
          </FadeIn>
          <div className="mt-10 space-y-0">
            {timeline.map((item, index) => (
              <FadeIn key={`${item.org}-${item.year}`} delay={index * 0.04}>
                <div className="grid gap-2 border-t border-border/70 py-6 md:grid-cols-[7rem_1fr]">
                  <p className="text-xs tracking-[0.14em] text-muted-foreground">
                    {item.year}
                  </p>
                  <div>
                    <p className="font-medium text-foreground">
                      {item.title} · {item.org}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/30 py-16">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <FadeIn>
            <h2 className="font-display text-3xl text-foreground">Elsewhere</h2>
            <Separator className="my-6" />
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {Object.values(site.socials).map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground/80 transition-colors hover:text-foreground"
                >
                  {social.label} · @{social.handle}
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
