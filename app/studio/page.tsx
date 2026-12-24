import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { studio } from "@/lib/content/studio";

export const metadata: Metadata = {
  title: "Studio",
  description: studio.pitch,
};

const members = [
  { name: "Elias Wambugu", mark: "EW", tone: "clay" },
  { name: "Christian Thompson", mark: "CT", tone: "olive" },
  { name: "Fernando Magana", mark: "FM", tone: "blue" },
] as const;

export default function StudioPage() {
  return (
    <>
      <section className="px-6 pb-20 pt-24 sm:pb-28 sm:pt-32 md:px-8">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <p className="mb-7 text-sm text-muted-foreground">The Next Creatives · California</p>
            <h1 className="max-w-5xl font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.91] text-foreground">
              Three people.
              <br />
              One point of view.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We bring ideas all the way to life: clear thinking, considered design, and the craft to make it work in the real world.
            </p>
            <a
              href="https://tnc-hq.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="group mt-7 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-terracotta hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Visit The Next Creatives
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="members-heading" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="mb-5 flex items-end justify-between gap-4 border-b border-border/70 pb-4">
            <h2 id="members-heading" className="font-display text-2xl sm:text-3xl">The people behind the work</h2>
            <span className="pb-1 text-sm text-muted-foreground">A team of three</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {members.map((member, index) => (
              <FadeIn key={member.name} delay={index * 0.06}>
                <article className="group">
                  <div className={`studio-portrait studio-portrait--${member.tone} relative flex aspect-[4/4.5] items-end overflow-hidden p-6 sm:p-8`}>
                    <span aria-hidden="true" className="studio-monogram font-display">{member.mark}</span>
                    <span className="relative z-10 text-xs tracking-wide text-foreground/65">The Next Creatives</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl sm:text-3xl">{member.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Studio member</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="philosophy-heading" className="border-y border-border/60 bg-card/35 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-8">
          <FadeIn>
            <p className="mb-5 text-sm text-muted-foreground">How we work</p>
            <h2 id="philosophy-heading" className="max-w-md font-display text-5xl leading-[1.02] sm:text-6xl">
              Good work should hold up in the world.
            </h2>
          </FadeIn>
          <div>
            {studio.ethos.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.07}>
                <article className="grid gap-3 border-t border-border/70 py-6 sm:grid-cols-[minmax(10rem,0.8fr)_1.2fr] sm:gap-8 sm:py-7">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">{item.body}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 px-6 sm:flex-row sm:items-end md:px-8">
          <div>
            <p className="mb-4 text-sm text-muted-foreground">Have something in mind?</p>
            <h2 className="font-display text-4xl sm:text-5xl">Let&apos;s make it real.</h2>
          </div>
          <Button asChild>
            <Link href="/contact">Start a conversation</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
