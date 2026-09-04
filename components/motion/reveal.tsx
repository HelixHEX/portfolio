"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Fades and lifts content into view once. */
export const Reveal = ({ children, className, delay = 0, y = 24 }: RevealProps) => {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
};

type RevealLinesProps = {
  text: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
};

/**
 * Masked line-by-line reveal. Each line rises from behind a clipping edge,
 * which is what makes editorial type feel "printed" rather than faded in.
 */
export const RevealLines = ({
  text,
  className,
  lineClassName,
  delay = 0,
}: RevealLinesProps) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Observe the wrapper, not the lines: each line parks itself outside its own
  // clipping box, so observing it directly would never report it as visible.
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const lines = text.split("\n");

  if (reduce) {
    return (
      <span className={className}>
        {lines.map((line) => (
          <span key={line} className={cn("block", lineClassName)}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden">
          <motion.span
            className={cn("block", lineClassName)}
            initial={{ y: "110%" }}
            animate={inView ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 1,
              ease: EASE,
              delay: delay + index * 0.08,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
