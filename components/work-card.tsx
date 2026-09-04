import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { WorkItem } from "@/lib/content/work";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type WorkCardProps = {
  work: WorkItem;
  className?: string;
  priority?: boolean;
};

export const WorkCard = ({ work, className, priority }: WorkCardProps) => {
  return (
    <Link
      href={`/work/${work.slug}`}
      className={cn(
        "group block overflow-hidden rounded-xl border border-border/70 bg-card transition-colors hover:border-foreground/25",
        className,
      )}
      aria-label={`${work.title} case study`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={work.cover}
          alt={work.coverAlt}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="flex items-start justify-between gap-4 p-5 md:p-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="capitalize">
              {work.category}
            </Badge>
            <span className="text-xs text-muted-foreground">{work.year}</span>
          </div>
          <h3 className="font-display text-2xl text-foreground md:text-3xl">
            {work.title}
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {work.subtitle}
          </p>
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
    </Link>
  );
};
