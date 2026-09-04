"use client";

import { WorkspaceVignette } from "./workspace-vignette";
import { ResumeVignette } from "./resume-vignette";
import { SiteVignette } from "./site-vignette";
import { BrandVignette } from "./brand-vignette";

export { WorkspaceVignette, ResumeVignette, SiteVignette, BrandVignette };

/**
 * Every project renders as a live miniature rather than a screenshot,
 * so the work is visible without asking anyone to read a tech stack.
 */
export const Vignette = ({ slug }: { slug: string }) => {
  if (slug === "astracollab") return <WorkspaceVignette />;
  if (slug === "myresume-guru") return <ResumeVignette />;
  if (slug === "clutch-coffee-club") return <BrandVignette />;

  if (slug === "the-next-creatives")
    return (
      <BrandVignette
        name="The Next Creatives"
        eventLabel="Studio intake — new client"
        attendees={24}
      />
    );

  if (slug === "cristian-electrical")
    return (
      <SiteVignette
        label="cristianelectrical.com"
        heading="Licensed, local, and one tap from a callback."
      />
    );

  if (slug === "mill-valley-real-estate")
    return (
      <SiteVignette
        label="mill valley real estate"
        heading="A quiet, confident home for a local practice."
      />
    );

  if (slug === "buleh")
    return (
      <SiteVignette
        label="buleh"
        heading="An early-stage story, told like an established one."
      />
    );

  return <SiteVignette />;
};
