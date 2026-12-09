# AWSAVYA website

The AWSAVYA site (www.awsavya.in): a run of light, typographic posters. Each one starts unresolved and settles, the way the four products take a messy situation to a clear end state.

This edition replaced the classic site in November 2026. The classic site is kept in git history at the tag `classic-site-final`.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
```

Pages: `/`, `/work`, `/work/[slug]` (four builds), `/services`, `/services/[slug]` (four services), `/about`, `/contact`, `/privacy`, plus the 404. Generated: `/sitemap.xml`, `/robots.txt`, `/opengraph-image` (the share card), `/icon.png`, `/apple-icon.png`.

| Script | What it checks |
|---|---|
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |
| `npm test` | `lib/settle.ts` maths: the hero seeds, the TripSplit sample, balance invariants. `lib/giant.ts`: the home hero's scroll path, widths, push and springs (`node --experimental-strip-types --test`) |
| `npm run check:rules` | House rules in `app/`, `components/`, `lib/`: banned imports, eases, durations, words, styles (`scripts/check-rules.mjs`) |
| `npm run build` | Production build; check route sizes in the output |

## Stack

- **Next.js 16.4.6** App Router, **React 19.3** (`<ViewTransition>` page transitions, no config).
- **GSAP 3.15** core + **CustomEase** (two house curves).
- **Lenis 1.3** smooth wheel scrolling on fine pointers with motion on. Its package CSS is not imported; the four rules it needs are in `app/styles/chrome.css`.
- Fonts via `next/font/google` only: **Archivo** variable (wdth 62–125, wght 100–900) for every word, **Martian Mono** variable for live data only. About 126 KB in total.
- No 3D or animation-library dependencies beyond GSAP and Lenis; `check:rules` bans importing `three`, `@react-three/*` and `motion/react`.

## Where things live

- `lib/site.ts`: every visible string and all content data, including the privacy policy. Product facts come only from the classic site's `lib/site.ts` and `lib/project-studies.ts` (tag `classic-site-final`), in modest wording.
- `app/globals.css`: reset, `:root` tokens, `[data-ground]` maps (light and dark), focus, selection, the Motion Off rule. `app/styles/chrome.css`: shared classes. `home.css`, `work.css`, `pages.css`: unit styles (`home-`, `work-`, `pg-` prefixes).
- `components/chrome/*`: header, menu, footer, motion and theme toggles, page transition, fitted type, DONE stamp, bar buttons and links, close row.
- `lib/motion.ts` (Motion preference), `lib/theme.ts` (Theme preference), `lib/ease.ts` (curves, durations, `useMotionScope`), `lib/fit.ts` (measured poster fitting), `lib/settle.ts` (settle-up maths), `lib/giant.ts` (the home hero's giant pixel logo).

## Motion rules

- **On by default, on every device.** Motion is never gated on the operating system's reduced-motion setting. The one opt-out is the **Motion: On | Off** toggle in the footer and the menu. It applies live (no reload) and is remembered per browser (`localStorage["awsavya-motion"]`), restored before first paint by the head script.
- **Motion Off** (`html[data-motion="off"]`): opacity fades (0.18s) and colour changes only. Nothing moves, no physics, no scroll scrubs or pins, no floods, no smooth scrolling. Every end state and all content stay visible.
- Two curves only: **SETTLE** `cubic-bezier(.2,.9,.25,1.12)` for arriving, **DRIVE** `cubic-bezier(.66,0,.12,1)` for travelling (GSAP names `"settle"` / `"drive"`). Five durations only: 0.18, 0.36, 0.54, 0.72, 1.08s.
- Every animated component runs its setup through `useMotionScope(ref, off => …)`, which reverts and re-runs when the toggle changes.
- Page transitions (**DELIVER**, 0.72s): every internal link is a `DeliverLink`. The clicked link's foot becomes a line in the link's own colour that runs out to both screen edges and splits; the new page opens between the two halves while the old page dims. A click on a project name also flies the name into the next page's H1 (`DeliverLink morph`). Arriving home, the giant logo rises once the page has opened. Back/forward and Motion Off use a 0.18s crossfade. Browsers without View Transitions navigate instantly.

## Theme

- **Follows the device by default.** The header's theme button (a pixel half-disc next to Start a brief) flips Light and Dark in one press; the **Theme: Auto | Light | Dark** switch in the footer and the menu also offers Auto. A Light or Dark choice is remembered per browser (`localStorage["awsavya-theme"]`; Auto clears it), restored before first paint by the head script. Switching spreads the new theme from the control pressed in a pixel wave of 24px cells (0.54s, `lib/wave.ts`); with Motion Off the whole screen crossfades in 0.36s instead.
- Dark is `html[data-theme="dark"]` in `app/globals.css`. Each ground keeps its role with dark values: Paper becomes Ink, Silver becomes Ink 2, Ink sinks to Night, and the stamp turns paper. A section built only from the ground tokens (`--bg`, `--fg`, `--fg-2`, `--hair`, `--line`, `--accent`, `--focus`, `--btn-bg`, `--btn-fg`) needs no dark rules of its own.
- The sample app screens inside the drawn devices stay light in both themes, as a real phone's would.

## Poster fitting

Poster words are sized from advances measured in Archivo (wght 860, wdth 62), so `font-size = k × 100cqi` is exact at every width with no measuring after hydration. Two-line posters share one size; a line indented to the A4 column gets 55% of the measure.

| Poster | Lines (indent) | k |
|---|---|---|
| Services H1 | "What we" (a1) / "take on." (a4) | .1641 |
| Contact H1 | "Start a" (a1) / "brief." (a4) | .2378 |
| 404 | "Nothing to" (a1) / "deliver." (a4) | .1630, × 0.9 |
| Mobile apps | one line | .1989 |
| Websites and web platforms | "Websites and" / "web platforms" | .1575 |
| Custom software | "Custom" / "software" | .2420 |
| Applied AI and automation | "Applied AI and" / "automation" | .1731 |
| VIVEK / YASH | two lines, a1 | .4483 (capped) |
| Project names | single line | .98 / advance |

A word missing from `POSTER_ADV` in `lib/fit.ts` falls back to a conservative estimate and warns in development; measure it and add it.

## Contact form

The visitor's browser sends each brief straight to Web3Forms (`components/pages/BriefForm.tsx`), which emails it to the address the access key was created for. Web3Forms' free plan refuses calls from a server (HTTP 403, "Pro plan is required"), and its access key is public by design, so there is no API route. The contact page reads `WEB3FORMS_ACCESS_KEY` when the site is built and hands it to the form. Never hard-code the key or commit a real `.env`.

- Without the key the form says **Not sent** with the email address and never shows success. Success (and the one ink flood on the site) happens only when Web3Forms answers `success: true`.
- Spam controls before sending: a hidden honeypot field (`hp_field`; anything in it stops the send) and a 3-second minimum time on the form, measured with `performance.now()` so a skewed device clock never blocks a real brief. Web3Forms adds its own spam filter and per-IP limit (HTTP 429 shows "Too many tries"). If spam becomes a problem, Web3Forms supports hCaptcha.
- Every failure message ends with the email address, and the visitor's text is kept. The form posts with `method="post"`, so a submit before hydration never puts fields in the URL; without JavaScript the button is hidden and the email is the way in.
- Changing the key in Vercel needs a redeploy, because the key is read at build time.

## Logo

The AWSAVYA logo is a pixel wordmark: each letter on a 5 x 7 grid, V and Y (Vivek and Yash) solid, the other letters grey. The grid lives in `lib/brand.ts`; the header draws it in the current text colour (`components/chrome/Logo.tsx`) and the share card draws it too. Ready-made files are in `public/brand/`:

- `awsavya-logo.svg` / `.png`: for light backgrounds (transparent PNG, 2460 x 420).
- `awsavya-logo-light.svg` / `.png`: for dark backgrounds.
- `awsavya-icon.svg` / `.png`: white VY on a black tile (app icon, 1024 px).
- `awsavya-mark.svg` / `.png` and `-light`: the VY mark alone, transparent.

The favicons (`app/icon.png`, `app/apple-icon.png`, `public/favicon*.png`, `public/favicon.ico`) are drawn on whole pixels so they stay sharp at 16 and 32 px.

## SEO and sharing

- Every page sets its own canonical URL and share text through `pageMetadata()` in `lib/meta.ts`. The base address is fixed to `https://www.awsavya.in` in `lib/site.ts` (as on the classic site), so previews and local builds still name the production address.
- `app/layout.tsx` adds Organization structured data built only from `lib/site.ts`. `app/privacy/page.tsx` adds a breadcrumb.
- `app/opengraph-image.tsx` draws the share card for every route.
- `next.config.ts` sends security headers (HSTS, frame, referrer, permissions), redirects `awsavya.in` to `www.awsavya.in`, and redirects old URLs (`/animated/*` and the previous service slugs).
- The privacy policy (`privacy` in `lib/site.ts`) describes exactly what the site does today: the brief form's fields, browser-to-Web3Forms delivery to the Gmail inbox and what is kept in the browser (the Motion and Theme choices in `localStorage`, an unsent brief in `sessionStorage`). Update it when any of those change.

## Deploy (Vercel)

1. The Vercel project builds this repository's root with the default Next.js settings. No `vercel.json` is needed.
2. In the project's **Settings → Environment Variables** (not the separate "Environments" page), add `WEB3FORMS_ACCESS_KEY` for Production and Preview. Web3Forms delivers briefs to the email address the key was created for. Without the key, the contact form says "Not sent" and points people to the email address. A `NEXT_PUBLIC_SITE_URL` variable, if one exists, is no longer read.
3. Check the preview deployment first, including sending a real brief, then promote it to production.
4. Domains and DNS: use the exact records Vercel shows for `awsavya.in` and `www.awsavya.in`. Don't remove MX or unrelated TXT records; they may carry email or verification.

## Honesty rules

- The four products are labelled **Built project**: designed and built by Vivek and Yash, not client work.
- Every product interface on the site is redrawn in code with **sample data**, and says so. A number appears only if it is counted (four builds, two founders) or computed live from sample data.
- No invented clients, testimonials, metrics, logos, bios or availability claims.
