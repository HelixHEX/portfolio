import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getWorkBySlug, work } from "@/lib/content/work";
import { Vignette } from "@/components/vignettes";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () =>
  work.map((item) => ({ slug: item.slug }));

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) return {};

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: item.title,
      description: item.summary,
      images: [item.cover],
    },
  };
};

const chapters = [
  { key: "challenge", label: "The problem" },
  { key: "approach", label: "What I built" },
  { key: "outcome", label: "What changed" },
] as const;

export default async function WorkCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) notFound();

  const currentIndex = work.findIndex((entry) => entry.slug === slug);
  const next = work[(currentIndex + 1) % work.length];

  return (
    <article>
      <div className="mx-auto w-full max-w-6xl px-6 pt-10">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href="/work">
            <ArrowLeft className="size-4" />
            All work
          </Link>
        </Button>
      </div>

      <header className="mx-auto w-full max-w-6xl px-6 pt-10 sm:pt-16">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          {item.role} · {item.year}
        </p>
        <h1 className="mt-5 font-serif text-[clamp(2.6rem,8vw,6rem)] leading-[1.0] text-foreground">
          <RevealLines text={item.title} />
        </h1>
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            {item.summary}
          </p>
        </Reveal>
      </header>

      <div className="mx-auto mt-16 w-full max-w-6xl px-6 sm:mt-24">
        <Reveal>
          <Vignette slug={item.slug} />
        </Reveal>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.5fr_0.8fr] lg:gap-20">
        <div className="space-y-16">
          {chapters.map((chapter, index) => (
            <Reveal key={chapter.key}>
              <section>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  0{index + 1} — {chapter.label}
                </p>

                {chapter.key === "approach" ? (
                  <ul className="mt-6 space-y-5">
                    {item.approach.map((step) => (
                      <li
                        key={step}
                        className="border-l-2 border-primary/30 pl-5 text-lg leading-relaxed text-foreground/90"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 text-lg leading-relaxed text-foreground/90">
                    {chapter.key === "challenge" ? item.challenge : item.outcome}
                  </p>
                )}
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-xl border border-border/70 bg-card p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              What it&apos;s made with
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="rounded-full">
                  {tag}
                </Badge>
              ))}
            </div>

            {item.href ? (
              <>
                <Separator className="my-5" />
                <Button asChild className="w-full rounded-full">
                  <a href={item.href} target="_blank" rel="noreferrer">
                    Visit it live
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              </>
            ) : null}
          </div>

          <Button
            asChild
            variant="outline"
            className="mt-4 w-full rounded-full"
          >
            <Link href="/contact">Build something like this</Link>
          </Button>
        </Reveal>
      </div>

      <section className="border-t border-border/60">
        <Link
          href={`/work/${next.slug}`}
          className="group mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-16 sm:py-24"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Next project
          </span>
          <span className="flex items-center gap-3 font-serif text-[clamp(2rem,6vw,4.5rem)] leading-none text-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
            {next.title}
            <ArrowUpRight className="size-8 shrink-0 opacity-40 transition-opacity group-hover:opacity-100 sm:size-12" />
          </span>
        </Link>
      </section>
    </article>
  );
}
