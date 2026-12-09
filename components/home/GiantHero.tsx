"use client";

import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { LOGO } from "@/lib/brand";
import { D, DRIVE, SETTLE, STAGGER, useMotionScope } from "@/lib/ease";
import { clamp01, lettersOf, push, settled, smooth, solve, step, topAt, widths, type GiantPath, type Spring } from "@/lib/giant";
import { founders } from "@/lib/site";

const { cells: LETTERS, hot: HOT } = lettersOf(LOGO.cells, 7);
/** The canvas version needs room, a mouse and Motion on. Phones, touch screens and Motion Off keep the SVG. home.css asks the same. */
const FULL = "(min-width: 760px) and (pointer: fine)";
/** Vivek under the V (letter 4), Yash under the Y (letter 5). */
const WHO = [4, 5] as const;
/** A letter's centre, as a fraction of the word's width. */
const centre = (i: number) => (i * 6 + 2.5) / LOGO.width;
/** Half the gap between neighbouring cells at rest, in cells. */
const GAP = .04;

// The intro, on the 180ms beat: the letters rise one by one, then the cells' gaps open and the dimmed letters settle,
// then the names come in. Until someone moves the mouse, one slow pass shows what the word does.
const RISE = D.d6 + D.d1, OPEN = D.d6, NAMES = D.d6 + D.d2;
const SWEEP = [2 * D.d6, 4 * D.d6 + D.d2] as const;
const INTRO = SWEEP[1] + D.d3;

/**
 * The home hero: AWSAVYA drawn giant from the header's own pixel logo (docs/superpowers/specs/2026-12-09-giant-pixel-hero-design.md).
 * The server renders it as an SVG, which phones, touch screens, Motion Off and no-JS keep. With a mouse and room, a
 * canvas takes over: near the cursor a letter widens and the cells around it are pushed away, and scrolling flies the
 * word up into the header, where it lands on the logo cell for cell. Decorative: the header link carries the name.
 */
export default function GiantHero() {
  const scope = useRef<HTMLDivElement>(null);

  useMotionScope(scope, off => {
    const root = scope.current;
    if (!root) return;
    const html = document.documentElement;
    const mq = matchMedia(FULL);
    const start = () => (!off && mq.matches && full(root)) || still(root);
    let stop = start();
    const onChange = () => { stop(); stop = start(); };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      stop();
      html.removeAttribute("data-giant");
      html.removeAttribute("data-giant-logo");
      html.style.removeProperty("--giant-bar");
    };
  });

  return (
    <div ref={scope} className="home-giant" aria-hidden="true">
      <div className="home-giant__word">
        <svg className="home-giant__svg" viewBox={`0 0 ${LOGO.width} ${LOGO.height}`} focusable="false" shapeRendering="crispEdges">
          {LETTERS.map((cells, i) => (
            <g key={i} className={HOT[i] ? "home-giant__l" : "home-giant__l home-giant__l--dim"} style={{ "--i": i } as CSSProperties}>
              {cells.map(([k, r]) => <rect key={`${k}-${r}`} x={i * 6 + k + GAP} y={r + GAP} width={1 - 2 * GAP} height={1 - 2 * GAP} />)}
            </g>
          ))}
        </svg>
      </div>
      {WHO.map((i, j) => (
        <span key={i} className="t-data home-giant__who" data-who={i} style={{ "--x": centre(i) } as CSSProperties}>{founders[j].name}</span>
      ))}
      <div className="home-giant__rule" />
    </div>
  );
}

