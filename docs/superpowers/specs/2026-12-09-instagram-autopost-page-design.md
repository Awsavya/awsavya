# Keypost: the Instagram posting page

Date: 2026-12-09. Status: approved by the owner ("make it good and simple so user can understand how it works").

## Why

AWSAVYA built AutoPostInsta (`D:\Projects\AutoPostInsta`, repo `Awsavya/AutoPostInsta`): a private web app where you type
what a post is about, AI writes the words and makes the picture, the app lays out a poster in your brand, and it posts
or schedules it to Instagram through Buffer. The owner offers it as a service: we set the app up for a business, so its
owner can type an idea and post to Instagram without making pictures or writing captions. The Instagram reels already
sell it that way, so this page is where that traffic lands.

## Decided

- **A service we set up for each business**, not a self-serve tool on the site (owner, 2026-12-09).
- **Its own page**, outside the four services and the four builds (owner, 2026-12-09). The "four" structure stays.
- **A small visual tutorial on the page** showing how the app works (owner, 2026-12-09).
- **The public name is Keypost** (owner, 2026-12-09). It reads "Keypost for Instagram". Meta's brand rules forbid
  "Insta" or "gram" in a product name, so AutoPostInsta stays the private name of the code and is not on the page.
- **Simple first** (owner, 2026-12-09): a visitor from a reel should get how it works without reading much.

## Goals

- A shop owner who taps through from a reel understands in one screen what they get and how to ask for it.
- The tutorial shows the real app's flow in four steps, so the page proves the claim instead of describing it.
- One action: Start a brief.

## Non-goals

- No sign-up, login, payments or live posting on awsavya.in.
- No change to the four services, the four builds, the home page or the nav.

## Anti-goals (a failure even if it works)

- Any claim the app doesn't back: invented clients, results, prices, posting volumes or "fully automatic" posting.
  The app needs a person to type the idea and press Publish (or pick a time).
- A generic AI-tool look: the page uses the site's own system (Archivo, grounds, FitText posters, the DONE stamp).

## The page: `/instagram`

Four sections, nothing more:

1. **Hero (Ink).** The poster word KEYPOST, the statement "Type the idea. Get the Instagram post.", one line on what
   we set up, Start a brief, and the label "Keypost for Instagram · a service we set up".
2. **Make a sample post (Silver).** The demo, below.
3. **What we set up (Paper).** Your brand on every poster; your Instagram connected through Buffer (a Professional
   account, no Facebook developer setup); a private page behind a password; AI pictures or your own photos.
4. **Questions (Silver)**, plain question and answer, also as FAQ structured data:
   - Do I still have to do anything? Yes, a little: type the idea, check the poster, press Publish or pick a time.
   - Will the AI misspell my business name? No. The poster's words are set by the app in your fonts; AI makes the picture.
   - Can I use my own photos? Yes.
   - Is it labelled as AI? The app can add Instagram's "AI info" label, and it's on by default.
   - What does it cost? It depends on your setup; we quote after the brief. No price on the page.
5. **Close (Paper).** The site's CloseRow.

SEO: indexed. Title "Keypost: Instagram posts from a typed idea — AWSAVYA". Added to the sitemap and llms.txt.
Links in: a "Set up for you" row (`KeypostBand`) at the end of Home's What we take on and under the four rows on Services (owner's pick, 2026-12-09), plus a line under "We also build" on the Applied AI and automation page.

## The demo

A demo the visitor drives (owner, 2026-12-09: "they click the button and the next thing happens", in place of the
first, scroll-driven version). The app is redrawn in code with sample data for a sample bakery, labelled as sample data,
using the app's real labels. Each step has one black button with a breathing ring; pressing it runs the next step.
Under that button hangs a yellow tag, gently bobbing: "Click here" with a pointer (on touch screens "Tap here", no
pointer) and what the press does ("AI writes the words", "AI makes the picture", "When it looks right", "Send it to
Instagram"). It goes once Publish is pressed (owner, 2026-12-09: visitors did not know they had to click). The tag is
`aria-hidden`; the button's own name is what assistive tech reads. Left, the hint ("Try it yourself: press the black
button in the app, where the yellow tag points") and the four steps, the current one marked; right, the app: the step's
panel and the poster as it builds up. Below 1024px the steps stack above the app and only the current step shows, so
the app stays in view; on a phone the panel also sits above the poster.

1. **Type.** "What should this post be about?" holds "Fresh croissants, out of the oven at 7". Press **Write it with
   AI**. The poster is still empty: your logo and button, "No image yet".
2. **Make.** The headline and caption are filled in, and the poster gets its words. Press **Make image with AI** and
   the picture appears.
3. **Check.** The checks: image ready, headline fits, 5/5 hashtags, and a number to double check. Press **Looks good**
   (the demo's own button: in the app the preview sits above Publish on one page).
4. **Post.** "Post now" picked, "AI info" label on. Press **Publish**: the button reads "Publishing…" while a bar fills
   (.72s), then "Published" and "Sent. It should be on Instagram within a minute." A phone rises in front of the app
   with the sample bakery's feed, the new post dropping in at the top ("Just now", the poster, the caption), and the
   stamp POSTED lands (owner, 2026-12-09: show it posted on the actual page, not only the word). The feed is drawn
   plainly, with no Instagram logo or look (Meta's brand rules). **Start over** sits beside the steps, never under the
   phone, and goes back to Type.

A polite live region reads each new step, and focus moves to the next black button. The device is a labelled group
(DeviceFrame's `interactive`), not an image, so its buttons reach assistive tech. Motion follows the site rules: on by
default, and with the footer's Motion Off the cards and stamp only fade, and the ring and the yellow tag hold still.

## The builder's calls

- **URL** `/instagram`, short enough to say in a reel and what people search for.
- **Reuse over new code.** The demo (`KeypostTry`) reuses the build pages' state machinery (work.css), step labels,
  DONE stamp and live-region helper; the screen is a new component under `components/instagram/`.
- **The sample poster keeps the app's real look**, yellow label and button included, because that is what the app makes.
  The rest of the page stays white, silver and ink.
- **The sample picture is drawn in code.** The croissant photo from the reel is not used until we know it is ours.
- **No "we use it for our own Instagram" line** until the owner confirms it.
- **The old "chore" section is cut** to keep the page short; the hero line already says what the app takes off you.
