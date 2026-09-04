"use client";

import { motion, useReducedMotion } from "motion/react";

type MarqueeProps = {
  items: string[];
  /** Seconds for one full pass. Higher is slower. */
  speed?: number;
};

export const Marquee = ({ items, speed = 32 }: MarqueeProps) => {
  const reduce = useReducedMotion();
  const track = [...items, ...items];

  if (reduce) {
    return (
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 text-sm text-muted-foreground"
          >
            {item}
            <span className="size-1 rounded-full bg-border" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};
