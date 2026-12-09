import { ViewTransition } from "react";
import type { ProjectSlug } from "@/lib/site";

/**
 * Names a project title so the clicked name flies into the next page's H1 during DELIVER.
 * Only "morph" navigations pair titles: a click on the name itself (DeliverLink `morph`). Any other navigation,
 * including "deliver" from another link, keeps the name inside its page snapshot, so a title never flies to or from
 * a link that wasn't clicked (or one off-screen, which React would drop, leaving the other half to fade on top).
 * Rule: a page renders a given title-{slug} at most once.
 */
export function TitleMorph({ slug, children }: { slug: ProjectSlug; children: React.ReactElement }) {
  return <ViewTransition name={`title-${slug}`} share={{ morph: "deliver-title", default: "none" }} default="none">{children}</ViewTransition>;
}
