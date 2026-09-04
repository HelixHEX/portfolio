import { Reveal, RevealLines } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
};

export const PageHero = ({
  eyebrow,
  title,
  description,
  className,
  children,
}: PageHeroProps) => (
  <section className={cn("pb-12 pt-20 sm:pb-16 sm:pt-28", className)}>
    <div className="mx-auto w-full max-w-6xl px-6">
      {eyebrow ? (
        <p className="mb-5 text-xs uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}

      <h1 className="font-serif text-[clamp(2.4rem,7vw,5rem)] leading-[1.02] tracking-[-0.015em] text-foreground">
        <RevealLines text={title} />
      </h1>

      {description ? (
        <Reveal delay={0.25}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        </Reveal>
      ) : null}

      {children ? (
        <Reveal delay={0.35}>
          <div className="mt-9">{children}</div>
        </Reveal>
      ) : null}
    </div>
  </section>
);
