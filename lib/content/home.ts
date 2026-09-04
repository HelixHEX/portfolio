export const heroLines = "I build the software.\nAnd the brand around it.";

export const heroIntro =
  "I'm Elias — an engineer and creative director in the San Francisco Bay Area. I make apps, websites, and brands for people building something real. Usually all three at once.";

export const industries = [
  "Coffee & hospitality",
  "Real estate",
  "Trades & services",
  "Creative studios",
  "Early-stage startups",
  "Community brands",
  "Automotive culture",
];

export const capabilities = [
  {
    title: "Apps people actually use",
    body: "I build full products from scratch — the screens you tap, the logic underneath, and the servers that keep it running. No template, no handoff, no missing pieces.",
    proof: "Astracollab and myresume.guru are both mine, end to end.",
  },
  {
    title: "Websites that earn their keep",
    body: "A site should make the phone ring. I design and build for the way customers actually decide: fast to load, obvious to navigate, easy to trust.",
    proof: "Shipped for electricians, realtors, and early-stage founders.",
  },
  {
    title: "Brands with a point of view",
    body: "Through The Next Creatives, I handle the part most engineers skip — the look, the voice, the photography, the reason someone remembers you.",
    proof: "Creative direction, brand systems, and the camera work too.",
  },
];

/**
 * Featured work described the way you'd explain it to a friend, not a
 * recruiter — what it is, who it's for, and what changed.
 */
export const featured = [
  {
    slug: "astracollab",
    label: "Product · Founder",
    title: "Astracollab",
    what: "A single place where a small team's files, chats, and projects live together — instead of scattered across five different apps.",
    result:
      "Now runs the day-to-day of multiple businesses across four industries.",
  },
  {
    slug: "myresume-guru",
    label: "Product · Founder",
    title: "myresume.guru",
    what: "Paste in your resume and it tells you, in plain English, exactly what's holding it back — then helps you fix it.",
    result: "Built after 250+ rejections. It's the answer to why I got in.",
  },
  {
    slug: "clutch-coffee-club",
    label: "Brand · Co-founder",
    title: "Clutch Coffee Club",
    what: "A community brand where car culture meets coffee, rooted in my family's coffee-farm story.",
    result: "People drive out on Sunday mornings for it. That's the metric.",
  },
] as const;

export const stats = [
  { value: 4, suffix: "", label: "Industries built for" },
  { value: 2, suffix: "", label: "Products founded" },
  { value: 250, suffix: "+", label: "Rejections before the first yes" },
  { value: 100, suffix: "%", label: "Built and shipped by me" },
];
