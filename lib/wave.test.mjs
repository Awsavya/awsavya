// Run with: npm test  (node --experimental-strip-types --test lib/*.test.mjs)
import test from "node:test";
import assert from "node:assert/strict";
import { curve, untilArrival, waveSteps } from "./wave.ts";

// A 1280 x 800 screen, pressed on the header's theme button near its top right corner.
const W = 1280, H = 800, X = 1100, Y = 36, CELL = 24;
const TOTAL = Math.ceil(W / CELL) * Math.ceil(H / CELL);
const SETTLE = curve(.2, .9, .25, 1.12); // --ease-settle
const steps = waveSteps({ width: W, height: H, x: X, y: Y, ease: untilArrival(SETTLE) });

/** The cells a step shows, as "column,row", read back from its rects (each a run of cells in one row). */
function cells(path) {
  const out = new Set();
  for (const m of path.matchAll(/M(\d+) (\d+)h(\d+)v/g)) {
    const [x, y, w] = [+m[1], +m[2], +m[3]];
    for (let c = x / CELL; c < (x + w) / CELL; c++) out.add(`${c},${y / CELL}`);
  }
  return out;
}

test("the curve is the CSS one: fixed ends, SETTLE's overshoot, and untilArrival stops at the end", () => {
  assert.equal(SETTLE(0), 0);
  assert.equal(SETTLE(1), 1);
  assert.ok(SETTLE(.7) > 1.02, "SETTLE overshoots by about 3%");
  const arrive = untilArrival(SETTLE);
  assert.ok(Math.abs(arrive(1) - 1) < 1e-6);
  for (let t = 0; t < 1; t += .01) assert.ok(arrive(t + .01) >= arrive(t) - 1e-9, `rises at ${t}`);
});

test("the first step turns the cells under the press, and only those", () => {
  const first = cells(steps[0]);
  assert.ok(first.has(`${Math.floor(X / CELL)},${Math.floor(Y / CELL)}`), "the pressed cell");
  assert.ok(first.size >= 4 && first.size <= 9, `${first.size} cells`);
  for (const k of first) {
    const [c, r] = k.split(",").map(Number);
    assert.ok(Math.hypot((c + .5) * CELL - X, (r + .5) * CELL - Y) <= CELL * 1.5, k);
  }
});

test("a cell never turns back, and the last step is the whole screen", () => {
  assert.equal(steps.length, 33);
  let before = new Set();
  steps.forEach((p, i) => {
    const now = cells(p);
    for (const k of before) assert.ok(now.has(k), `step ${i} lost ${k}`);
    before = now;
  });
  assert.equal(before.size, TOTAL);
});

test("the front starts fast and slows: half the screen by a third of the time", () => {
  assert.ok(cells(steps[11]).size > TOTAL / 2, `${cells(steps[11]).size} of ${TOTAL}`);
  assert.ok(cells(steps[24]).size > TOTAL * .9);
  assert.ok(cells(steps[24]).size < TOTAL, "the far corner is still turning");
});

test("rows overlap the next by 1px and stop at the screen's foot", () => {
  for (const m of steps[32].matchAll(/M(\d+) (\d+)h(\d+)v(\d+)/g)) {
    const [y, h] = [+m[2], +m[4]];
    assert.ok(h === CELL + 1 || y + h === H, `row at ${y} is ${h}px`);
    assert.ok(y + h <= H);
  }
});

test("a press off the screen's grid still gives a valid, empty first step", () => {
  const off = waveSteps({ width: 390, height: 844, x: -200, y: -200, ease: t => t });
  assert.equal(off[0], "M0 0h0v0z");
  assert.equal(cells(off[off.length - 1]).size, Math.ceil(390 / CELL) * Math.ceil(844 / CELL));
});
