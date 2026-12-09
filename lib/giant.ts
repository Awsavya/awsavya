// Maths for the home hero's giant pixel word (components/home/GiantHero.tsx). Pure, so it is tested
// (lib/giant.test.mjs). Lengths are CSS pixels in the viewport with the page at the top, unless they say cells.

/** The word's way from the hero into the header logo, measured once per layout. */
export type GiantPath = {
  /** The scale at which a cell is as small as the header logo's. */
  s1: number;
  /** Below this scale the word rides just under the header. */
  sA: number;
  /** Below this scale the word is narrow enough to pass the nav (or the header's actions) and rises into the logo's place. */
  sC: number;
  /** The word's top edge at rest. */
  ycap: number;
  /** The word's top edge while it rides under the header. */
  hb: number;
  /** The header logo's top edge. */
  tT: number;
  /** The word's height at rest. */
  H: number;
};

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };

/** The word's top edge at scale s: up to just under the header, along it until the word can pass the nav, then up into the logo's place. */
export function topAt(p: GiantPath, s: number): number {
  if (s >= p.sA) return p.hb + (p.ycap - p.hb) * smooth((s - p.sA) / (1 - p.sA));
  if (s >= p.sC) return p.hb;
  return p.tT + (p.hb - p.tT) * smooth((s - p.s1) / (p.sC - p.s1));
}

/** The scale at which the word's bottom edge stays where the page has scrolled it to (sy), between 1 and s1. */
export function solve(p: GiantPath, sy: number): number {
  const target = p.ycap + p.H - Math.max(0, sy);
  const f = (s: number) => topAt(p, s) + p.H * s - target;
  if (f(1) <= 0) return 1;
  if (f(p.s1) >= 0) return p.s1;
  let lo = p.s1, hi = 1;
  for (let i = 0; i < 32; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
  return (lo + hi) / 2;
}

/** Each letter's width (1 = at rest) for its pull f towards the cursor: wider where the pull is strong, narrower
 *  elsewhere, between lo and hi, and always adding up to the same word. */
export function widths(f: readonly number[], spread = .42, lo = .55, hi = 1.6): number[] {
  const mean = f.reduce((a, b) => a + b, 0) / f.length;
  const w = f.map(x => Math.min(hi, Math.max(lo, 1 + spread * (x - mean))));
  const free = (v: number) => v > lo + 1e-3 && v < hi - 1e-3;
  for (let pass = 0; pass < 3; pass++) {
    let rest = 0, n = 0;
    for (const v of w) { rest += v - 1; if (free(v)) n++; }
    if (Math.abs(rest) < 1e-6 || !n) break;
    for (let i = 0; i < w.length; i++) if (free(w[i])) w[i] = Math.min(hi, Math.max(lo, w[i] - rest / n));
  }
  return w;
}

/** Pixel push: where a cell dx, dy cells from the cursor is pushed to, in cells, at strength k. Straight away from the
 *  cursor, strongest about two cells out (3/√2), where it is k × 1.29 cells. */
export function push(dx: number, dy: number, k: number): readonly [number, number] {
  if (k <= 0) return [0, 0];
  const g = k * Math.exp(-(dx * dx + dy * dy) / 9);
  return [dx * g, dy * g];
}

/** A spring's position and velocity. */
export type Spring = { p: number; v: number };
/** The board's spring, the same for every letter and cell, so the word keeps its width while they move. */
const K = 170, C = 18.8;

/** Moves a spring towards target by dt seconds, in 1/120 s steps, so it feels the same at any frame rate. */
export function step(s: Spring, target: number, dt: number) {
  for (let rest = dt; rest > 1e-6;) {
    const h = Math.min(rest, 1 / 120); rest -= h;
    s.v += (K * (target - s.p) - C * s.v) * h; s.p += s.v * h;
  }
}
export const settled = (s: Spring, target: number) => Math.abs(s.v) + Math.abs(target - s.p) <= 1e-4;

/** A word's lit cells (lib/brand.ts: letters 5 wide with a 1-cell gap) split into letters, each as [column, row]. */
export function lettersOf(cells: readonly (readonly [number, number, boolean])[], count: number) {
  const out: [number, number][][] = Array.from({ length: count }, () => []);
  const hot: boolean[] = Array.from({ length: count }, () => false);
  for (const [x, y, lit] of cells) { const i = Math.floor(x / 6); out[i].push([x - i * 6, y]); hot[i] = lit; }
  return { cells: out, hot };
}
