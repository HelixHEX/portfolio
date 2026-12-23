"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import type { WorkItem } from "@/lib/content/work";

type WorkIndexProps = {
  items: WorkItem[];
};

/**
 * Editorial list of work where the project image tracks the cursor.
 * The whole row is the link target, so it stays usable on touch and keyboard.
 */
export const WorkIndex = ({ items }: WorkIndexProps) => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 260, damping: 30, mass: 0.5 });
  const y = useSpring(pointerY, { stiffness: 260, damping: 30, mass: 0.5 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  const active = items.find((item) => item.slug === activeSlug);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setActiveSlug(null)}
      className="relative"
    >
      <ul className="border-t border-border">
        {items.map((item) => (
          <li key={item.slug} className="border-b border-border">
            <Link
              href={`/work/${item.slug}`}
              onMouseEnter={() => setActiveSlug(item.slug)}
              onFocus={() => setActiveSlug(item.slug)}
              onBlur={() => setActiveSlug(null)}
              className="group flex flex-col gap-2 py-6 outline-none transition-colors focus-visible:bg-muted/40 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-8"
            >
              <div className="flex min-w-0 items-baseline gap-4">
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {item.year}
                </span>
                <h3 className="font-serif text-3xl leading-none text-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 sm:text-5xl">
                  {item.title}
                </h3>
              </div>

              <p className="max-w-sm shrink-0 text-sm text-muted-foreground sm:text-right">
                {item.subtitle}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && !reduce ? (
          <motion.div
            key={active.slug}
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden h-72 w-96 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg bg-card shadow-2xl lg:block"
            aria-hidden="true"
          >
            {active.href ? (
              <iframe
                src={active.href}
                title={`Preview of ${active.title}`}
                width={1280}
                height={960}
                className="h-[960px] w-[1280px] origin-top-left scale-[0.3]"
                referrerPolicy="no-referrer"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              />
            ) : (
              <Image
                src={active.cover}
                alt=""
                width={512}
                height={384}
                className="h-full w-full object-cover"
              />
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};
