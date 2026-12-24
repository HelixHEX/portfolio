export const studio = {
  name: "The Next Creatives",
  short: "TNC",
  founded: "2025",
  location: "San Francisco",
  pitch:
    "A studio where the people designing it are the people building it. Brands, websites, and products made by one team that can do both.",
  ethos: [
    {
      title: "Ideas that get made",
      body: "We stay with an idea from the first sketch through launch, shaping it into something clear, useful, and ready to meet the world.",
    },
    {
      title: "The details you feel",
      body: "From the first impression to the smallest moment of use, each detail should feel considered and make the whole experience easier to trust.",
    },
    {
      title: "We speak your industry",
      body: "We learn the people, pressures, and ambitions behind a business before deciding what the work should say and do.",
    },
  ],
  services: [
    "Logos, brand identity, and art direction",
    "Websites and apps, designed and built",
    "Campaign and content direction",
    "Photography and visual work",
  ],
  process: [
    {
      step: "01",
      title: "Listen",
      body: "Who are you actually talking to, and what has to happen for this to be worth it? We start there, not with colors.",
    },
    {
      step: "02",
      title: "Decide",
      body: "We pick a direction and show you what it looks like — real screens, real words, not vague mood boards.",
    },
    {
      step: "03",
      title: "Build",
      body: "You see working versions early and often, so nothing is a surprise at the end.",
    },
    {
      step: "04",
      title: "Hand over",
      body: "You get something you can actually run and grow, not a thing you have to call us about every time.",
    },
  ],
} as const;

export type ServiceOffer = {
  slug: string;
  title: string;
  priceNote: string;
  summary: string;
  includes: string[];
  idealFor: string;
};

export const services: ServiceOffer[] = [
  {
    slug: "product-build",
    title: "Build my app",
    priceNote: "Project based",
    summary:
      "You have an idea for something people would use. I build the whole thing — the app itself, the accounts, the payments, the part customers never see.",
    includes: [
      "Working out what to build first, and what can wait",
      "Every screen designed and built",
      "Sign-ups, logins, and your data handled safely",
      "Launched, live, and yours to keep",
    ],
    idealFor:
      "Founders who need a real product people can sign up for — not a clickable demo.",
  },
  {
    slug: "brand-system",
    title: "Give me a brand",
    priceNote: "Studio package",
    summary:
      "The logo, the colors, the way you sound, and the photos that go with it. Everything that makes people remember you instead of the other option.",
    includes: [
      "Figuring out what you actually stand for",
      "Logo, colors, and typefaces",
      "Templates you can reuse yourself",
      "Photography and launch visuals",
    ],
    idealFor: "Businesses that are good at what they do and don't look it yet.",
  },
  {
    slug: "site-rebuild",
    title: "Fix my website",
    priceNote: "Fixed or phased",
    summary:
      "Your current site is slow, dated, or built on a template that fights you. I replace it with one that loads fast and turns visitors into customers.",
    includes: [
      "Sorting out what your site should actually say",
      "Looks right on every phone and laptop",
      "Loads fast and shows up on Google",
      "Easy ways for people to contact you",
    ],
    idealFor:
      "Local businesses whose website should earn trust in about five seconds.",
  },
  {
    slug: "retainer",
    title: "Keep me on call",
    priceNote: "Monthly",
    summary:
      "An ongoing arrangement where I handle whatever comes up — new pages, new features, campaigns — without you hiring someone full-time.",
    includes: [
      "You go to the front of the queue",
      "Design and build hours, however you need them",
      "Quick turnarounds without long meetings",
      "A check-in each quarter on where things are heading",
    ],
    idealFor:
      "Teams that need a senior pair of hands but aren't ready to hire yet.",
  },
];

export type WritingPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  href: string;
  topics: string[];
};