/** The still version: the SVG stays put, and the header's paper and logo come in once the page has moved under them. */
function still(root: HTMLElement): () => void {
  const html = document.documentElement;
  const word = root.querySelector<HTMLElement>(".home-giant__word");
  const hdr = document.querySelector<HTMLElement>(".hdr");
  html.dataset.giant = "still";
  let raf = 0;
  const update = () => {
    raf = 0;
    const hh = hdr?.getBoundingClientRect().height ?? 64;
    html.style.setProperty("--giant-bar", window.scrollY > 8 ? "1" : "0");
    html.toggleAttribute("data-giant-logo", !word || word.getBoundingClientRect().bottom < hh);
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

type Layout = GiantPath & { P: number; cw: number; x0: number; lx: number; hh: number; d: number };

/** True while a view transition runs (a page change or the Theme switch). Browsers without the selector never wait. */
function transitioning(): boolean {
  try { return document.documentElement.matches(":active-view-transition"); } catch { return false; }
}

/** The canvas version. Returns null where the browser cannot draw it, and the still version takes over. */
function full(root: HTMLElement): (() => void) | null {
  const html = document.documentElement;
  const word = root.querySelector<HTMLElement>(".home-giant__word");
  const hdr = document.querySelector<HTMLElement>(".hdr");
  const logo = hdr?.querySelector<SVGSVGElement>(".hdr__logo");
  const cv = document.createElement("canvas");
  const cx = cv.getContext("2d");
  if (!word || !hdr || !logo || !cx) return null;
  const who = WHO.map(i => root.querySelector<HTMLElement>(`[data-who="${i}"]`));
  cv.className = "home-giant__px";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  html.dataset.giant = "full";

  const SE = gsap.parseEase(SETTLE), DE = gsap.parseEase(DRIVE);
  const n = LETTERS.length;
  const spring = (p: number): Spring => ({ p, v: 0 });
  const wide = LETTERS.map(() => spring(1)), lift = LETTERS.map(() => spring(0));
  const cell = LETTERS.map(cs => cs.map(() => ({ x: spring(0), y: spring(0) })));
  const ctr = Array<number>(n).fill(-1e4), om = Array<number>(n).fill(1), al = Array<number>(n).fill(1);
  const gp = Array<number>(n).fill(0), yo = Array<number>(n).fill(0), lx = Array<number>(n).fill(0);
  const ptr = { x: 0, y: 0, on: false, used: false };
  // Arriving by a page change, the intro's clock waits for the new page to open: until then the canvas's layer is
  // hidden (chrome.css, DELIVER), and the word would rise unseen.
  let t0 = performance.now(), waiting = transitioning();
  // Writes only what changed, so a still frame touches nothing.
  const cache = new Map<string, string>();
  const put = (key: string, value: string, write: (v: string) => void) => { if (cache.get(key) !== value) { cache.set(key, value); write(value); } };
  let lay: Layout | null = null, ink = "", last = 0, lastSy = NaN, dirty = true, live = true;

  const layout = () => {
    const r = word.getBoundingClientRect(), lr = logo.getBoundingClientRect();
    if (!r.width || !lr.height) return;
    // The first thing on the header's right, which the word must not cross: the nav from 1024px, else the actions.
    const right = [...hdr.querySelectorAll<HTMLElement>(".hdr__list > li, .hdr__actions > *")]
      .map(el => el.getBoundingClientRect()).filter(b => b.width > 0).reduce((m, b) => Math.min(m, b.left), Infinity);
    const P = r.width / LOGO.width, H = LOGO.height * P, ycap = r.top + window.scrollY, hh = hdr.getBoundingClientRect().height;
    const s1 = lr.height / LOGO.height / P, sA = .8;
    const sC = Math.min(sA - .05, Math.max(s1 + .05, (right - 24 - r.left) / r.width));
    const d = window.devicePixelRatio || 1, w = html.clientWidth, h = Math.min(window.innerHeight, Math.ceil(ycap + H + P));
    lay = { s1, sA, sC, ycap, hb: Math.min(ycap, hh + 8), tT: lr.top, H, P, cw: r.width, x0: r.left, lx: lr.left, hh, d };
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    cv.style.width = `${w}px`; cv.style.height = `${h}px`;
    ink = getComputedStyle(root).color;
    dirty = true;
  };

  const draw = (top: number, Ps: number, hide: boolean) => {
    if (!lay) return;
    const d = lay.d;
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.clearRect(0, 0, cv.width, cv.height);
    if (hide) return;
    cx.save();
    // The letters rise out of the baseline. Once they are up, pushed cells may cross it.
    if (yo.some(v => v > .01)) { cx.beginPath(); cx.rect(0, 0, cv.width, Math.round((top + LOGO.height * Ps) * d)); cx.clip(); }
    cx.fillStyle = ink;
    for (let i = 0; i < n; i++) {
      if (al[i] <= .002) continue;
      cx.globalAlpha = al[i];
      const w = om[i] * Ps, g = gp[i] * Ps, y0 = top + yo[i];
      // One path per letter, so cells pushed over each other never darken where they overlap.
      cx.beginPath();
      LETTERS[i].forEach(([c, r], j) => {
        const o = cell[i][j], ox = o.x.p * Ps, oy = o.y.p * Ps;
        const a = Math.round((lx[i] + c * w + g / 2 + ox) * d), b = Math.round((y0 + r * Ps + g / 2 + oy) * d);
        const a2 = Math.round((lx[i] + (c + 1) * w - g / 2 + ox) * d), b2 = Math.round((y0 + (r + 1) * Ps - g / 2 + oy) * d);
        if (a2 > a && b2 > b) cx.rect(a, b, a2 - a, b2 - b);
      });
      cx.fill();
    }
    cx.restore();
  };

  const frame = (now: number) => {
    const dt = Math.min(.05, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    const L = lay;
    if (!L) return;
    if (waiting) { if (transitioning()) t0 = now; else waiting = false; }
    const sy = window.scrollY, t = (now - t0) / 1000;
    // s: the word's size, 1 in the hero and s1 on the header logo. q: the same journey, linear in size. e: in
    // perceived size; it fades out the hover and the gaps between cells, so the word lands as the solid logo.
    const s = solve(L, sy), q = (1 - s) / (1 - L.s1), e = Math.log(s) / Math.log(L.s1), docked = q > .9999;
    const Ps = L.P * s, top = topAt(L, s), base = top + LOGO.height * Ps;
    // The header's paper and hairline come in once the word has cleared the hairline, and are all in when it lands.
    put("bar", smooth((L.hh - base) / Math.max(1, L.hh - L.tT - LOGO.height * L.P * L.s1)).toFixed(3), v => html.style.setProperty("--giant-bar", v));
    put("logo", docked ? "1" : "", v => html.toggleAttribute("data-giant-logo", v === "1"));
    put("canvas", docked ? "hidden" : "", v => { cv.style.visibility = v; });

    // The cursor; until someone moves the mouse, one slow pass instead.
    let px = 0, py = 0, amp = 0;
    if (ptr.on) { px = ptr.x; py = ptr.y; amp = 1; }
    else if (!ptr.used && t > SWEEP[0] && t < SWEEP[1]) {
      const u = (t - SWEEP[0]) / (SWEEP[1] - SWEEP[0]);
      px = L.x0 - L.cw * .12 + L.cw * 1.24 * smooth(u); py = top + 3.5 * Ps; amp = Math.sin(Math.PI * u);
    }
    const reach = amp > 0 && !docked ? amp * (1 - e) : 0;
    // Near the cursor a letter widens and comes up to full strength; the others give way, so the word keeps its width.
    const near = 1 - clamp01((Math.abs(py - (top + 3.5 * Ps)) - 3.5 * Ps - 8) / 160), sig = 6 * Ps * .95;
    const f = ctr.map(c => (reach > 0 ? Math.exp(-(((px - c) / sig) ** 2)) * near * reach : 0));
    const tw = widths(f);
    let moving = false;
    for (let i = 0; i < n; i++) {
      step(wide[i], tw[i], dt); step(lift[i], f[i], dt);
      if (!settled(wide[i], tw[i]) || !settled(lift[i], f[i])) moving = true;
    }

    // Each letter: its width, strength, the gap between its cells, and how far it still has to rise.
    const open = DE(clamp01((t - OPEN) / D.d3));
    let x = L.x0 + (L.lx - L.x0) * q;
    for (let i = 0; i < n; i++) {
      const up = clamp01(lift[i].p) * (1 - e);
      const rest = HOT[i] ? 1 : 1 - .5 * DE(clamp01((t - OPEN - STAGGER.char * i) / D.d3));
      om[i] = wide[i].p + (1 - wide[i].p) * e;
      al[i] = rest + (1 - rest) * up;
      gp[i] = 2 * GAP * open * (1 - up) * (1 - e);
      yo[i] = (1 - SE(clamp01((t - STAGGER.item * i) / RISE))) * LOGO.height * Ps * 1.15;
      lx[i] = x; ctr[i] = x + 2.5 * om[i] * Ps;
      x += (5 * om[i] + 1) * Ps;
    }

    // Pixel push: the cells near the cursor are pushed away from it, most about two cells out, and spring back.
    // Measured in cells, so it shrinks with the word, and it fades out as the word heads for the header.
    const k = .47 * reach;
    for (let i = 0; i < n; i++) {
      const w = om[i] * Ps;
      LETTERS[i].forEach(([c, r], j) => {
        const o = cell[i][j];
        const [tx, ty] = push((lx[i] + (c + .5) * w - px) / Ps, (top + yo[i] + (r + .5) * Ps - py) / Ps, k);
        step(o.x, tx, dt); step(o.y, ty, dt);
        if (!settled(o.x, tx) || !settled(o.y, ty)) moving = true;
      });
    }
    if (dirty || moving || t < INTRO || sy !== lastSy) { draw(top, Ps, docked); dirty = false; lastSy = sy; }

    // Vivek under the V, Yash under the Y, gone well before the word reaches the header.
    WHO.forEach((i, j) => {
      const el = who[j];
      if (!el) return;
      const lin = DE(clamp01((t - NAMES - STAGGER.item * j) / D.d3));
      const dx = ctr[i] - (L.x0 + centre(i) * L.cw), dy = base - (L.ycap + L.H - sy) + (1 - lin) * 8;
      put(`t${i}`, `${dx.toFixed(1)}px ${dy.toFixed(1)}px`, v => { el.style.translate = v; });
      put(`o${i}`, (lin * (1 - clamp01(q * 5))).toFixed(3), v => { el.style.opacity = v; });
    });
  };

  const onMove = (e: PointerEvent) => { if (e.pointerType === "touch") return; ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = ptr.used = true; };
  const onOut = (e: MouseEvent) => { if (!e.relatedTarget) ptr.on = false; };
  const onBlur = () => { ptr.on = false; };
  const tick = () => frame(performance.now());
  // Draw after Lenis has moved the page, so the word never trails the scroll by a frame.
  const onLenis = () => { gsap.ticker.remove(tick); gsap.ticker.add(tick); };
  const ro = new ResizeObserver(() => layout());
  // The Theme switch (lib/theme.ts) changes the ink. Repaint at once, so the switch's crossfade captures the new colour.
  const onTheme = () => { ink = getComputedStyle(root).color; dirty = true; tick(); };

  layout();
  ro.observe(word);
  window.addEventListener("resize", layout);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("mouseout", onOut);
  window.addEventListener("blur", onBlur);
  window.addEventListener("awsavya-lenis", onLenis);
  window.addEventListener("awsavya-theme", onTheme);
  document.fonts.ready.then(() => { if (live) layout(); }); // the header's labels set where the nav starts
  gsap.ticker.add(tick);
  tick();

  return () => {
    live = false;
    gsap.ticker.remove(tick);
    ro.disconnect();
    window.removeEventListener("resize", layout);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("mouseout", onOut);
    window.removeEventListener("blur", onBlur);
    window.removeEventListener("awsavya-lenis", onLenis);
    window.removeEventListener("awsavya-theme", onTheme);
    cv.remove();
    for (const el of who) if (el) { el.style.translate = ""; el.style.opacity = ""; }
  };
}
