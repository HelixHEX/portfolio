"use client";

import { motion, useReducedMotion } from "motion/react";
import { CountUp } from "@/components/motion/count-up";

const swatches = [
  { name: "Roast", className: "bg-[oklch(0.32_0.05_45)]" },
  { name: "Cream", className: "bg-[oklch(0.93_0.02_75)]" },
  { name: "Clay", className: "bg-primary" },
  { name: "Ink", className: "bg-foreground" },
];

type BrandVignetteProps = {
  name?: string;
  eventLabel?: string;
  attendees?: number;
};

/**
 * A brand system coming together: palette, wordmark, and a live community
 * moment. Reads as "this is a real thing people show up to."
 */
export const BrandVignette = ({
  name = "Clutch Coffee Club",
  eventLabel = "Sunday meet — Marin Headlands",
  attendees = 148,
}: BrandVignetteProps) => {
  const reduce = useReducedMotion();
  const play = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="flex h-[280px] flex-col justify-between rounded-xl border border-border/70 bg-card p-5 shadow-[0_20px_60px_-25px_rgba(60,40,25,0.35)] sm:h-[320px]">
      <div>
        <motion.p
          {...play(0.1)}
          className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          Brand system
        </motion.p>
        <motion.p
          {...play(0.2)}
          className="mt-2 font-serif text-2xl leading-tight text-foreground sm:text-3xl"
        >
          {name}
        </motion.p>
      </div>

      <div className="flex gap-2">
        {swatches.map((swatch, index) => (
          <motion.div
            key={swatch.name}
            initial={reduce ? undefined : { opacity: 0, scaleY: 0.4 }}
            whileInView={reduce ? undefined : { opacity: 1, scaleY: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: 0.35 + index * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex-1 origin-bottom space-y-1.5"
          >
            <div
              className={`h-12 rounded-md border border-border/40 ${swatch.className}`}
            />
            <p className="text-[9px] text-muted-foreground">{swatch.name}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        {...play(0.8)}
        className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 px-3 py-2.5"
      >
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-foreground">
            {eventLabel}
          </p>
          <p className="text-[10px] text-muted-foreground">
            <CountUp value={attendees} /> going
          </p>
        </div>
        <motion.span
          className="size-2 shrink-0 rounded-full bg-primary"
          animate={reduce ? undefined : { opacity: [1, 0.35, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
};