export const writing: WritingPost[] = [
  {
    slug: "zero-leetcode",
    title: "Zero LeetCode. 250+ rejections. Still made it into tech.",
    date: "2024-10-04",
    excerpt:
      "When traditional interviews weren't the path, shipping full-stack products and filtering for better interview processes was.",
    href: "https://www.linkedin.com/posts/eliaswambugu_zero-leetcode-questions-studied-yes-you-activity-7247788077866229761-bsm1",
    topics: ["Career", "Founder"],
  },
  {
    slug: "astracollab-origin",
    title: "Why I built Astracollab after running a marketing agency",
    date: "2026-03-12",
    excerpt:
      "Tool sprawl was the tax. Astracollab puts files, communication, and execution in one place for small teams.",
    href: "https://www.linkedin.com/posts/eliaswambugu_i-built-astracollab-after-running-a-marketing-activity-7437800703139565568-J4DM",
    topics: ["Product", "Astracollab"],
  },
  {
    slug: "internship-chronicles",
    title: "Internship Chronicles: Balancing Projects and Career Growth",
    date: "2024-04-10",
    excerpt:
      "Reflections on internship life, projects, and what growth looked like in practice.",
    href: "https://eliaswambugu.medium.com/",
    topics: ["Career"],
  },
  {
    slug: "instagram-clone",
    title: "Another Instagram Clone?",
    date: "2022-12-13",
    excerpt:
      "Exploring GraphQL and React Native as a stack for modern mobile product work.",
    href: "https://eliaswambugu.medium.com/another-instagram-clone-9b93c3d4b494",
    topics: ["Engineering"],
  },
  {
    slug: "art-of-creativity",
    title: "The Art of Creativity",
    date: "2022-05-08",
    excerpt:
      "Notes on creativity as practice—bridging artistic instinct and technical craft.",
    href: "https://eliaswambugu.medium.com/",
    topics: ["Creativity"],
  },
  {
    slug: "react-appwrite-auth",
    title: "User authentication with React.js and Appwrite",
    date: "2020-05-22",
    excerpt:
      "A practical walkthrough for wiring auth with React and Appwrite.",
    href: "https://eliaswambugu.medium.com/",
    topics: ["Engineering"],
  },
];

export type TimelineItem = {
  year: string;
  title: string;
  org: string;
  detail: string;
};

export const timeline: TimelineItem[] = [
  {
    year: "Earlier",
    title: "Frontend / Software Engineer",
    org: "Sasa · Tech Tree Root",
    detail: "Product engineering across frontend and full-stack roles.",
  },
  {
    year: "2021–2024",
    title: "Student",
    org: "Dominican University of California",
    detail: "Continued building products, writing, and community while studying.",
  },
  {
    year: "2024–2025",
    title: "User Community Education",
    org: "Replo",
    detail: "Helped teams learn and ship with the platform after breaking into full-time tech.",
  },
  {
    year: "2025–",
    title: "Co-Founder",
    org: "The Next Creatives",
    detail: "Creative studio & consulting in San Francisco—brand, product, and campaigns.",
  },
  {
    year: "2025–",
    title: "Founder",
    org: "Astracollab",
    detail: "Building collaboration tools for modern teams across multiple industries.",
  },
  {
    year: "2025–",
    title: "Co-Founder",
    org: "Clutch Coffee Club",
    detail: "Community brand at the intersection of car culture and coffee.",
  },
];

export type LensPiece = {
  slug: string;
  title: string;
  caption: string;
  src: string;
  aspect: "square" | "landscape" | "portrait";
};

export const lens: LensPiece[] = [
  {
    slug: "light-study",
    title: "Light study",
    caption: "Architectural quiet. Soft raking light, plaster, and shadow.",
    src: "/lens/lens-light-study.png",
    aspect: "landscape",
  },
  {
    slug: "coffee-swirl",
    title: "Morning emulsion",
    caption: "Coffee as material—texture, warmth, and ritual.",
    src: "/lens/lens-coffee-swirl.png",
    aspect: "square",
  },
  {
    slug: "car-curve",
    title: "Body line",
    caption: "Automotive form reduced to light on a curve.",
    src: "/lens/lens-car-curve.png",
    aspect: "landscape",
  },
  {
    slug: "duality",
    title: "Grid / gesture",
    caption: "The engineer–creative split, made visible.",
    src: "/brand/duality.png",
    aspect: "landscape",
  },
  {
    slug: "bloom",
    title: "Studio bloom",
    caption: "Warm light as brand atmosphere.",
    src: "/brand/hero-bloom.png",
    aspect: "landscape",
  },
];
