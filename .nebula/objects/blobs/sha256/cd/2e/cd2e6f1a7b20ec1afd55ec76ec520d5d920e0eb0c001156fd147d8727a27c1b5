import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { services } from "@/lib/content/studio";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product builds, brand systems, site rebuilds, and studio retainers—scoped for founders and teams who need taste and delivery.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={"How we can\nwork together"}
        description="Four ways people usually hire me. If yours doesn't fit neatly into one of them, that's fine — most projects don't."
      >
        <Button asChild size="lg" className="rounded-full px-7">
          <Link href="/contact">Tell me what you need</Link>
        </Button>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service, index) => (
              <FadeIn key={service.slug} delay={index * 0.05}>
                <article className="flex h-full flex-col rounded-xl border border-border/70 bg-card p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-3xl text-foreground">
                      {service.title}
                    </h2>
                    <Badge variant="secondary">{service.priceNote}</Badge>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="border-l border-border pl-3 text-sm text-foreground/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                    Ideal for: {service.idealFor}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-8 self-start rounded-full"
                  >
                    <Link href="/contact">Ask about this</Link>
                  </Button>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-16">
            <h2 className="font-display text-3xl text-foreground">FAQ</h2>
            <Accordion type="single" collapsible className="mt-6">
              <AccordionItem value="timeline">
                <AccordionTrigger>How long does it take?</AccordionTrigger>
                <AccordionContent>
                  A website is usually 2–6 weeks. Apps and full brand work depend
                  on how much there is to build — I&apos;ll give you a real
                  timeline after we talk, not a number designed to win the job.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="cost">
                <AccordionTrigger>What does it cost?</AccordionTrigger>
                <AccordionContent>
                  It depends on the size of the thing. I&apos;ll quote a fixed
                  price for the whole project once I understand it, so you
                  aren&apos;t watching a meter. If your budget won&apos;t cover
                  what you&apos;re asking for, I&apos;ll say so early.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="who">
                <AccordionTrigger>Who actually does the work?</AccordionTrigger>
                <AccordionContent>
                  Me. For bigger brand and campaign projects I bring in The Next
                  Creatives, the studio I co-founded. Either way you&apos;re
                  dealing with the person building it, not an account manager.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="stack">
                <AccordionTrigger>
                  For the technical folks: what&apos;s it built with?
                </AccordionTrigger>
                <AccordionContent>
                  Next.js, TypeScript, and Tailwind, deployed on Vercel. This
                  site is built the same way. If your team has existing tools,
                  I&apos;ll work with what you already have.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
