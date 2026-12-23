// All visible copy and content data. Product facts come from each project's own repository (checked
// December 2026: vyom027/TripSplit, gosaiyash/Build2Buzz, vyom027/Har-ERP-Backend, gosaiyash/QuicklyCart),
// in modest wording. Re-check the repository before changing a project's stack or states.
export type Ground = "paper" | "silver" | "ink";
export type ProjectSlug = "tripsplit" | "build2buzz" | "har-apparels" | "quicklycart";
export type ServiceSlug = "mobile-apps" | "websites-and-web-platforms" | "custom-software" | "applied-ai-and-automation";

export const site = {
  name: "AWSAVYA",
  email: "hello@awsavya.in",
  // Confirmed by the owners, December 2026. The number is public on purpose: it is how people order a kankotri.
  whatsapp: { number: "918849721477", display: "+91 88497 21477" },
  instagram: { handle: "@awsavya.in", url: "https://www.instagram.com/awsavya.in/" },
  // Confirmed by the owners, December 2026. City only: we publish no street address, here or in the structured data.
  city: { name: "Ahmedabad", region: "Gujarat", country: "IN" },
  // Fixed, as on the classic site: canonicals, sitemap and structured data always name the production address,
  // whatever environment the build runs in (previews included).
  url: "https://www.awsavya.in",
  updated: "2026-12-23", // sitemap lastModified: the day this edition went live. Bump it when pages change.
  title: "AWSAVYA — mobile apps, websites, custom software and applied AI",
  // The definitional sentence: kept under 160 characters so search results show it whole.
  description: "AWSAVYA is Vivek and Yash’s two-person studio in Ahmedabad. We design and build mobile apps, websites, custom software, and applied AI and automation.",
  alternateName: ["awsavya.in"], // Google's site-name docs: the lowercase domain as the last alternate
  // Official profiles only, each one linking back to the site. Add LinkedIn and others when they exist.
  sameAs: ["https://github.com/Awsavya", "https://www.instagram.com/awsavya.in/"],
} as const;

/** A WhatsApp chat with us, with the first message already typed. */
export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
export const reach = {
  whatsapp: "WhatsApp", instagram: "Instagram", whatsappUs: "WhatsApp us",
  hello: "Hello AWSAVYA, I found you on your website.",
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Kankotri", href: "/kankotri" },
  { label: "About", href: "/about" },
] as const;
export const cta = { label: "Start a brief", href: "/contact" } as const;

export type Founder = { name: string; initial: string; role: string; note: string | null };
export const founders: readonly Founder[] = [
  { name: "Vivek", initial: "V", role: "Co-founder", note: null }, // note: founder-written paragraph; null = section hidden
  { name: "Yash", initial: "Y", role: "Co-founder", note: null },
];

export type ProjectState = { key: string; label: string; line: string };
export type StackItem = { name: string; usedFor: string };
/** A real screenshot in public/work, filled with sample data only: never a real person, factory or order. */
export type Shot = { src: string; width: number; height: number; alt: string; caption: string; phone?: { src: string; width: number; height: number } }; // phone: shown below 640px
export type Project = {
  slug: ProjectSlug; name: string; label: "Built project"; platform: string; frame: "android" | "browser";
  // Set only where the owners have confirmed the build is in real use (Har Apparels: in use at the plant, confirmed
  // December 2026). Say "in use" and nothing more: no factory name, no user numbers, and never "client".
  inUse: "In use" | null;
  lineupGround: Ground; endWord: string; oneLine: string; caption: string; question: string; tangle: string;
  states: readonly ProjectState[]; stack: readonly StackItem[]; services: readonly ServiceSlug[];
  offer?: { label: string; href: string }; // the page for people who want something like this build
  repo?: string; // public code, linked only once the owners have read it through and agreed to show it
  real?: { note: string; shots: readonly Shot[] };
};

