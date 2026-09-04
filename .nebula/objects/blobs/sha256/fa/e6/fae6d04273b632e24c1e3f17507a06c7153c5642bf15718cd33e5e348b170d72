"use client";

import { motion, useReducedMotion } from "motion/react";
import { BrowserFrame } from "./browser-frame";

type SiteVignetteProps = {
  label?: string;
  heading?: string;
};

/**
 * A client website assembling itself section by section, with the phone
 * layout arriving alongside — the "it works everywhere" idea, shown.
 */
export const SiteVignette = ({
  label = "client site",
  heading = "Built to be found, and to convert.",
}: SiteVignetteProps) => {
  const reduce = useReducedMotion();
  const play = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="relative">
      <BrowserFrame label={label}>
        <div className="h-[280px] space-y-3 p-5 text-[11px] sm:h-[320px]">
          <motion.div {...play(0.1)} className="flex justify-between">
            <div className="h-2 w-14 rounded-full bg-foreground/60" />
            <div className="flex gap-2">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-2 w-8 rounded-full bg-foreground/15"
                />
              ))}
            </div>
          </motion.div>

          <motion.div {...play(0.25)} className="space-y-2 pt-4">
            <div className="h-4 w-3/4 rounded-full bg-foreground/70" />
            <div className="h-4 w-1/2 rounded-full bg-foreground/70" />
            <p className="pt-1 text-muted-foreground">{heading}</p>
          </motion.div>

          <motion.div {...play(0.45)} className="flex gap-2 pt-1">
            <div className="h-6 w-24 rounded-full bg-primary/70" />
            <div className="h-6 w-20 rounded-full border border-border" />
          </motion.div>

          <div className="grid grid-cols-3 gap-2 pt-4">
            {[0, 1, 2].map((card) => (
              <motion.div
                key={card}
                {...play(0.6 + card * 0.12)}
                className="h-14 rounded-lg border border-border/60 bg-muted/40"
              />
            ))}
          </div>
        </div>
      </BrowserFrame>

      <motion.div
        {...play(0.95)}
        className="absolute -bottom-6 -right-2 hidden w-[92px] overflow-hidden rounded-[14px] border border-border/70 bg-card p-1.5 shadow-[0_18px_40px_-18px_rgba(60,40,25,0.45)] sm:block"
        aria-hidden="true"
      >
        <div className="space-y-1.5 rounded-[9px] bg-background p-2">
          <div className="h-1.5 w-8 rounded-full bg-foreground/50" />
          <div className="h-2.5 w-full rounded-full bg-foreground/60" />
          <div className="h-2.5 w-3/4 rounded-full bg-foreground/60" />
          <div className="h-4 w-14 rounded-full bg-primary/70" />
          <div className="h-8 w-full rounded-md bg-muted" />
        </div>
      </motion.div>
    </div>
  );
};
