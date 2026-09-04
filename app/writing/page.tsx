import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/fade-in";
import { Badge } from "@/components/ui/badge";
import { writing } from "@/lib/content/studio";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays and notes on building products, creativity, and carving a non-traditional path into tech.",
};

export default function WritingPage() {
  return (
    <>
      <PageHero
        eyebrow="Writing"
        title="Notes from the build"
        description="Public writing on product, creativity, and the long path into tech—across Medium and LinkedIn."
      />

      <section className="pb-24">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <ul className="divide-y border-y border-border/70">
            {writing.map((post, index) => (
              <FadeIn key={post.slug} delay={index * 0.04} className="py-8">
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <time className="text-xs text-muted-foreground">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      {post.topics.map((topic) => (
                        <Badge key={topic} variant="outline">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                    <h2 className="font-display text-2xl text-foreground transition-opacity group-hover:opacity-70 md:text-3xl">
                      {post.title}
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </FadeIn>
            ))}
          </ul>

          <p className="mt-10 text-sm text-muted-foreground">
            More on{" "}
            <a
              href={site.socials.medium.href}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Medium
            </a>{" "}
            and{" "}
            <a
              href={site.socials.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              LinkedIn
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