// Har Apparels leads: it is the one in real use. The first build gets the full-screen poster on Home.
export const projects: readonly Project[] = [
  {
    slug: "har-apparels", name: "Har Apparels", label: "Built project", platform: "App and website · Flutter, Django", frame: "android", inUse: "In use",
    lineupGround: "silver", endWord: "Tracked",
    oneLine: "Factory software in use at a denim manufacturing plant, as a Flutter app and a Django website. It follows the fabric from the rolls that arrive to the pieces each worker makes, and what they’re paid.",
    caption: "Factory software in use at a denim manufacturing plant: a Flutter app and a Django website. Built project.",
    question: "Where is this lot?",
    tangle: "In a garment factory, the fabric that arrives, the metres cut and the pieces each worker makes are easy to lose track of in paper registers, and wages are worked out from them. Har Apparels keeps all of it in one system, on the website and in the app, and each worker can see their own entries.",
    states: [
      { key: "inward", label: "Inward", line: "Fabric arrives on a challan and is logged roll by roll, in metres." },
      { key: "cutting", label: "Cutting", line: "A cutting job card records the rolls and metres used, the size ratio and deductions such as damage and wastage." },
      { key: "production", label: "Production", line: "Each worker’s work is entered by operation: the pieces made and the rate per piece." },
      { key: "payments", label: "Payments", line: "Wages follow from the work entries, with payments, receipts and reports as PDF or Excel." },
    ],
    stack: [
      { name: "Flutter (Dart)", usedFor: "The Android app and the website’s screens." },
      { name: "Django and HTMX", usedFor: "The server behind both, and the website’s first version." },
      { name: "Django REST Framework, JWT", usedFor: "The API the app signs in to and works through." },
      { name: "SQLite", usedFor: "The factory’s records." },
      { name: "PDF and Excel export", usedFor: "Reports, ledgers and payment receipts." },
    ],
    services: ["mobile-apps", "websites-and-web-platforms", "custom-software"],
    offer: { label: "Want garment factory software like this?", href: "/garment-factory-software" },
    real: {
      note: "Screenshots of the website itself, filled with sample data. The factory’s own records aren’t shown.",
      shots: [
        { src: "/work/har-production.webp", width: 1600, height: 1000, phone: { src: "/work/har-production-phone.webp", width: 960, height: 956 }, caption: "The production board: each lot, each stitching operation, who did it, the pieces and the rate.", alt: "Har Apparels’ production board with sample lots: a column for each stitching operation, and in each cell the colour, the karigar, the pieces made and the rate per piece." },
        { src: "/work/har-ledger.webp", width: 1600, height: 1000, phone: { src: "/work/har-ledger-phone.webp", width: 960, height: 1476 }, caption: "One worker’s ledger: what they’ve earned, what they’ve been paid and what’s still due.", alt: "Har Apparels’ ledger for a sample worker: opening balance, earned, paid and ending balance, above the worker’s dated entries." },
      ],
    },
  },
  {
    slug: "tripsplit", name: "TripSplit", label: "Built project", platform: "Android · offline-first", frame: "android", inUse: null,
    lineupGround: "ink", endWord: "Settled",
    oneLine: "An Android app that splits a group’s expenses, keeps working offline, and reduces what the group owes to fewer transfers.",
    caption: "Android, offline-first group expenses. Built project.",
    question: "Who owes whom?",
    tangle: "On a trip, one person pays for fuel and another for dinner, and the totals end up in a chat thread. Group expense apps often want everyone signed up first, and a network. TripSplit lets people join from a link without a mandatory account, and keeps working offline.",
    states: [
      { key: "expenses", label: "Expenses", line: "Each expense is saved on the phone first, so adding one works offline." },
      { key: "balances", label: "Balances", line: "TripSplit works out what each person is owed or owes." },
      { key: "transfers", label: "Transfers", line: "It reduces the group’s debts to fewer transfers, and syncs the group when the phone is back online." },
    ],
    stack: [
      { name: "Kotlin", usedFor: "The app itself." },
      { name: "Jetpack Compose", usedFor: "The interface." },
      { name: "Room (SQLite)", usedFor: "Keeps the group’s data on the phone, so it works offline." },
      { name: "Firebase Firestore", usedFor: "Syncs the group between phones." },
      { name: "Coroutines", usedFor: "Background work, off the main thread." },
    ],
    services: ["mobile-apps"],
    repo: "https://github.com/vyom027/TripSplit",
  },
  {
    slug: "build2buzz", name: "Build2Buzz", label: "Built project", platform: "Local AI app · Python", frame: "browser", inUse: null,
    lineupGround: "paper", endWord: "Grounded",
    oneLine: "A local app that drafts LinkedIn posts about a project from its README and what it sees in the live demo, for a person to approve before anything is posted.",
    caption: "Drafts LinkedIn posts from a project’s README and live demo, for a person to approve. Built project.",
    question: "What is this post based on?",
    tangle: "AI writing tools can describe features that don’t exist, because nothing ties the text to the product. Build2Buzz collects the evidence first: what the README documents and what the live demo shows. The draft keeps a link to the evidence it used, and a person approves it before it’s posted.",
    states: [
      { key: "facts", label: "Repo facts", line: "Facts are read from the project’s README." },
      { key: "observed", label: "Demo seen", line: "A headless browser opens the live demo and records what it actually sees." },
      { key: "draft", label: "Draft", line: "An AI model writes the draft from that evidence, and the draft keeps a link to each item it used." },
      { key: "review", label: "Review", line: "A person reviews the draft beside its evidence, within a character limit, and approves it before it’s posted." },
    ],
    stack: [
      { name: "Python", usedFor: "The app, which runs on your own computer." },
      { name: "FastAPI and Jinja2", usedFor: "The review screen, opened in the browser." },
      { name: "Playwright (Chromium)", usedFor: "Opens the live demo and records what it sees." },
      { name: "AI models (OpenAI, Anthropic, Gemini or a local model)", usedFor: "Write the draft from the collected evidence." },
      { name: "LinkedIn REST API", usedFor: "Publishes a post once it’s approved." },
    ],
    services: ["applied-ai-and-automation"],
    repo: "https://github.com/gosaiyash/Build2Buzz",
    real: {
      note: "A screenshot of the app itself, shown without colour. It’s drafting a post about Build2Buzz from Build2Buzz’s own README.",
      shots: [
        { src: "/work/build2buzz-editor.webp", width: 1600, height: 752, caption: "The review screen: the draft on the left, and the README sections it used on the right.", alt: "Build2Buzz’s post editor: a LinkedIn draft beside a Supporting evidence list naming two README sections, above buttons to save, validate and approve the post." },
      ],
    },
  },
  {
    slug: "quicklycart", name: "QuicklyCart", label: "Built project", platform: "Web platform · Django", frame: "browser", inUse: null,
    lineupGround: "ink", endWord: "Delivered",
    oneLine: "A local commerce platform where customers, stores, riders and admins each see the same order from their side.",
    caption: "Local commerce for customers, stores and delivery riders. Built project.",
    question: "Where is my order?",
    tangle: "A local order passes through a customer, a store and a rider, with an admin keeping the platform running. If each works from a different channel, nobody is sure what state the order is in. QuicklyCart keeps one order that all four see, each from their own portal.",
    states: [
      { key: "placed", label: "Placed", line: "The customer places the order." },
      { key: "store", label: "At store", line: "The store prepares it and marks it ready for delivery." },
      { key: "rider", label: "With rider", line: "A rider approved by the admin accepts it and picks it up." },
      { key: "delivered", label: "Delivered", line: "The rider confirms delivery." },
    ],
    stack: [
      { name: "Django (Python)", usedFor: "The platform and its four portals." },
      { name: "SQLite", usedFor: "Orders, stores and products." },
      { name: "Django templates and JavaScript", usedFor: "The four portals’ screens." },
      { name: "JSON endpoints", usedFor: "Cart and order updates without reloading the page." },
      { name: "Email one-time codes", usedFor: "Confirm a new account’s email address." },
    ],
    services: ["websites-and-web-platforms", "custom-software"],
    real: {
      note: "Screenshots of the platform itself, filled with sample data.",
      shots: [
        { src: "/work/quicklycart-shop.webp", width: 1600, height: 1000, caption: "The customer’s side: browse by category and add to the cart.", alt: "QuicklyCart’s shop: a row of categories above a grid of sample groceries, each with a price and Add to Cart and Buy Now buttons." },
        { src: "/work/quicklycart-store.webp", width: 1600, height: 1000, caption: "The store’s side: every order, and the state it’s in.", alt: "QuicklyCart’s seller panel: a table of sample orders with the customer, the items and a status menu for each." },
      ],
    },
  },
];
export const projectBySlug = (slug: string) => projects.find(p => p.slug === slug);
export const nextProject = (slug: ProjectSlug) => projects[(projects.findIndex(p => p.slug === slug) + 1) % projects.length];

