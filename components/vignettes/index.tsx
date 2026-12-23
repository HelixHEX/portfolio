"use client";

import { WorkspaceVignette } from "./workspace-vignette";
import { ResumeVignette } from "./resume-vignette";
import { SiteVignette } from "./site-vignette";
import { BrandVignette } from "./brand-vignette";
import {
  ChristianaVignette,
  ClutchVignette,
  NextCreativesVignette,
  RakuVignette,
  WendellVignette,
  WheresTheFunVignette,
} from "./project-vignettes";

export { WorkspaceVignette, ResumeVignette, SiteVignette, BrandVignette };

/**
 * Every project renders as a live miniature rather than a screenshot,
 * so the work is visible without asking anyone to read a tech stack.
 */
export const Vignette = ({ slug }: { slug: string }) => {
  if (slug === "astracollab") return <WorkspaceVignette />;
  if (slug === "myresume-guru") return <ResumeVignette />;
  if (slug === "clutch-coffee-club") return <ClutchVignette />;
  if (slug === "the-next-creatives") return <NextCreativesVignette />;
  if (slug === "wendell-tull") return <WendellVignette />;
  if (slug === "wheres-the-fun") return <WheresTheFunVignette />;
  if (slug === "joinraku") return <RakuVignette />;
  if (slug === "christiana-danielle") return <ChristianaVignette />;

  return <SiteVignette />;
};
