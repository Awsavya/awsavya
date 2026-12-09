"use client";

import { footer } from "@/lib/site";
import { flipTheme, primeThemeWave, useTheme } from "@/lib/theme";

// A disc on the logo's own grid (7 × 7 cells, 3px each in the header): its ring and middle bar, and the left half
// filled. Drawn in the header's text colour, so the filled half is the dark one in Light and the light one in Dark.
const DISC = ["..###..", ".#L#.#.", "#LL#..#", "#LL#..#", "#LL#..#", ".#L#.#.", "..###.."];
const CELLS = DISC.flatMap((row, y) => [...row].flatMap((c, x) => (c === "." ? [] : [[x, y] as const])));

/** The header's Light/Dark switch: each press flips the theme, the new one spreading from the button in a pixel wave
 *  (lib/theme.ts), built while the button is held. Auto (follow the device) lives in the footer and menu. */
export function ThemeButton() {
  const dark = useTheme() === "dark";
  return (
    <button
      type="button" className="hdr__theme" aria-pressed={dark} aria-label={footer.theme.toggle}
      onPointerDown={e => primeThemeWave(e.currentTarget)}
      onClick={e => flipTheme(e.currentTarget)}
    >
      <svg viewBox="0 0 7 7" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
        {CELLS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}
      </svg>
    </button>
  );
}