export type Service = {
  slug: ServiceSlug; name: string; short: string; lede: string; lines: readonly string[]; // lines = H1 poster split (all a1)
  questions: readonly [string, string, string]; proof: readonly ProjectSlug[]; thisSite: boolean;
  // What people type into Google for this work (checked December 2026), and where we are. searchLine shows above the H1.
  searchTitle: string; searchLine: string;
  metaDescription: string; // search snippet, 160 characters or fewer, names AWSAVYA
  stack: readonly { name: string; usedFor: string; where: string }[]; also: readonly string[]; formChip: string;
  more?: { label: string; href: string }; // a page of ours that belongs under "We also build"
};
export const services: readonly Service[] = [
  {
    slug: "mobile-apps", name: "Mobile apps", lines: ["Mobile apps"],
    short: "Mobile apps for people away from a desk: on a trip with patchy coverage, or in a factory.",
    lede: "We build mobile apps for people who use them away from a desk. Both of our mobile builds were made for that: one for group trips, in Kotlin, and one in use at a garment factory, in Flutter.",
    questions: ["Does it have to work offline?", "Who installs it: your team, or the public?", "Android only, or iPhone too?"],
    proof: ["tripsplit", "har-apparels"], thisSite: false,
    stack: [
      { name: "Kotlin and Jetpack Compose", usedFor: "A native Android app", where: "TripSplit" },
      { name: "Room", usedFor: "Data kept on the phone", where: "TripSplit" },
      { name: "Firebase Firestore", usedFor: "Sync between phones", where: "TripSplit" },
      { name: "Flutter (Dart)", usedFor: "An app from one cross-platform codebase", where: "Har Apparels" },
      { name: "Django REST Framework", usedFor: "The API the app talks to", where: "Har Apparels" },
    ],
    also: ["Apps for Android and iPhone from one Flutter codebase", "Installable web apps (PWAs)", "Offline-first apps that sync when they can"],
    formChip: "Mobile app",
    searchTitle: "Mobile App Development in Ahmedabad | AWSAVYA", searchLine: "Mobile app development in Ahmedabad",
    metaDescription: "AWSAVYA builds mobile apps in Ahmedabad, in Kotlin or Flutter, for people who use them away from a desk. Backed by our own TripSplit and Har Apparels.",
  },
  {
    slug: "websites-and-web-platforms", name: "Websites and web platforms", lines: ["Websites and", "web platforms"],
    short: "Websites that say plainly what you do, and platforms where several kinds of user share one system.",
    lede: "A website has one job: make clear what you do and get the right people in touch. A platform has a harder one: several kinds of user, one system, nothing contradicting itself.",
    questions: ["Who are the different people who’ll log in, and what does each need to see?", "What should a visitor do before they leave?", "Who updates the content after launch?"],
    proof: ["quicklycart", "har-apparels"], thisSite: true,
    stack: [
      { name: "Django", usedFor: "Platforms with several kinds of user", where: "QuicklyCart, Har Apparels" },
      { name: "HTMX", usedFor: "Page updates without a full reload", where: "Har Apparels" },
      { name: "Email one-time codes", usedFor: "Sign-up checks", where: "QuicklyCart" },
      { name: "Next.js and GSAP", usedFor: "This site and its motion", where: "This website" },
    ],
    also: ["Company and product websites", "Web platforms with several kinds of user", "Accessible, fast pages"],
    formChip: "Website or web platform",
    searchTitle: "Website Design in Ahmedabad | AWSAVYA", searchLine: "Website design in Ahmedabad",
    metaDescription: "AWSAVYA designs and builds websites in Ahmedabad that say plainly what you do, and web platforms where several kinds of user share one system.",
  },
  {
    slug: "custom-software", name: "Custom software", lines: ["Custom", "software"],
    short: "Software shaped around how one operation actually runs.",
    lede: "Off-the-shelf tools make you work their way. Custom software follows the way your operation already runs, and records each step where it happens.",
    questions: ["What runs this today: paper, a spreadsheet or another tool?", "Who enters the data, and who needs to read it?", "What has to happen at the end of a shift, a day or a month?"],
    proof: ["har-apparels", "quicklycart"], thisSite: false,
    stack: [
      { name: "Flutter and Django", usedFor: "A factory’s records, as an app and a website", where: "Har Apparels" },
      { name: "Django", usedFor: "Order handling for several stores", where: "QuicklyCart" },
      { name: "PDF and Excel export", usedFor: "Reports, ledgers and payment receipts", where: "Har Apparels" },
    ],
    also: ["Operations dashboards", "Client portals", "Internal tools", "API integrations"],
    more: { label: "Garment factory software, from rolls to wages", href: "/garment-factory-software" },
    formChip: "Custom software",
    searchTitle: "Custom Software Development in Ahmedabad | AWSAVYA", searchLine: "Custom software development in Ahmedabad",
    metaDescription: "AWSAVYA builds custom software in Ahmedabad, shaped around how one operation actually runs. Backed by Har Apparels and QuicklyCart.",
  },
  {
    slug: "applied-ai-and-automation", name: "Applied AI and automation", lines: ["Applied AI and", "automation"],
    short: "AI that writes from evidence, and automations that take repeat work off people.",
    lede: "We use AI where its output can be checked. Build2Buzz drafts from a project’s README and what it sees in a live demo, and a person approves the draft before it’s posted.",
    questions: ["What should the AI be allowed to say, and where does it get that from?", "Who checks the output before it goes anywhere?", "Which repeat task takes the most hours each week?"],
    proof: ["build2buzz"], thisSite: false,
    stack: [
      { name: "Python", usedFor: "The app", where: "Build2Buzz" },
      { name: "Playwright", usedFor: "Reading a live demo", where: "Build2Buzz" },
      { name: "AI models (OpenAI, Anthropic, Gemini or local)", usedFor: "Drafting from collected evidence", where: "Build2Buzz" },
      { name: "FastAPI and Jinja2", usedFor: "The review screen", where: "Build2Buzz" },
    ],
    also: ["Assistants that answer from your own documents", "Search across your documents", "Workflow automation between the tools you already use", "Webhooks and scheduled jobs"],
    more: { label: "Keypost: Instagram posts from a typed idea", href: "/instagram" },
    formChip: "AI or automation",
    searchTitle: "AI Automation in Ahmedabad | AWSAVYA", searchLine: "AI automation in Ahmedabad",
    metaDescription: "AI automation from AWSAVYA, in Ahmedabad: AI whose output can be checked, and automations that take repeat work off people. Backed by Build2Buzz.",
  },
];
export const serviceBySlug = (slug: string) => services.find(s => s.slug === slug);
export const nextService = (slug: ServiceSlug) => services[(services.findIndex(s => s.slug === slug) + 1) % services.length];

