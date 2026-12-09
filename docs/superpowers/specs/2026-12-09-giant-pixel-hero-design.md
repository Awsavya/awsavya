# Home hero: the giant pixel logo

Date: 2026-12-09. Status: approved by the owner on the mockup board ("Build with push on").

## Why

The owner wants a home hero that shows the studio is good at motion, reacts to the cursor, and is calm enough
to show clients. They picked the board "Giant type · the pixel logo" in the canvas artifact
https://claude.ai/artifact/H9ozMXRdipVnuPhV422sp7 (file `project/Giant.dc.html`), with Pixel push on.
It replaces the "Settle up" hero (`components/home/SettleHero.tsx`).

## What it does

- AWSAVYA is drawn edge to edge across the content column from the real pixel logo (`lib/brand.ts`).
  V and Y are solid, the other letters half strength, with "Vivek" and "Yash" under V and Y.
- The letters rise in one by one, then the gaps between the cells open and the dimmed letters settle to half strength.
- Near the cursor a letter widens and comes up to full strength, the others narrow so the word keeps its width,
  and the cells around the cursor are pushed away and spring back. Until someone moves the mouse, one slow
  pass shows this.
- Scrolling shrinks the word up into the header, where it lands on the header logo cell for cell. The header's
  paper and hairline fade in once the word has cleared the hairline.
- The headline, lede and button stay as they are today: server rendered, never animated (they are the page's LCP).
  The board's second link, "See the four builds", joins the button.

## Goals, non-goals, anti-goals

- Goal: match the approved board's motion closely: same springs, push strength and scroll path.
- Goal: no layout shift, no effect on LCP, nothing hidden if JavaScript fails.
- Non-goal: copying the board's mock header, button styles or type sizes. The site's own components stay.
- Anti-goal: a hero that depends on the cursor. Phones and touch screens get a complete still version.

## Approaches

1. **One fixed canvas, a port of the board (chosen).** About 110 cells, one filled path per letter per frame,
   springs per letter and per cell. Exactly what the owner approved, and cheap to draw.
2. Per-cell SVG elements moved with transforms. No canvas, but 110 style writes per frame during the push, and
   harder to land pixel-exact on the header logo. Rejected.
3. WebGL. Far more than a 7 x 5 grid needs, and three.js is banned here. Rejected.

## Modes

- **Full** (JavaScript on, Motion on, 760px and wider, fine pointer): the canvas draws everything above.
- **Still** (phones, touch screens, Motion off): a server-rendered SVG of the word. On phones with Motion on, the
  letters rise once in CSS. The header logo appears once the word has scrolled under the header.
- **No JavaScript, or JavaScript failed**: the same SVG, static, with the normal header.

CSS picks the mode at first paint with the same test the component uses, so the word is never drawn twice.

## Decided with the owner

- Pixel push is always on. The site has no switch for it.
- From 760 to 1023px the header nav is hidden, so the word clears `.hdr__actions` there instead of the nav.

## Builder's calls (flag any to change)

- Touch tablets get the still version. Touch scrolling runs off the main thread, so a canvas that follows the
  scroll would lag behind the page. Desktops scroll through Lenis, which keeps the word in step.
- The intro's timings are snapped to the site's 180ms beat (`lib/ease.ts`), so they are a little different from the board.
- The canvas lives on `document.body`, above the sticky header (z-index 60), and only on the home page.
- The header's paper and hairline are drawn by `.hdr::before` while the hero is on the page, so the word can pass
  the hairline before they fade in.
- Removed with SettleHero: `hero-geometry.ts`, `seeds.ts`, `useLetterPhysics.ts`, its styles and its copy keys.
  `lib/settle.ts` stays, because the done stamp, the 404 and V × Y use it.
- The path and spring maths live in `lib/giant.ts`, with tests in `lib/giant.test.mjs`.
