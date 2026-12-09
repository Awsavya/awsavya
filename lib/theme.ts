import { useSyncExternalStore } from "react";
import { D } from "./ease";
import { motionOff } from "./motion";
import { curve, untilArrival, waveSteps } from "./wave";

// The theme follows the device (prefers-color-scheme) until the visitor picks Light or Dark: the header's button
// (components/chrome/ThemeButton.tsx) or the footer/menu switch. A pick spreads from the control in a pixel wave (lib/wave.ts).
// A pick is stored per browser and Auto clears it. The head script (components/chrome/HeadScript.tsx) sets
// html[data-theme] before first paint, so there is no flash; this module keeps it current after that.
export type ThemeChoice = "auto" | "light" | "dark";
const KEY = "awsavya-theme";
const EVT = "awsavya-theme";
const DEVICE = "(prefers-color-scheme: dark)";
// The browser bar takes the page's ground: --paper and --ink in app/globals.css.
const BAR = { light: "#F5F4F8", dark: "#15131C" } as const;

export function themeChoice(): ThemeChoice {
  try { const v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : "auto"; } catch { return "auto"; }
}

function resolved(choice: ThemeChoice): "light" | "dark" {
  return choice === "auto" ? (matchMedia(DEVICE).matches ? "dark" : "light") : choice;
}

/** Writes html[data-theme] and the browser bar colour, then tells canvases to repaint (components/home/GiantHero.tsx). */
function apply() {
  const t = resolved(themeChoice());
  document.documentElement.dataset.theme = t;
  for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute("content", BAR[t]);
  window.dispatchEvent(new CustomEvent(EVT));
}

/** Applies a pick live where the browser has view transitions. Pressed on a control (`from`), the new theme spreads
 *  from it in a pixel wave, 0.54s; with Motion Off the whole screen crossfades in 0.36s (chrome.css). */
export function setThemeChoice(choice: ThemeChoice, from?: Element | null) {
  try { if (choice === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, choice); } catch { /* storage blocked: lasts for this page */ }
  if (resolved(choice) === document.documentElement.dataset.theme) { apply(); return; }
  if (typeof document.startViewTransition !== "function") { apply(); return; }
  if (from && !motionOff()) { wave(from); return; }
  try { document.startViewTransition({ update: apply, types: ["theme"] }); } catch { document.startViewTransition(apply); }
}

// The wave's front runs on the house SETTLE curve (--ease-settle in app/globals.css) until it arrives, so the cells
// under the press turn on the first frame and the rest of the screen follows fast, then slows into place.
let settle: ((t: number) => number) | null = null;
let primed: { at: string; steps: string[] } | null = null;
let waves = 0;

function geometry(from: Element) {
  const r = from.getBoundingClientRect();
  return { width: window.innerWidth, height: window.innerHeight, x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
}
function stepsFor(g: ReturnType<typeof geometry>) {
  if (!settle) {
    const n = getComputedStyle(document.documentElement).getPropertyValue("--ease-settle").match(/-?\d*\.?\d+/g)?.map(Number);
    settle = n?.length === 4 ? untilArrival(curve(n[0], n[1], n[2], n[3])) : (t: number) => t;
  }
  return waveSteps({ ...g, ease: settle });
}
const keyOf = (g: ReturnType<typeof geometry>) => `${g.width}x${g.height}@${g.x},${g.y}`;
const waving = () => "themeWave" in document.documentElement.dataset;

/** The header button: flips Light and Dark. A press while the wave runs is ignored, so a double click or a held key
 *  turns the screen once per wave instead of cutting it short. */
export function flipTheme(from: Element) {
  if (waving()) return;
  setThemeChoice(document.documentElement.dataset.theme === "dark" ? "light" : "dark", from);
}

/** Builds the wave while a control is held (pointerdown), so its click only has to start it. */
export function primeThemeWave(from: Element) {
  if (motionOff() || typeof document.startViewTransition !== "function" || waving()) return;
  const g = geometry(from);
  primed = { at: keyOf(g), steps: stepsFor(g) };
}

function wave(from: Element) {
  const g = geometry(from), steps = primed?.at === keyOf(g) ? primed.steps : stepsFor(g);
  primed = null;
  // While it runs the screen is one picture (chrome.css). Colour transitions stop in the same restyle as the theme
  // change ("swap"), so the new theme is captured in its final colours and the old picture costs no restyle of the
  // whole page. A second press restarts the wave; only the latest one clears the flag.
  const root = document.documentElement, mine = ++waves;
  root.dataset.themeWave = "";
  let vt: ViewTransition;
  try { vt = document.startViewTransition(() => { root.dataset.themeWave = "swap"; apply(); }); } catch { delete root.dataset.themeWave; apply(); return; }
  const last = steps.length - 1;
  vt.ready.then(() => {
    root.animate(steps.map((d, i) => ({ clipPath: `path("${d}")`, offset: i / last, easing: "steps(1, end)" })),
      { duration: D.d3 * 1000, fill: "both", pseudoElement: "::view-transition-new(root)" });
  }).catch(() => { /* skipped: the theme is already applied */ });
  const done = () => { if (waves === mine) delete root.dataset.themeWave; };
  vt.finished.then(done, done);
}

let synced = false;
function subscribe(cb: () => void) {
  // The first subscriber (the footer's switch, always mounted) brings the browser bar in line with a stored pick.
  if (!synced) { synced = true; apply(); }
  const onChange = () => cb();
  // Auto follows the device live; another tab's pick is mirrored here.
  const onDevice = () => { if (themeChoice() === "auto") apply(); };
  const onStorage = (e: StorageEvent) => { if (e.key === KEY || e.key === null) apply(); };
  const mq = matchMedia(DEVICE);
  window.addEventListener(EVT, onChange);
  window.addEventListener("storage", onStorage);
  mq.addEventListener("change", onDevice);
  return () => { window.removeEventListener(EVT, onChange); window.removeEventListener("storage", onStorage); mq.removeEventListener("change", onDevice); };
}

export function useThemeChoice() {
  return useSyncExternalStore(subscribe, themeChoice, () => "auto" as ThemeChoice);
}

/** The theme on screen (Auto resolved from the device). The server can't know it, so it renders Light. */
export function useTheme(): "light" | "dark" {
  return useSyncExternalStore(subscribe, () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"), () => "light");
}
