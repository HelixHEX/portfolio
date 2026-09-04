import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { studio } from "@/lib/content/studio";

export const metadata: Metadata = {
  title: "Studio",
  description: studio.pitch,
};

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow={studio.name}
        title="The studio for taste and delivery"
        description={studio.pitch}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">Start a studio project</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/services">View services</Link>
          </Button>
        </div>
      </PageHero>

      <section className="pb-16">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <FadeIn>
            <div className="relative aspect-[21/9] overflow-hidden rounded-xl border border-border/70">
              <Image
                src="/brand/duality.png"
                alt="Engineering grid meeting creative brushwork"
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 md:grid-cols-3 md:px-8">
          {studio.ethos.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.06}>
              <Card className="h-full border-border/70 bg-card/60 shadow-none">
                <CardHeader>
                  <CardTitle className="font-display text-2xl font-normal">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/30 py-20">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <FadeIn className="mb-10">
            <h2 className="font-display text-4xl text-foreground md:text-5xl">
              Process
            </h2>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-4">
            {studio.process.map((step, index) => (
              <FadeIn key={step.step} delay={index * 0.05}>
                <p className="text-xs tracking-[0.2em] text-muted-foreground">
                  {step.step}
                </p>
                <h3 className="mt-3 font-display text-2xl text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <FadeIn>
            <h2 className="font-display text-4xl text-foreground">Capabilities</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {studio.services.map((service) => (
                <li
                  key={service}
                  className="rounded-lg border border-border/70 bg-background px-5 py-4 text-sm text-foreground"
                >
                  {service}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