export const home = {
  // The promise leads; the lede is the definitional sentence (what we build, who we are), so it stays on the page.
  h1Lines: ["Send us the messy version.", "We’ll build the version that settles it."],
  lede: "We’re Vivek and Yash, a two-person studio in Ahmedabad. We design and build mobile apps, websites, custom software, and applied AI and automation.",
  // The hero's second link, beside Start a brief: the proof, one step away.
  buildsLink: "See the four builds",
  lineupTitle: "Four builds. All ours.",
  lineupStatement: "No client logos yet. These are four products we designed and built ourselves, and one is in use at a denim manufacturing plant. They’re redrawn here in code with sample data.",
  lineupMore: "How each one works",
  moreBuildsTitle: "Three more builds",
  takeOnTitle: "What we take on.", takeOnMore: "All four services",
  vyStatement: "Two of these letters write the code.",
  vyBody: "Vivek and Yash. You talk to the two people who design and build it.", vyLink: "About us",
} as const;

export const work = {
  h1: "Four builds.",
  statement: "Factory software, a trip app, an AI drafting app and a commerce platform. Designed and built by us, shown with sample data.",
  label: "Built project · not client work",
  facts: { platform: "Platform", stack: "Stack", builtBy: "Built by", status: "Status", code: "Code" },
  repoLink: "Read it on GitHub", realTitle: "The real thing.",
  builtBy: "Vivek and Yash", status: "Built project · not client work",
  statesTitle: (endWord: string) => `How it gets to ${endWord.toLowerCase()}`,
  tryTitle: {
    tripsplit: "Settle a sample trip", build2buzz: "Drop a source", "har-apparels": "Log a sample lot", quicklycart: "Move a sample order",
  } satisfies Record<ProjectSlug, string>,
  tryNote: "Sample data. A simplified version of the idea, not the app’s production code.",
  builtWithTitle: "Stack",
  real: "What’s real here: the product, its stack and the way it works. What isn’t: the names, numbers and orders in the previews. They’re sample data, redrawn in code.",
  screenNote: "Interface redrawn in code for this site. Not a screenshot. Sample data.",
  next: "Next build", proofLink: (name: string) => `See how ${name} works`,
} as const;

