import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { Showcase } from "@/components/home/showcase";
import { Marquee } from "@/components/marquee";
import { WorkIndex } from "@/components/work-index";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { work } from "@/lib/content/work";
import { industries, capabilities, stats } from "@/lib/content/home";
import { site } from "@/lib/content/site";

const socials = Object.values(site.socials);

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="border-y border-border/60 py-6">
        <Marquee items={industries} />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            What I do
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            <RevealLines text={"Most people hire two teams.\nYou can just hire me."} />
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {capabilities.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <div className="flex h-full flex-col border-t border-border pt-6">
                <span className="text-xs tabular-nums text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-serif text-2xl leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                <p className="mt-auto pt-6 text-sm text-foreground/70">
                  {item.proof}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <Reveal className="mb-20 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Selected work
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Things I made, doing their thing.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            These aren&apos;t screenshots. Each one is the real interface,
            rebuilt right here on the page.
          </p>
        </Reveal>

        <Showcase />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <p className="font-serif text-5xl leading-none text-foreground sm:text-6xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal className="mb-10">
          <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Everything else
          </h2>
        </Reveal>
        <WorkIndex items={work} />
        <Reveal className="mt-10">
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
          >
            Browse all work
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <Reveal className="max-w-3xl">
            <h2 className="font-serif text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.05] text-foreground">
              <RevealLines
                text={"Got something you want\nbuilt properly?"}
              />
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Tell me what you&apos;re making and where it&apos;s stuck.
              I&apos;ll tell you honestly whether I&apos;m the right person for
              it.
            </p>
            <Magnetic className="mt-10 w-fit">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/contact">Start a project</Link>
              </Button>
            </Magnetic>
          </Reveal>

          <Separator className="my-14" />

          <Reveal className="flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.label}
                <span className="text-foreground/40">@{social.handle}</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
