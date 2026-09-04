"use client";

import { motion, useReducedMotion } from "motion/react";
import { BrowserFrame } from "./browser-frame";
import { CountUp } from "@/components/motion/count-up";

const criteria = [
  { label: "Impact wording", value: 94 },
  { label: "Keyword match", value: 88 },
  { label: "Readability", value: 96 },
];

const suggestions = [
  "Led → Shipped, with the result attached",
  "Added the metric this project moved",
  "Matched the role's core keywords",
];

/**
 * A miniature of myresume.guru: a resume being read and scored,
 * with plain-language fixes appearing one at a time.
 */
export const ResumeVignette = () => {
  const reduce = useReducedMotion();
  const play = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <BrowserFrame label="myresume.guru">
      <div className="grid h-[280px] grid-cols-1 text-[11px] sm:h-[320px] sm:grid-cols-[1fr_1.1fr]">
        <div className="hidden flex-col gap-2 border-r border-border/60 bg-muted/20 p-4 sm:flex">
          <motion.div {...play(0.1)} className="space-y-1">
            <div className="h-2.5 w-24 rounded-full bg-foreground/70" />
            <div className="h-1.5 w-32 rounded-full bg-foreground/20" />
          </motion.div>
          {[0, 1, 2, 3].map((block) => (
            <motion.div
              key={block}
              {...play(0.2 + block * 0.1)}
              className="space-y-1 pt-2"
            >
              <div className="h-1.5 w-16 rounded-full bg-foreground/40" />
              <div className="h-1.5 w-full rounded-full bg-foreground/12" />
              <div className="h-1.5 w-[85%] rounded-full bg-foreground/12" />
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col gap-3 p-4">
          <motion.div {...play(0.25)} className="flex items-baseline gap-2">
            <CountUp
              value={91}
              className="font-serif text-4xl leading-none text-foreground"
            />
            <span className="text-muted-foreground">resume score</span>
          </motion.div>

          <div className="space-y-2">
            {criteria.map((item, index) => (
              <motion.div key={item.label} {...play(0.4 + index * 0.12)}>
                <div className="mb-1 flex justify-between text-muted-foreground">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-primary/70"
                    initial={reduce ? undefined : { width: 0 }}
                    whileInView={{ width: `${item.value}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.1,
                      delay: 0.5 + index * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-auto space-y-1.5">
            {suggestions.map((text, index) => (
              <motion.p
                key={text}
                {...play(1 + index * 0.2)}
                className="flex items-start gap-1.5 text-muted-foreground"
              >
                <span className="mt-[3px] grid size-3 shrink-0 place-items-center rounded-full bg-primary/20 text-[7px] text-foreground">
                  ✓
                </span>
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
};