// Keypost, the Instagram posting app we set up for a business (docs/superpowers/specs/2026-12-09-instagram-autopost-page-design.md).
// Every fact comes from the app's own code (Awsavya/AutoPostInsta, web/public): its steps, labels, checks and status
// messages. AutoPostInsta is the code's private name only: Meta's brand rules keep "Insta" and "gram" out of product names.
// The app needs a person to type the idea and press Publish or pick a time: never say it posts by itself.
export const keypost = {
  name: "Keypost",
  label: "Keypost for Instagram · a service we set up",
  statement: "Type the idea. Get the Instagram post.",
  lede: "We set Keypost up for your business. You type one line about the post. It writes the words, makes the picture, puts both on a poster in your brand and posts it to your Instagram, now or at a time you pick.",
  howLink: "Try a sample post",
  // The way in from Home (under What we take on) and Services (under the four rows).
  bandKey: "Set up for you",
  bandLine: "Type the idea. Get the Instagram post. An app we set up for your business.",
  // The demo: the visitor presses the app's black button to run each step (components/instagram/KeypostTry.tsx).
  howTitle: "Make a sample post.",
  tryHint: "Try it yourself: press the black button in the app, where the yellow tag points. Each press runs the next step.",
  tryDone: "That’s a whole post, idea to Instagram. Press Start over to run it again.",
  states: [
    { key: "type", label: "Type", line: "Type one line about the post. Stuck? It suggests three ideas." },
    { key: "make", label: "Make", line: "AI writes the headline and the caption, and makes the picture. Or use your own photo." },
    { key: "check", label: "Check", line: "See the finished poster in your brand and change any word. Checks catch a long headline, too many hashtags or a number to double check." },
    { key: "post", label: "Post", line: "Post now or pick a time. It goes to your Instagram." },
  ],
  endWord: "Posted",
  screenNote: "The app and the feed, redrawn in code for this site. Not screenshots. Sample data.",
  setupTitle: "What we set up for you.",
  setup: [
    { title: "Your brand on every post.", body: "Your logo, colours and button go on every poster, so each post looks like yours." },
    { title: "Your Instagram, connected.", body: "Keypost posts through Buffer, a posting service. You need an Instagram Professional account. There’s no Facebook developer setup." },
    { title: "A private page for you.", body: "Keypost runs on its own web page, behind a password. Open it in any browser." },
    { title: "AI pictures, or your photos.", body: "Let AI make the picture, or upload a photo you took." },
  ],
  faqTitle: "Questions about Keypost.",
  faq: [
    { q: "Do I still have to do anything?", a: "Yes, a little. You type the idea, check the poster, and press Publish or pick a time. Nothing goes out without you." },
    { q: "Will the AI misspell my business name?", a: "No. The words on the poster are set by the app, in your fonts. AI only makes the picture." },
    { q: "Can I use my own photos?", a: "Yes. Upload a photo instead of making one with AI." },
    { q: "Is it labelled as AI?", a: "Keypost can add Instagram’s “AI info” label to each post, and it’s on by default." },
    { q: "What does it cost?", a: "It depends on what we set up for you. Send a brief and we’ll quote." },
  ],
} as const;

// Video kankotris (/kankotri): wedding invitations made as short videos. The clips in public/kankotri are cut from our
// own films. The family agreed to their names being shown and nothing else, so no clip, still or line of copy here may
// show their date, family names, venue, address or phone numbers. "From ₹1,999" is the owners' price (December 2026).
// Never promise a delivery time: it is agreed per order.
export const kankotri = {
  name: "Kankotri",
  label: "Kankotri video maker in Ahmedabad",
  statement: "Your kankotri, as a video.",
  gujarati: "તમારી કંકોત્રી, હવે વીડિયોમાં.",
  lede: "Your names, your family and your dates, in Gujarati and English, set to music and ready to send on WhatsApp.",
  price: "From ₹1,999", priceFrom: 1999,
  order: "Order on WhatsApp", designsLink: "See the designs",
  message: "Hello AWSAVYA, I’d like a video kankotri for a wedding.",
  messageFor: (design: string) => `Hello AWSAVYA, I’d like a video kankotri for a wedding. I like the ${design} design.`,
  // The way in from Home (its first screen, and under What we take on) and Services.
  homeLink: "Wedding kankotris",
  bandKey: "For weddings",
  bandLine: "Your kankotri as a video, in Gujarati and English, ready to send on WhatsApp. From ₹1,999.",
  play: "Play", pause: "Pause", orderThis: "Order this one",
  designsTitle: "Pick a design.",
  // The first one leads the page; the others follow under designsTitle.
  designs: [
    { slug: "haveli-toran", name: "Haveli Toran", tag: null, line: "A sandstone arch under a marigold toran, where the words write themselves in.", alt: "Video: a carved sandstone arch hung with marigold garlands and brass bells. Ganesha appears, then the names Drashti and Parth write themselves in." },
    { slug: "card-3d", name: "3D card", tag: "Made for a real wedding", line: "Ganesha is drawn line by line, then the card opens and its pages turn in one continuous shot.", alt: "Video: gold light draws Ganesha on a cream card, then the names Drashti weds Parth appear on its cover." },
    { slug: "navy-gold", name: "Navy and gold", tag: null, line: "A white arch between navy curtains, with gold mandalas and the couple.", alt: "Video: a white arch on a navy ground with gold mandalas. Ganesha appears, then the names Drashti and Parth above a drawn bride and groom." },
    { slug: "mandir-bells", name: "Mandir Bells", tag: null, line: "Red velvet, brass temple bells and a carved ivory frame. Each page turns as the bell rings.", alt: "Video: a carved ivory frame with a lotus on red velvet, under brass bells. Ganesha and a prayer appear inside it." },
    { slug: "resham-scroll", name: "Resham Scroll", tag: null, line: "A maroon silk scroll that unrolls one page at a time.", alt: "Video: a maroon silk scroll unrolls inside a cream arch and shows a golden Ganesha and a prayer." },
  ],
  designsNote: "These are the openings, without sound. The names are shown with the family’s permission; their date, family and venue are left out.",
  getTitle: "What you get.",
  get: [
    { title: "Every line of your card.", body: "Names, family, each ceremony with its date and time, and the venue." },
    { title: "Gujarati and English.", body: "Both on the same kankotri, so everyone you invite can read it." },
    { title: "Made for a phone.", body: "An upright video of under a minute that fills the screen, for WhatsApp chats and status." },
    { title: "Set to music.", body: "The pages turn in time with it." },
    { title: "Checked by you first.", body: "You read every name, date and time before we make the final video." },
  ],
  howTitle: "How to order.",
  how: [
    { title: "Pick a design.", body: "Message us on WhatsApp with the one you like and your wedding date. We’ll tell you the exact price and when it will be ready." },
    { title: "Send your card.", body: "A photo of the printed kankotri is enough. No printed card? Type the details in the chat." },
    { title: "Check it, then share it.", body: "You check the text first. Then we send you the finished video." },
  ],
  faqTitle: "Questions about kankotris.",
  faq: [
    { q: "What does it cost?", a: "From ₹1,999. Tell us the design you like and we’ll give you the exact price before we start." },
    { q: "How long does it take?", a: "It depends on the design. Send us your wedding date and we’ll agree a delivery date before we start." },
    { q: "Where are you?", a: "In Ahmedabad, Gujarat. We make digital kankotris to order on WhatsApp: you send your card there, check the text there and get the finished video there." },
    { q: "Can I get a PDF as well?", a: "Yes. Ask for it when you order." },
    { q: "Can you work from our printed card?", a: "Yes. Send a photo of it on WhatsApp and we’ll take the wording from there. You check it before we make the video." },
    { q: "Will you show our kankotri to other people?", a: "Only if you say yes, and only the parts you agree to." },
  ],
  closeTitle: "Wedding coming up?",
  closeBody: "Message us the date and the design you like.",
} as const;
export type KankotriDesign = (typeof kankotri.designs)[number];

