export type ProjectMeta = {
  no: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  stack: string;
  slug: string;
  url?: string;
  accent: string;
  /** Tailwind classes for placeholder preview when image is missing */
  swatch: string;
  swatchInk?: string;
};

export type ProjectFull = ProjectMeta & {
  client: string;
  scope: string;
  brief: string;
  problem: string;
  approach: string[];
  outcome: { label: string; value: string }[];
  references?: { label: string; href: string }[];
};

export const projects: ProjectFull[] = [
  {
    no: "01",
    title: "Atlantis Dent",
    subtitle: "Editorial site for a dental clinic in Astana",
    year: "MMXXVI",
    role: "Design + Engineering",
    stack: "Next.js · Framer Motion · Fraunces",
    slug: "atlantis-dent",
    url: "https://atlantis-dent.vercel.app",
    accent: "Editorial minimalism · vermillion accent",
    swatch:
      "bg-[linear-gradient(135deg,#FBFAF6_0%,#FBFAF6_60%,#C44536_100%)]",
    swatchInk: "text-[#1A1A18]",
    client: "Atlantis Dent · Astana, KZ",
    scope: "Brand site · single page · booking",
    brief:
      "A family-run implantology practice asked for a website that did not look like every other clinic in the city. The brief: read like a serious magazine, not a sales page.",
    problem:
      "Dental sites in Kazakhstan are dense, blue and loud. The clinic needed authority and quiet confidence — without paying for a Webflow template that everyone else already had.",
    approach: [
      "Editorial system in Fraunces & Inter, numbered sections 00–06, italic accents, Roman numerals for the year",
      "A single restrained accent (vermillion #C44536) to mark every clickable thing",
      "Custom booking form with native validation, ready to wire to a Telegram bot",
      "Built on Next.js 14 (App Router) and deployed to Vercel in under a week",
    ],
    outcome: [
      { label: "first load", value: "143 kB" },
      { label: "time to ship", value: "6 days" },
      { label: "sections", value: "07" },
      { label: "languages", value: "RU" },
    ],
    references: [
      { label: "live site", href: "https://atlantis-dent.vercel.app" },
    ],
  },
  {
    no: "02",
    title: "FixYourFace",
    subtitle: "Looksmaxxing AI face rating, tailored for the CIS market",
    year: "MMXXVI",
    role: "Product + Engineering",
    stack: "Next.js 16 · MediaPipe · Supabase",
    slug: "fixyourface",
    url: "https://fixyourface.vercel.app",
    accent: "Aurora gradients · on-device face AI",
    swatch:
      "bg-[radial-gradient(80%_100%_at_20%_20%,#E879F9_0%,transparent_55%),radial-gradient(80%_100%_at_85%_80%,#22D3EE_0%,transparent_55%),linear-gradient(180deg,#050505,#0A0A0A)]",
    swatchInk: "text-bone",
    client: "Self-published",
    scope: "Product · web app · payments",
    brief:
      "Every looksmaxxing app on the App Store is in English and locked to iOS. The Russian-speaking internet has none. So I built one — for the web, runnable on any phone, in Russian.",
    problem:
      "Competitors charge $4–10 per scan and lock everything behind a paywall. Building a face-rating model from scratch is expensive. I needed an analyzer that runs without a server.",
    approach: [
      "MediaPipe FaceLandmarker (478 points) for free users — entirely on-device, free to run, instant",
      "Eight scoring formulas: symmetry, canthal tilt, jaw angle, FWHR, chin, lips, skin, harmony — derived from landmark geometry",
      "Freemium paywall around the breakdown and personalised plan, priced 990 ₸ — 4–5× cheaper than competitors",
      "Viral hooks: dynamic OG image per score for Telegram and Twitter previews; invite-3-friends card in Umax style",
    ],
    outcome: [
      { label: "routes", value: "14" },
      { label: "model size", value: "~ 6 MB on-device" },
      { label: "price", value: "990 ₸/mo" },
      { label: "language", value: "RU" },
    ],
    references: [
      { label: "live site", href: "https://fixyourface.vercel.app" },
    ],
  },
  {
    no: "03",
    title: "SplitMate",
    subtitle: "Telegram Mini App for splitting expenses with friends",
    year: "MMXXVI",
    role: "Design + Engineering",
    stack: "Next.js · Telegram WebApp · Telegraf",
    slug: "splitmate",
    accent: "Mobile-first glass · minimum-transfers algorithm",
    swatch:
      "bg-[radial-gradient(120%_120%_at_50%_0%,#27272A_0%,#09090B_70%)]",
    swatchInk: "text-bone",
    client: "Self-published",
    scope: "Mini-app · bot · settlement engine",
    brief:
      "Splitwise is heavy, Telegram is where the trip group-chat actually lives. SplitMate is a one-screen, three-tap settlement app that lives inside the conversation.",
    problem:
      "When five friends share a holiday, calculating who owes whom is a graph problem nobody wants to solve manually. And nobody wants to leave Telegram to do it.",
    approach: [
      "Telegram WebApp UI in glassmorphism — designed thumb-first for mobile",
      "Minimum-transfers algorithm: instead of N² IOUs, settle the group in the fewest possible payments",
      "Telegraf-based bot backend that mounts the mini-app from a single /split command",
      "Copy-to-chat summary as the closing action — the result is the Telegram message",
    ],
    outcome: [
      { label: "screens", value: "01" },
      { label: "core algorithm", value: "simplifyTransfers" },
      { label: "platform", value: "TG WebApp" },
      { label: "ship state", value: "MVP" },
    ],
  },
  {
    no: "04",
    title: "AmirFaceLab",
    subtitle: "Personal face analyzer running entirely on-device",
    year: "MMXXVI",
    role: "Engineering",
    stack: "HTML · MediaPipe · Pinokio",
    slug: "amirfacelab",
    accent: "Zero-server experiment · 9-metric breakdown",
    swatch:
      "bg-[radial-gradient(circle_at_30%_30%,#F0C843_0%,transparent_50%),linear-gradient(135deg,#1A1714,#0E0E10)]",
    swatchInk: "text-bone",
    client: "Personal · open",
    scope: "Pinokio app · single index.html",
    brief:
      "A pure-browser face analyzer with no Python, no server, no install. Drop a photo, get nine geometric measurements plus blendshapes. Lives as a Pinokio app on your own machine.",
    problem:
      "I started with Python, Gradio and DeepFace — the install took an hour and InsightFace needed MSVC. The pivot: a single HTML file with MediaPipe over CDN. Install became instant.",
    approach: [
      "FaceLandmarker @0.10.16 streamed from JSDelivr, no bundling, no build step",
      "Nine derived metrics: symmetry, canthal tilt (R/L), FWHR, jaw angle, golden ratio, lip ratio, eye spacing, chin projection, thirds — plus live blendshapes",
      "Photo / webcam / Unsplash demo as input modes, switchable in a single click",
      "Packaged as a Pinokio app — one-click launch from a local node, no virtualenv, no terminal",
    ],
    outcome: [
      { label: "deps", value: "0 npm" },
      { label: "metrics", value: "09" },
      { label: "install", value: "instant" },
      { label: "runtime", value: "browser" },
    ],
  },
];

export function getProject(slug: string): ProjectFull | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ProjectFull {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
