"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { Vignette } from "@/components/vignettes";
import { featured } from "@/lib/content/home";
import { cn } from "@/lib/utils";

export const Showcase = () => (
  <div className="space-y-28 sm:space-y-40">
    {featured.map((item, index) => {
      const flipped = index % 2 === 1;

      return (
        <div
          key={item.slug}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <Parallax
            distance={28}
            className={cn(flipped && "lg:order-2")}
          >
            <Vignette slug={item.slug} />
          </Parallax>

          <Reveal className={cn("max-w-lg", flipped && "lg:order-1")}>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {item.label}
            </p>
            <h3 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              {item.title}
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {item.what}
            </p>
            <p className="mt-5 border-l-2 border-primary/40 pl-4 text-base leading-relaxed text-foreground">
              {item.result}
            </p>
            <Link
              href={`/work/${item.slug}`}
              className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              Read the story
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      );
    })}
  </div>
);
