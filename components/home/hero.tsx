"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { RevealLines } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { heroLines, heroIntro } from "@/lib/content/home";

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The hero settles back as you leave it, so the page feels layered.
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[88svh] items-center overflow-hidden"
    >
      <motion.div
        style={reduce ? undefined : { y: artY }}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <Image
          src="/brand/hero-bloom.png"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="mx-auto w-full max-w-6xl px-6 py-24"
      >
        <motion.p
          initial={reduce ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 text-xs uppercase tracking-[0.22em] text-muted-foreground"
        >
          Engineer · Creative Director · Bay Area
        </motion.p>

        <h1 className="font-serif text-[clamp(2.6rem,8.5vw,7rem)] font-normal leading-[0.95] tracking-[-0.02em] text-foreground">
          <RevealLines text={heroLines} delay={0.15} />
        </h1>

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
        >
          {heroIntro}
        </motion.p>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <Button asChild size="lg" className="rounded-full px-7">
              <Link href="/work">See the work</Link>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="rounded-full px-7"
            >
              <Link href="/contact">Start a project</Link>
            </Button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.span
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 h-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent"
        animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
    </section>
  );
};
