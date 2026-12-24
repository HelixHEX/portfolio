import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Blocks, Camera, Code2, Compass, Handshake, Layers3, MessageCircle, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services } from "@/lib/content/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Product builds, brand systems, site rebuilds, and studio retainers—scoped for founders and teams who need taste and delivery.",
};

const serviceVisuals = [
  { icon: Blocks, label: "Product" },
  { icon: Sparkles, label: "Identity" },
  { icon: Layers3, label: "Web" },
  { icon: Camera, label: "Ongoing" },
];

export default function ServicesPage() {
  const contributions = [
    { icon: Compass, label: "Find the direction" },
    { icon: Sparkles, label: "Shape the experience" },
    { icon: Code2, label: "Design and build" },
    { icon: ArrowUpRight, label: "Get it out in the world" },
  ];
  const customerSide = [
    ["01", "Tell me what you know", "Your customers, your world, what’s getting in the way."],
    ["02", "React to real work", "See it early. Say what feels right and what doesn’t."],
    ["03", "Make the calls only you can", "Keep us moving with clear, honest decisions."],
  ];

  return (
    <>
      <PageHero eyebrow="Services" title={"Good work takes\ntwo sides."} description="I bring the craft and follow-through. You bring the context. We make the right thing, together.">
        <Button asChild size="lg" className="rounded-full px-7"><Link href="/contact">Tell me what you need</Link></Button>
      </PageHero>

      <section className="pb-24">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-border/70 bg-card">
              <div className="absolute -right-14 -top-20 size-64 rounded-full border border-terracotta/20 sm:size-80" />
              <div className="absolute -right-4 -top-10 size-44 rounded-full border border-terracotta/20 sm:size-60" />
              <div className="relative grid lg:grid-cols-[1fr_5.5rem_1fr]">
                <div className="px-7 pb-9 pt-8 sm:px-10 sm:pb-12 sm:pt-10">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground"><span className="grid size-9 place-items-center rounded-full bg-foreground text-background"><Code2 className="size-4" /></span>My side</div>
                  <h2 className="mt-8 font-display text-4xl sm:text-5xl">What I do</h2>
                  <p className="mt-3 max-w-sm text-muted-foreground">Turn a clear direction into something real, useful, and ready to grow.</p>
                  <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:max-w-md">
                    {contributions.map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-2.5 text-sm"><Icon className="size-4 shrink-0 text-terracotta" /><span>{label}</span></div>)}
                  </div>
                  <div className="mt-10 flex items-end gap-2" aria-hidden="true"><span className="h-2 w-10 rounded-full bg-terracotta/35" /><span className="h-2 w-16 rounded-full bg-terracotta/60" /><span className="h-2 w-24 rounded-full bg-terracotta" /><span className="ml-2 text-xs text-muted-foreground">idea → in the world</span></div>
                </div>
                <div className="relative hidden items-center justify-center lg:flex" aria-hidden="true"><div className="absolute inset-y-10 left-1/2 border-l border-dashed border-border" /><span className="relative grid size-12 place-items-center rounded-full border border-border bg-background text-terracotta shadow-sm"><Handshake className="size-5" /></span></div>
                <div className="relative overflow-hidden bg-secondary/70 px-7 pb-9 pt-8 sm:px-10 sm:pb-12 sm:pt-10">
                  <div className="absolute -bottom-20 -left-14 size-52 rotate-12 border border-terracotta/20" />
                  <div className="relative">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground"><span className="grid size-9 place-items-center rounded-full border border-border bg-background"><MessageCircle className="size-4" /></span>Your side</div>
                    <h2 className="mt-8 font-display text-4xl sm:text-5xl">What you do</h2>
                    <p className="mt-3 max-w-sm text-muted-foreground">Bring the things nobody else can: your knowledge, your point of view, your decisions.</p>
                    <div className="mt-8 space-y-4 sm:max-w-md">
                      {customerSide.map(([number, title, detail]) => <div key={number} className="flex gap-3 border-b border-border/70 pb-3 last:border-0"><span className="pt-0.5 font-mono text-[10px] text-terracotta">{number}</span><div><p className="text-sm font-medium">{title}</p><p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{detail}</p></div></div>)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 border-t border-border/70 bg-background/60 px-6 py-4 text-xs text-muted-foreground"><span>Good process</span><ArrowDownRight className="size-3.5 text-terracotta" /><span className="text-foreground">clear, shared, no surprises</span></div>
            </div>
          </FadeIn>

          <div className="mt-24 flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm text-muted-foreground">A few ways to start</p><h2 className="mt-2 font-display text-4xl sm:text-5xl">Pick your starting point.</h2></div><p className="max-w-xs text-sm leading-relaxed text-muted-foreground">The shape can change once I understand what you need.</p></div>

          <div className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-2">
            {services.map((service, index) => {
              const visual = serviceVisuals[index];
              const Icon = visual.icon;
              return <FadeIn key={service.slug} delay={index * 0.04}><article className="group relative flex min-h-64 flex-col overflow-hidden bg-card p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-8 -top-9 size-36 rounded-full border border-border/70 transition-transform duration-500 group-hover:scale-110" /><div className="pointer-events-none absolute -right-3 -top-4 size-24 rounded-full border border-border/70" />
                <div className="relative flex items-start justify-between"><div className="grid size-11 place-items-center rounded-xl bg-secondary text-terracotta"><Icon className="size-5" /></div><span className="pt-1 text-xs text-muted-foreground">{service.priceNote}</span></div>
                <div className="relative mt-9 flex items-end justify-between gap-4"><div><p className="text-xs text-muted-foreground">{visual.label}</p><h3 className="mt-1 font-display text-2xl sm:text-3xl">{service.title}</h3></div><Link href="/contact" aria-label={`Ask about ${service.title}`} className="grid size-10 shrink-0 place-items-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowUpRight className="size-4" /></Link></div>
                <p className="relative mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
              </article></FadeIn>;
            })}
          </div>

          <FadeIn className="mt-16">
            <h2 className="font-display text-3xl text-foreground">A few practical things</h2>
            <Accordion type="single" collapsible className="mt-5">
              <AccordionItem value="timeline"><AccordionTrigger>How long does it take?</AccordionTrigger><AccordionContent>A website is usually 2–6 weeks. Apps and full brand work depend on how much there is to build — I&apos;ll give you a real timeline after we talk, not a number designed to win the job.</AccordionContent></AccordionItem>
              <AccordionItem value="cost"><AccordionTrigger>What does it cost?</AccordionTrigger><AccordionContent>It depends on the size of the thing. I&apos;ll quote a fixed price for the whole project once I understand it, so you aren&apos;t watching a meter. If your budget won&apos;t cover what you&apos;re asking for, I&apos;ll say so early.</AccordionContent></AccordionItem>
              <AccordionItem value="who"><AccordionTrigger>Who actually does the work?</AccordionTrigger><AccordionContent>Me. For bigger brand and campaign projects I bring in The Next Creatives, the studio I co-founded. Either way you&apos;re dealing with the person building it, not an account manager.</AccordionContent></AccordionItem>
              <AccordionItem value="stack"><AccordionTrigger>For the technical folks: what&apos;s it built with?</AccordionTrigger><AccordionContent>Next.js, TypeScript, and Tailwind, deployed on Vercel. This site is built the same way. If your team has existing tools, I&apos;ll work with what you already have.</AccordionContent></AccordionItem>
            </Accordion>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

