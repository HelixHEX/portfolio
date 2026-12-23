export type WorkCategory = "product" | "client" | "brand";

export type WorkItem = {
  slug: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  year: string;
  role: string;
  summary: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  href?: string;
  featured?: boolean;
  challenge: string;
  approach: string[];
  outcome: string;
};

export const work: WorkItem[] = [
  {
    slug: "astracollab",
    title: "Astracollab",
    subtitle: "Collaboration workspace for modern teams",
    category: "product",
    year: "2024–",
    role: "Founder & Full-stack Engineer",
    summary:
      "An all-in-one workspace where files, communication, and execution live together—so small teams can work with the clarity of larger organizations without enterprise complexity.",
    cover: "/brand/duality.png",
    coverAlt: "Abstract grid dissolving into expressive brushwork",
    tags: ["Next.js", "TypeScript", "Realtime", "Product"],
    href: "https://astracollab.app",
    featured: true,
    challenge:
      "After running a marketing agency, tool sprawl was the daily tax—shared drives, Slack archaeology, and decisions that vanished into threads. Small teams needed structure without buying an enterprise stack.",
    approach: [
      "Designed a unified surface for files, messaging, and project execution.",
      "Built for multi-industry use from day one across real businesses.",
      "Shipped a first cohort focused on teams tired of juggling disconnected tools.",
    ],
    outcome:
      "Astracollab became the operating backbone across multiple businesses in four industries, then opened to early teams as a focused collaboration product.",
  },
  {
    slug: "myresume-guru",
    title: "myresume.guru",
    subtitle: "AI-assisted resume product",
    category: "product",
    year: "2024–",
    role: "Founder & Full-stack Engineer",
    summary:
      "A full-stack SaaS product that helps candidates craft stronger resumes with AI—built as both a product and a proof that shipping beats grinding LeetCode.",
    cover: "/brand/hero-bloom.png",
    coverAlt: "Warm terracotta light bloom on paper",
    tags: ["Next.js", "AI", "SaaS", "Product"],
    href: "https://myresumeguru.hrznedge.space/",
    featured: true,
    challenge:
      "Breaking into tech after 250+ rejections meant proving capability through shipped products—not puzzle interviews.",
    approach: [
      "Built an end-to-end SaaS experience around resume creation and iteration.",
      "Used the product as living evidence of full-stack craft.",
      "Kept the interface calm and conversion-minded.",
    ],
    outcome:
      "Became a cornerstone project in a self-directed path into full-time engineering—and a lasting product practice.",
  },
  {
    slug: "clutch-coffee-club",
    title: "Clutch Coffee Club",
    subtitle: "Car culture meets coffee community",
    category: "brand",
    year: "2023–",
    role: "Co-Founder",
    summary:
      "A coffee brand built around standout Kenyan coffee, with cars, clothing, and gatherings growing from the community around it.",
    cover: "/lens/lens-coffee-swirl.png",
    coverAlt: "Close-up of coffee swirling into cream",
    tags: ["Brand", "Community", "CPG"],
    href: "https://clutchcoffeeclub.com",
    featured: true,
    challenge:
      "Build a brand with coffee at its center while making room for the car culture and community that bring people together.",
    approach: [
      "Co-founded Clutch with Mikayla Hilario around coffee, cars, and community.",
      "Put single-origin Kenyan coffee at the center, led by the 91 Octane roast.",
      "Built out the brand through coffee, clothing, stories, and car gatherings.",
    ],
    outcome:
      "Clutch gives people a place to discover Kenyan coffee and connect through the cars and gatherings around it.",
  },
  {
    slug: "the-next-creatives",
    title: "The Next Creatives",
    subtitle: "Creative studio & consulting",
    category: "brand",
    year: "2025–",
    role: "Co-Founder",
    summary:
      "A software engineering and creative studio building the systems that run businesses and the media that tells their stories.",
    cover: "/brand/duality.png",
    coverAlt: "Engineering grid meeting creative brushwork",
    tags: ["Studio", "Brand", "Creative Direction"],
    href: "https://tnc-hq.vercel.app/",
    featured: true,
    challenge:
      "Businesses need digital systems that work reliably and creative that communicates clearly, delivered as one connected practice.",
    approach: [
      "Co-founded a studio spanning software engineering, design, and media.",
      "Use a clear delivery process, with project progress and previews visible to clients.",
      "Bring engineering and creative direction together from planning through launch.",
    ],
    outcome:
      "The Next Creatives presents one studio for both business software and the creative work that supports it.",
  },
  {
    slug: "shinewalk",
    title: "Shinewalk",
    subtitle: "Client product experience",
    category: "client",
    year: "2026",
    role: "Product & Front-end",
    summary:
      "Client-facing digital experience built for a growing brand—clean UX, clear hierarchy, and a system ready to scale.",
    cover: "/brand/hero-bloom.png",
    coverAlt: "Soft warm gradient texture",
    tags: ["Next.js", "Client", "UX"],
    href: "https://shinewalk-norcal.vercel.app",
    challenge:
      "Give a client brand a digital home that feels premium without becoming a maintenance burden.",
    approach: [
      "Established a restrained visual system with strong type hierarchy.",
      "Prioritized clarity of offer and conversion paths.",
      "Shipped a maintainable Next.js foundation.",
    ],
    outcome:
      "A polished presence that supports growth conversations and day-to-day brand trust.",
  },
  {
    slug: "wendell-tull",
    title: "Wendell Tull",
    subtitle: "Interview prep & career coaching",
    category: "client",
    year: "2025",
    role: "Engineering & Design",
    summary:
      "A custom website for Wendell Tull that explains his interview coaching, career preparation, and work with students and professionals.",
    cover: "/brand/hero-bloom.png",
    coverAlt: "Soft warm gradient texture",
    tags: ["Next.js", "Client", "Web"],
    href: "https://tullone.com/",
    challenge:
      "Help students and early-career professionals understand Wendell’s coaching services and take the next step toward an appointment.",
    approach: [
      "Built a custom site around interview preparation, coaching sessions, and webinars.",
      "Made the audiences and services easy to scan, from high school applicants to soon-to-be graduates.",
      "Added clear paths to learn about Wendell and book a call.",
    ],
    outcome:
      "The site gives prospective clients a clear overview of Wendell’s experience, services, and appointment options.",
  },
  /* {
    slug: "resolvewise",
    title: "ResolveWise",
    subtitle: "Client product",
    category: "client",
    year: "2025",
    role: "Engineering & Design",
    summary:
      "A client product surface focused on clarity and fast resolution paths.",
    cover: "/lens/lens-light-study.png",
    coverAlt: "Soft architectural shadow study",
    tags: ["Next.js", "Client", "Product"],
    href: "https://resolvewise.ai",
    challenge:
      "Give an early-stage client product a credible, usable digital surface.",
    approach: [
      "Mapped user flows before designing screens.",
      "Used typography and whitespace as the primary brand signal.",
      "Kept implementation lean for fast iteration.",
    ],
    outcome:
      "A cohesive product site that supports outreach and partnerships.",
  }, */
  {
    slug: "wheres-the-fun",
    title: "Where's the Fun",
    subtitle: "Local discovery map",
    category: "client",
    year: "2026",
    role: "Engineering & Design",
    summary:
      "A local discovery map that helps people find restaurants and businesses through Where’s the Fun.",
    cover: "/lens/lens-coffee-swirl.png",
    coverAlt: "Close-up of coffee swirling into cream",
    tags: ["Next.js", "Client", "Web"],
    href: "https://map.wheres-the-fun.com",
    challenge:
      "Make it easy to explore nearby places and narrow a large directory to businesses that fit what someone is looking for.",
    approach: [
      "Built the experience around a searchable map and local business listings.",
      "Added category filters so people can focus on places such as restaurants.",
      "Kept the map and directory together so discovery stays centered on location.",
    ],
    outcome:
      "Visitors can browse local businesses, search by place or category, and explore the area on a map.",
  },
  {
    slug: "joinraku",
    title: "Raku",
    subtitle: "Calorie-friendly food finder",
    category: "client",
    year: "2026",
    role: "Engineering & Design",
    summary:
      "A custom website introducing RAKU, an app for finding calorie-conscious, budget-friendly fast-food options nearby.",
    cover: "/brand/duality.png",
    coverAlt: "Engineering grid meeting creative brushwork",
    tags: ["Next.js", "Client", "Web"],
    href: "https://joinraku.com",
    challenge:
      "Explain how RAKU helps people make more informed fast-food choices when time, budget, or nearby options are limited.",
    approach: [
      "Built a landing page around nearby food discovery and the app’s nutrition filters.",
      "Explained location search, curated menus, value picks, and macro filters in plain language.",
      "Made the free download options easy to find for both major mobile platforms.",
    ],
    outcome:
      "The site explains what RAKU does, how its food filters work, and where to download the app.",
  },
  {
    slug: "christiana-danielle",
    title: "Christiana Danielle",
    subtitle: "Artist, speaker & educator",
    category: "client",
    year: "2026",
    role: "Engineering & Design",
    summary:
      "A custom website for recording artist, speaker, and educator Christiana Danielle, bringing her music, signature experiences, and educational programs together.",
    cover: "/lens/lens-car-curve.png",
    coverAlt: "Sculptural cream surface with light ribbon",
    tags: ["Next.js", "Client", "Web"],
    href: "https://www.christiana-danielle.com/",
    challenge:
      "Give Christiana’s distinct work in music, speaking, and education a clear home, with useful paths for audiences and booking inquiries.",
    approach: [
      "Built a custom site introducing Christiana and the themes behind her work.",
      "Organized Night of Healing, Emotive Intelligence, and Bloom Theory as distinct offerings.",
      "Connected visitors to music, video, program details, and booking information.",
    ],
    outcome:
      "The site gives audiences, schools, and organizations a direct way to explore Christiana’s work and get in touch.",
  },
];

export const getWorkBySlug = (slug: string) =>
  work.find((item) => item.slug === slug);

export const featuredWork = work.filter((item) => item.featured);

export const workByCategory = (category: WorkCategory | "all") =>
  category === "all" ? work : work.filter((item) => item.category === category);
