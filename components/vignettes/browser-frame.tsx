"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  children: ReactNode;
  label?: string;
  className?: string;
};

export const BrowserFrame = ({
  children,
  label,
  className,
}: BrowserFrameProps) => (
  <div
    className={cn(
      "overflow-hidden rounded-xl border border-border/70 bg-card shadow-[0_20px_60px_-25px_rgba(60,40,25,0.35)]",
      className,
    )}
  >
    <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-3 py-2">
      <span className="size-2 rounded-full bg-foreground/15" />
      <span className="size-2 rounded-full bg-foreground/15" />
      <span className="size-2 rounded-full bg-foreground/15" />
      {label ? (
        <span className="ml-2 truncate rounded-full bg-background/70 px-2.5 py-0.5 text-[10px] tracking-wide text-muted-foreground">
          {label}
        </span>
      ) : null}
    </div>
    {children}
  </div>
);
