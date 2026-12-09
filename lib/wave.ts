// The theme switch's pixel wave (lib/theme.ts, chrome.css). The new theme shows through 24px cells that spread
// from the control that was pressed, with an ordered-dither (Bayer 4 x 4) edge: the logo's pixel language at screen
// size. Each step is the clip of ::view-transition-new(root) as SVG path data, one rect per run of cells in a row.

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** A cubic Bézier timing curve, the same maths as CSS, as a function of progress (0 to 1). */
export function curve(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let lo = 0, hi = 1, s = t;
    for (let i = 0; i < 30; i++) {
      const x = ((ax * s + bx) * s + cx) * s;
      if (Math.abs(x - t) < 1e-6) break;
      if (x < t) lo = s; else hi = s;
      s = (lo + hi) / 2;
    }
    return ((ay * s + by) * s + cy) * s;
  };
}

/** A timing curve up to the moment it first reaches its end, stretched over the whole time: SETTLE without its overshoot,
 *  which a reveal can't show. */
export function untilArrival(ease: (t: number) => number) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (ease(m) >= 1) hi = m; else lo = m; }
  return (t: number) => Math.min(1, ease(t * hi));
}

export type Wave = { width: number; height: number; x: number; y: number; ease: (t: number) => number; cell?: number; steps?: number };

/** The clip at each of `steps` + 1 even steps of the wave from (x, y): step 0 is the cells under the press, so they
 *  turn on the first frame; the last is the whole screen. A cell turns once the eased front reaches it; within the
 *  front's edge (14% of the way across) its dither threshold staggers it. */
export function waveSteps({ width, height, x, y, ease, cell = 24, steps = 32 }: Wave): string[] {
  const cols = Math.ceil(width / cell), rows = Math.ceil(height / cell), key = new Float32Array(cols * rows);
  const core = cell * 1.5, edge = .14;
  const far = Math.max(Math.hypot(x, y), Math.hypot(width - x, y), Math.hypot(x, height - y), Math.hypot(width - x, height - y));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const d = Math.hypot((c + .5) * cell - x, (r + .5) * cell - y);
      const dither = (BAYER[(c & 3) + (r & 3) * 4] + .5) / 16;
      key[r * cols + c] = d <= core ? 0 : ((d - core) / Math.max(1, far - core) + edge * dither) / (1 + edge);
    }
  }
  const out: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const front = i === steps ? Infinity : ease(i / steps);
    let path = "";
    for (let r = 0; r < rows; r++) {
      // Each row reaches 1px into the next, so no hairline of the old theme shows between rows at fractional zoom.
      const top = r * cell, tall = Math.min(cell + 1, height - top);
      for (let c = 0; c < cols;) {
        if (key[r * cols + c] > front) { c++; continue; }
        let e = c;
        while (e < cols && key[r * cols + e] <= front) e++;
        const left = c * cell, wide = Math.min(e * cell, width) - left;
        path += `M${left} ${top}h${wide}v${tall}h${-wide}z`;
        c = e;
      }
    }
    // An empty path() is not a valid clip everywhere; a zero-size one hides the whole new image just the same.
    out.push(path || "M0 0h0v0z");
  }
  return out;
}