// Garment factory software (/garment-factory-software): custom software for a garment factory, with Har Apparels as the
// proof. Every fact about Har Apparels comes from its code (vyom027/Har-ERP-Backend, checked December 2026). It is one
// built project in use at one plant: never a client, and never a finished product with a price. It has no GST billing
// and no Tally link, so the page says so. The two pictures are its real screens, filled with sample data.
export const garment = {
  name: "Garment factory software", h1Lines: ["Garment factory", "software"],
  label: "For denim and garment factories",
  statement: "From the roll that arrives to the wage you pay.",
  lede: "We build software around the way your factory runs. We’ve done it once already: Har Apparels, our own build, is in use at a denim manufacturing plant.",
  ask: "WhatsApp us", seeLink: "See what it tracks",
  message: "Hello AWSAVYA, I’d like software for my garment factory.",
  boardCaption: "A real screen from Har Apparels, with sample data: each lot, each operation, who did it, the pieces and the rate.",
  // The way in from Home (under What we take on) and Services (under the four rows).
  bandKey: "For factories",
  bandLine: "Fabric rolls, cutting job cards, lots and karigar wages in one place, built around how your factory runs.",
  tracksTitle: "What it keeps track of.",
  tracksNote: "This is what Har Apparels does today. Yours would follow your own steps.",
  tracks: [
    { title: "Fabric, roll by roll.", body: "Each roll is logged from its challan, in metres. When it’s cut, the metres used come off, so you can see what’s left on every roll." },
    { title: "Cutting job cards.", body: "Rolls, layers and size ratio go in. Pieces per size and metres per piece come out, with damage and wastage taken off. You can print the card." },
    { title: "Lots that match the cut.", body: "Each lot is checked against its job card. If the pieces are short or over, it says by how many." },
    { title: "Piece-rate work.", body: "Each karigar’s work goes in by lot and operation: pieces made and the rate per piece." },
    { title: "Stitching cost.", body: "Every operation adds up on the lot, so you see the total and the cost per piece." },
    { title: "Reports to keep.", body: "Production, wages and lot costs download as Excel. Ledgers and payment receipts are PDFs." },
  ],
  wagesTitle: "What do we owe this karigar?",
  wages: "Pieces times rate, minus what you’ve already paid. The ledger shows both, day by day, and can be sent on WhatsApp or saved as a PDF.",
  wagesOwn: "Each karigar can sign in with a mobile number and PIN to see their own work and payments. In the app, their screens can be switched to Gujarati or Hindi.",
  wagesCaption: "A real screen from Har Apparels, with sample data: one worker’s earnings, payments and balance.",
  startTitle: "How we’d start.",
  start: [
    { title: "Show us the register.", body: "Send a photo of the register, job card or Excel sheet you use today. WhatsApp is fine." },
    { title: "Agree the steps.", body: "We write down what your factory needs recorded, who enters it and who reads it. Then we quote." },
    { title: "Try it as we build.", body: "The work comes in milestones. Each one ends with working software you can open and try." },
  ],
  faqTitle: "Questions about factory software.",
  faq: [
    { q: "Is this ready-made software?", a: "No. We build it around one factory at a time. We’ve already built the fabric, cutting, piece-rate and payment steps once, in Har Apparels, so we know the work." },
    { q: "What does it cost?", a: "It depends on the steps you want recorded and who will use it. Show us how it runs today and we’ll quote before we start." },
    { q: "Does it do GST bills or work with Tally?", a: "Har Apparels doesn’t. It keeps the factory floor’s records, not the accounts. If you need either one, tell us at the start so it’s part of the quote." },
    { q: "Does it work on a phone?", a: "Yes. Har Apparels is an Android app and a website, and both show the same records." },
    { q: "We don’t make jeans. Can you still help?", a: "Yes, if your work runs from fabric to cutting to stitching by the piece. Where your steps are different, the software follows yours." },
    { q: "Where are you?", a: "In Ahmedabad, Gujarat. Wherever your factory is, you can send a brief or message us on WhatsApp. You talk to the two people who build it." },
  ],
} as const;

export const servicesPage = {
  h1Lines: ["What we", "take on."],
  statement: "Four kinds of work. Each one is backed by something we built.",
  stackLabel: "Typical stack",
  crossTitle: "Which build shows what.",
  crossCaption: "Which of our builds shows each kind of work",
  crossLegend: "A bar means the build is that kind of work. A dash means it isn’t that kind of product.",
  crossEmpty: "Not that kind of product", thisWebsite: "This website",
  askTitle: "What we’d ask first.", proof: "Proof", stackTitle: "Typical stack", alsoTitle: "We also build", next: "Next service",
} as const;

