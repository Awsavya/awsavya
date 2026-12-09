"use client";

import Link from "next/link";
import { useMotionOff } from "@/lib/motion";

type Props = Omit<React.ComponentProps<typeof Link>, "transitionTypes" | "onNavigate"> & {
  /** The link is a project name: its title flies into the next page's H1 (TitleMorph). */
  morph?: boolean;
};

/**
 * The only way to link internally. Tags the navigation "deliver" (or "quick" with Motion off) and records where
 * the clicked link's foot sits and its colour, so the destination opens out of that exact line, drawn in that
 * colour (see chrome.css, deliver-in). --vt-y is measured from the top of the page under the header; a link in the
 * header draws on the header's hairline. A `morph` link adds "morph", the only type that pairs project titles.
 */
export function DeliverLink({ onClick, morph, ...rest }: Props) {
  const off = useMotionOff();
  return (
    <Link
      {...rest}
      transitionTypes={off ? ["quick"] : morph ? ["deliver", "morph"] : ["deliver"]}
      onClick={e => {
        if (!e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          const r = e.currentTarget.getBoundingClientRect();
          const hh = document.querySelector(".hdr")?.getBoundingClientRect().height ?? 64;
          const vw = document.documentElement.clientWidth;
          const x = Math.min(Math.max(0, r.left), vw);
          const s = document.documentElement.style;
          s.setProperty("--vt-x", `${x}px`);
          s.setProperty("--vt-w", `${Math.max(0, Math.min(vw, r.right) - x)}px`);
          s.setProperty("--vt-y", `${Math.max(0, r.bottom - hh - 2)}px`);
          s.setProperty("--vt-ink", getComputedStyle(e.currentTarget).color);
        }
        onClick?.(e);
      }}
    />
  );
}
