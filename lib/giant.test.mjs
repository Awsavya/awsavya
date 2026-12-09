// Run with: npm test  (node --experimental-strip-types --test lib/*.test.mjs)
import test from "node:test";
import assert from "node:assert/strict";
import { LOGO } from "./brand.ts";
import { lettersOf, push, settled, solve, step, topAt, widths } from "./giant.ts";

// A 1440 x 900 desktop: a 1336px column, so a cell is 32.6px at rest; the header logo's cells are 3px.
const P = 1336 / 41;
const path = { s1: 3 / P, sA: .8, sC: .4, ycap: 88, hb: 72, tT: 21, H: 7 * P };
const bottom = s => topAt(path, s) + path.H * s;
/** The scroll at which the word lands on the header logo. */
const landing = path.ycap + path.H - path.tT - path.H * path.s1;

test("the path has no jumps where its pieces meet, and ends on the header logo", () => {
  for (const s of [path.sA, path.sC]) assert.ok(Math.abs(topAt(path, s + 1e-9) - topAt(path, s - 1e-9)) < 1e-6);
  assert.equal(topAt(path, 1), path.ycap);
  assert.equal(topAt(path, path.s1), path.tT);
});

test("the word keeps its size at the top, and lands at the logo's size", () => {
  assert.equal(solve(path, 0), 1);
  assert.equal(solve(path, -40), 1); // pulled past the top
  assert.equal(solve(path, landing + 1), path.s1);
  assert.equal(solve(path, 5000), path.s1);
});

test("while it shrinks, the word's bottom edge stays where the page has scrolled it", () => {
  let prev = 1;
  for (let sy = 1; sy < landing; sy += 2.5) {
    const s = solve(path, sy);
    assert.ok(s <= prev + 1e-9, `grew at scroll ${sy}`);
    prev = s;
    if (s < 1 - 1e-9 && s > path.s1 + 1e-9) assert.ok(Math.abs(bottom(s) - (path.ycap + path.H - sy)) < 1e-3, `came loose at scroll ${sy}`);
  }
});

test("the word clears the header before it is narrow enough to pass the nav", () => {
  for (let s = path.sC; s <= 1; s += .01) assert.ok(topAt(path, s) >= path.hb - 1e-9);
});

test("letter widths always add up to the same word, and the pulled letter is the widest", () => {
  const pulls = [[0, 0, 0, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0, 0], [0, 0, .4, 1, .4, 0, 0], [1, 1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0, 1]];
  for (const f of pulls) {
    const w = widths(f);
    assert.ok(Math.abs(w.reduce((a, b) => a + b, 0) - 7) < 1e-9, `${f} sums to ${w.reduce((a, b) => a + b, 0)}`);
    assert.ok(w.every(v => v >= .55 && v <= 1.6));
  }
  const w = widths([0, 0, 1, 0, 0, 0, 0]);
  assert.equal(Math.max(...w), w[2]);
});

test("pixel push: away from the cursor, strongest about two cells out, none at strength 0", () => {
  const [x, y] = push(2, 0, .47);
  assert.ok(x > 0 && y === 0);
  assert.ok(push(-1, -1, .47).every(v => v < 0));
  let best = 0, at = 0;
  for (let r = 0; r <= 6; r += .001) { const [px] = push(r, 0, .47); if (px > best) { best = px; at = r; } }
  assert.ok(Math.abs(at - 3 / Math.SQRT2) < .002, `peak at ${at}`);
  assert.ok(Math.abs(best - .6047) < 1e-3, `peak of ${best} cells`); // what the board measured
  assert.deepEqual(push(1, 1, 0), [0, 0]);
  assert.ok(Math.hypot(...push(10, 0, .47)) < 1e-3); // ten cells out, nothing moves
});

test("springs settle on their target at any frame rate", () => {
  for (const fps of [30, 60, 144]) {
    const s = { p: 0, v: 0 };
    for (let i = 0; i < 2 * fps; i++) step(s, 1, 1 / fps);
    assert.ok(settled(s, 1), `${fps} fps: ${s.p}, ${s.v}`);
  }
});

test("the logo splits into its seven letters, with V and Y lit", () => {
  const { cells, hot } = lettersOf(LOGO.cells, 7);
  assert.deepEqual(cells.map(c => c.length), [18, 17, 15, 18, 13, 10, 18]);
  assert.deepEqual(hot, [false, false, false, false, true, true, false]);
  assert.ok(cells.flat().every(([k, r]) => k >= 0 && k < 5 && r >= 0 && r < 7));
});
