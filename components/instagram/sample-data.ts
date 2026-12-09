// Sample data for the Keypost screen on /instagram. The bakery and every word of its post are SAMPLE DATA, made up
// for this site and labelled as such. The labels, checks and messages are the real app's (Awsavya/AutoPostInsta,
// web/public/index.html and app.js). Counts are computed from the sample caption, never typed.

export const kp = {
  app: "Keypost",
  step: (i: number, n: number, label: string) => `Step ${i} of ${n} · ${label}`,
  idea: {
    head: "Idea",
    label: "What should this post be about?",
    value: "Fresh croissants, out of the oven at 7",
    suggest: "Give me an idea",
    write: "Write it with AI",
  },
  words: { head: "Words", headline: "Headline", caption: "Caption" },
  image: { head: "Image", make: "Make image with AI", own: "Use my own photo" },
  // "Looks good" and "Start over" are the demo's own buttons: in the app the preview sits above Publish on one page.
  preview: { head: "Preview", next: "Looks good" },
  publish: {
    head: "Publish",
    modes: ["Schedule", "Post now", "Add to queue"],
    picked: 1,
    aiLabel: "Add Instagram’s “AI info” label",
    button: "Publish",
    busy: "Publishing…",
    done: "Published",
    sent: "Sent. It should be on Instagram within a minute.",
    again: "Start over",
  },
  // The feed the post lands in after Publish: the sample bakery's Instagram, redrawn plainly (no Instagram logo or
  // look; Meta's brand rules). SAMPLE DATA like the rest.
  feed: {
    handle: "samplebakery",
    title: "Posts",
    initials: "SB",
    when: "Just now",
    label: "The sample bakery’s Instagram, redrawn: the new post is at the top of its feed, posted just now.",
    live: "The post is now at the top of the sample bakery’s feed.",
  },
  device: "Keypost, a sample app. Press its black button to run the next step.",
  // The tutorial tag under each step's black button: "Click here" (or "Tap here" on touch), then what the press does.
  coach: { click: "Click here", tap: "Tap here", says: ["AI writes the words", "AI makes the picture", "When it looks right", "Send it to Instagram"] },
  // The poster: what the app draws for the sample bakery.
  poster: {
    audience: "Early risers",
    headline: "Croissants, fresh from the oven",
    offer: "Out of the oven at 7 every morning. Come early, they go fast.",
    logo: "Sample Bakery",
    cta: "Visit us today",
    empty: "No image yet",
  },
  caption: "Fresh croissants, out of the oven at 7. Butter, flour and an early start. Come by before they’re gone.\n\n#croissants #freshbread #bakery #breakfast #morning",
} as const;

const HASHTAG = /(?<!\w)#\w+/g;

/** The checks the app runs, for the sample post (the same tests as app.js runChecks, the ones the tutorial shows). */
export function kpChecks() {
  const hashtags = (kp.caption.match(HASHTAG) ?? []).length;
  const words = `${kp.poster.headline} ${kp.poster.offer} ${kp.caption.replace(HASHTAG, "")}`;
  const numbers = /\d/.test(words) || /[%₹$]/.test(words);
  return {
    count: `${kp.caption.length}/2200 · ${hashtags}/5 #`,
    list: [
      { kind: "ok", text: "Image ready", more: "" },
      { kind: "ok", text: "Headline fits", more: "" },
      { kind: hashtags <= 5 ? "ok" : "bad", text: `${hashtags}/5 hashtags`, more: " (Buffer’s Instagram limit)" },
      numbers
        ? { kind: "warn", text: "Contains numbers or prices", more: ": make sure every one is true" }
        : { kind: "ok", text: "No numbers or prices", more: "" },
    ],
  } as const;
}
