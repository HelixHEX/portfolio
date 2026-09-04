import type { Metadata } from "next";
import { WorkIndex } from "@/components/work-index";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { work } from "@/lib/content/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Products, client websites, and brands built by Elias Wambugu — from full software platforms to community brands.",
};

const groups = [
  {
    id: "product",
    label: "Products I founded",
    blurb: "Built from nothing — the idea, the app, the business around it.",
  },
  {
    id: "client",
    label: "Built for clients",
    blurb: "Websites and product work for businesses across four industries.",
  },
  {
    id: "brand",
    label: "Brands & studios",
    blurb: "The creative side — identity, direction, and community.",
  },
] as const;

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <header className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          Work
        </p>
        <h1 className="mt-5 font-serif text-[clamp(2.4rem,7vw,5rem)] leading-[1.02] text-foreground">
          <RevealLines text={"Everything I've\nput my name on."} />
        </h1>
        <Reveal delay={0.3}>
          <p className="mt-7 text-lg leading-relaxed text-muted-foreground">
            Some of this is software. Some of it is a logo, a photo shoot, or a
            Sunday morning meet-up. It all comes from the same place.
          </p>
        </Reveal>
      </header>

      <div className="mt-24 space-y-24">
        {groups.map((group) => {
          const items = work.filter((item) => item.category === group.id);
          if (items.length === 0) return null;

          return (
            <section key={group.id}>
              <Reveal className="mb-8 max-w-xl">
                <h2 className="font-serif text-3xl leading-tight text-foreground">
                  {group.label}
                </h2>
                <p className="mt-2 text-muted-foreground">{group.blurb}</p>
              </Reveal>
              <WorkIndex items={items} />
            </section>
          );
        })}
      </div>
    </div>
  );
}