export const about = {
  lead: "There’s a V and a Y in AWSAVYA.", h1: "Vivek and Yash", smallLine: "AWSA··A",
  // Published by the owners on the classic site (classic-site-final: components/AnimatedSite.tsx).
  meaning: "AWSAVYA brings together Apps, Web, Software, Artificial Intelligence and Automation. The V and Y in the name stand for the founders, Vivek and Yash.",
  howTitle: "How we work.",
  how: [
    { title: "You talk to the people who write the code.", body: "No account managers in between. The two of us scope it, design it and build it." },
    { title: "Scope comes in milestones.", body: "Each milestone ends with working software you can open and try." },
    { title: "Code your team can keep.", body: "Typed, readable code, and the notes to run it." },
    { title: "A documented handover.", body: "You get the project’s code and documentation, under the terms of the project agreement." },
  ],
  wontTitle: "What we won’t do.",
  wont: ["Show logos of clients we don’t have.", "Put a number on this site we can’t back up.", "Ship an AI feature that can’t show where its answer came from."],
  phasesTitle: "How a first project usually runs.", ownWordsTitle: "In our own words.",
  // Plain answers for people and answer engines. Every answer repeats facts stated elsewhere on the site.
  faqTitle: "Questions about AWSAVYA.",
  faq: [
    { q: "What is AWSAVYA?", a: "AWSAVYA is a two-person software studio run by Vivek and Yash. We design and build mobile apps, websites and web platforms, custom software, and applied AI and automation." },
    { q: "Where is AWSAVYA based?", a: "In Ahmedabad, Gujarat, India. Wherever you are, you can send a brief, write to hello@awsavya.in or message us on WhatsApp." },
    { q: "What does the name AWSAVYA mean?", a: "AWSAVYA brings together Apps, Web, Software, Artificial Intelligence and Automation. The V and Y in the name stand for the founders, Vivek and Yash." },
    { q: "Who will I work with?", a: "Vivek and Yash. You talk to the two people who scope, design and build the work, with no account managers in between." },
    { q: "What has AWSAVYA built?", a: "Four products of our own: Har Apparels, factory software in use at a denim manufacturing plant, as a Flutter app and a Django website; TripSplit, an offline-first Android app for group expenses; Build2Buzz, an AI app that drafts LinkedIn posts from a project’s README and live demo for a person to approve; and QuicklyCart, a local commerce web platform. They are built projects, not client work, and the previews on this site use sample data." },
    { q: "How long does a first project take?", a: "As an indicative estimate: an architecture sprint of about 1–2 weeks, then a focused MVP of about 3–6 weeks. Larger products take about 8–12 weeks or longer. Schedules are confirmed after scoping." },
    { q: "How do I start a project with AWSAVYA?", a: "Send a brief from the contact page, write to hello@awsavya.in, or message us on WhatsApp. One of us replies." },
  ],
} as const;
export const phases = [
  { label: "Architecture sprint", duration: "About 1–2 weeks", summary: "A feasibility check, an interactive prototype and a plan, before full development starts." },
  { label: "Focused MVP", duration: "About 3–6 weeks", summary: "The core features of a mobile app, web platform or internal tool, ready to launch." },
  { label: "Larger product", duration: "About 8–12 weeks or longer", summary: "Bigger products, several systems working together, or feature sprints shaped to scope." },
] as const;
export const timelineDisclaimer = "Timelines are indicative estimates based on typical sprint velocity. The final schedule depends on scope, third-party integrations, complexity, feedback cadence, and client dependencies. Project schedules are confirmed after scoping.";

export const contact = {
  h1Lines: ["Start a", "brief."],
  statement: "Tell us how it works today and what has to work at the end. One of us replies from hello@awsavya.in.",
  aside: "We’re in Ahmedabad, Gujarat. Prefer email? Write to hello@awsavya.in. We read every brief ourselves.",
  // Each step restates a fact published elsewhere (this statement, phases[0], about.how): change them together.
  nextTitle: "What happens next",
  next: [
    "One of us reads your brief and replies from hello@awsavya.in.",
    "A first project usually starts with an architecture sprint of about 1–2 weeks: a feasibility check, an interactive prototype and a plan.",
    "At handover you get the project’s code and documentation, under the terms of the project agreement.",
  ],
  reachTitle: "Or message us",
  privacyLead: "We use what you send only to reply and to scope the work.", privacyLink: "How we handle it",
  name: "Your name", email: "Email", kind: "What kind of work?",
  chips: ["Mobile app", "Website or web platform", "Custom software", "AI or automation", "Not sure yet"],
  today: "How does it work today?", todayHint: "Warts and all: the spreadsheet, the paper, the group chat…",
  end: "What has to work at the end?", endHint: "Optional.",
  submit: "Send brief", sending: "Sending…", rail: ["Draft", "Sending", "Sent"], sentWord: "Sent",
  sent: "Sent. We’ll reply from hello@awsavya.in.", notSent: "Not sent", fallback: "Write to hello@awsavya.in instead.",
  again: "Send another brief",
  // Shown when a brief can't go. Every one ends with the email address, so there is always a way forward.
  failures: {
    unconfigured: "Not sent. Email delivery isn’t set up on this site yet. Write to hello@awsavya.in and we’ll pick it up there.",
    tooFast: "Not sent. Please take a moment and try again.",
    blocked: "Not sent. Our spam filter stopped it. Write to hello@awsavya.in instead.",
    limited: "Not sent. Too many tries from this connection. Wait a while, or write to hello@awsavya.in.",
    undelivered: "Not sent. We couldn’t deliver it. Write to hello@awsavya.in instead.",
  },
  errors: {
    name: "Add your name (at least 2 characters).",
    email: "Add an email we can reply to.",
    today: "Tell us a little about how it works today (at least 10 characters).",
  },
} as const;

export const notFound = {
  lines: ["Nothing to", "deliver."], sr: "Nothing to deliver.",
  statement: "There’s no page at this address. These letters won’t settle either.",
  home: "Take me home", work: "See the four builds",
} as const;

export const closeRow = {
  title: "Send us the messy version.",
  body: "The workaround that runs it today is enough to start.",
  button: "Start a brief",
} as const;

export const footer = {
  signoff: (year: number) => `Built by Vivek and Yash in Ahmedabad. © ${year} AWSAVYA.`,
  end: "End of page",
  motion: { legend: "Motion", on: "On", off: "Off", offNote: "Motion off. Everything’s already settled.", onNote: "Motion on." },
  theme: {
    legend: "Theme", auto: "Auto", light: "Light", dark: "Dark", toggle: "Dark theme",
    notes: { auto: "Theme follows your device.", light: "Light theme on.", dark: "Dark theme on." },
  },
  menuNote: "Built by Vivek and Yash.",
  privacy: "Privacy",
} as const;

// Matches what the site actually does: the brief form's fields, sent from the browser to Web3Forms and on to
// the Gmail inbox (components/pages/BriefForm.tsx), email to hello@awsavya.in hosted at NevTan, messages people
// send us on WhatsApp and Instagram (the site only links to both and loads nothing from either), two
// localStorage keys (the Motion and Theme choices) and one sessionStorage key (an unsent brief draft). Update this
// if any of those change, including when briefs move off Gmail.
export const privacy = {
  h1: "Privacy.",
  statement: "We use what you send us to reply, to scope the work and to do it. Nothing else.",
  updated: "Last updated December 2026",
  shortTitle: "The short version.",
  short: [
    "No advertising cookies, analytics trackers or social pixels.",
    "We never sell, rent or broker your details.",
    "What you send is used only to reply, and to scope and do the work you asked about.",
    "Ask us any time to correct or delete it.",
  ],
  detailTitle: "In detail.",
  detail: [
    { title: "What we collect", body: ["Only what you type into the brief form, or send us by email, WhatsApp or Instagram. The form asks for your name, your email, the kind of work, how it works today and what has to work at the end.", "For a kankotri, you send us what goes on it: names, family, dates, times, the venue and any phone numbers you want printed. We use them only to make your kankotri.", "We don’t ask for payment details, government IDs or your location."] },
    { title: "How we use it", body: ["To reply, to scope and estimate the work, and to follow up on the conversation you started. We won’t add you to a newsletter without asking first."] },
    { title: "How it reaches us", body: ["When you press Send, your browser sends the brief over HTTPS to Web3Forms, a form-delivery service, which emails it to us. Nothing goes through our own server.", "Briefs arrive in our Gmail inbox, so Google stores them for us. Emails you write to hello@awsavya.in arrive at NevTan, our email provider, which stores them for us.", "Our WhatsApp and Instagram links open those apps. What you send there goes through Meta, under its own privacy policy, and we see your number or your profile as anyone you message does. This site loads nothing from either."] },
    { title: "Cookies and storage", body: ["This site sets no cookies. Three things are kept in your browser, and none of them is sent to us: your Motion On/Off choice, your Light or Dark theme choice, and a brief you’ve started but not sent, so it’s still there if you visit another page first. The unsent brief is cleared when you send it or close the tab."] },
    { title: "Logs", body: ["Like most websites, our hosting provider keeps standard access logs (time, page, browser and IP address) for security and to stop abuse. When you send a brief, Web3Forms also receives your IP address, as any website you connect to does, and uses it to stop spam."] },
    { title: "How long we keep it", body: ["Only as long as we need it to discuss your project, or while we work together. If a brief doesn’t turn into a project, we keep it only as long as it takes to reply.", "We show a kankotri we made for you to other people only if you say yes, and only the parts you agree to."] },
    { title: "Your choices", body: ["You can ask for a copy of what we hold about you, ask us to correct it, ask us to delete it, or ask us to stop writing to you."] },
  ],
  askTitle: "Questions",
  ask: "Write to hello@awsavya.in about any of this, including a request to delete your details.",
} as const;

// Titles shown as written (absolute), without the " · AWSAVYA" suffix. Brand first, except Kankotri, which leads with
// what people type into Google, like each service's searchTitle. Descriptions stay under 160 characters.
export const pageMeta = {
  work: { title: "AWSAVYA work: four built projects", absolute: true, description: "Har Apparels, TripSplit, Build2Buzz and QuicklyCart: factory software, a trip app, an AI drafting app and a commerce platform, built by AWSAVYA." },
  services: { title: "AWSAVYA services: apps, websites, software and AI", absolute: true, description: "AWSAVYA builds mobile apps, websites and web platforms, custom software, and applied AI and automation. Each one is backed by something we built." },
  about: { title: "About AWSAVYA: Vivek and Yash’s software studio", absolute: true, description: "AWSAVYA is Vivek and Yash’s two-person software studio in Ahmedabad. What the name means, how we work, and answers to common questions." },
  contact: { title: "Contact AWSAVYA: start a brief", absolute: true, description: "AWSAVYA is a software studio in Ahmedabad. Tell us how it works today and what has to work at the end, or write to hello@awsavya.in." },
  kankotri: { title: "Gujarati Kankotri Video Maker, from ₹1,999 | AWSAVYA", absolute: true, description: "Your wedding kankotri as a video, made in Ahmedabad, in Gujarati and English, set to music. Five designs, from ₹1,999. Order on WhatsApp." },
  garment: { title: "Garment Factory Software: Cutting to Karigar Wages | AWSAVYA", absolute: true, description: "Custom software for garment and denim factories: fabric rolls, cutting job cards, lots and karigar piece-rate wages in one place. By AWSAVYA, Ahmedabad." },
  keypost: { title: "Keypost: Instagram posts from a typed idea — AWSAVYA", absolute: true, description: "Keypost, set up by AWSAVYA: type one line, and it writes the words, makes the picture and posts it to your Instagram, now or at a time you pick." },
  privacy: { title: "Privacy", description: "What AWSAVYA collects when you send a brief, how it’s used and delivered, and how to have it corrected or deleted." },
} as const;
