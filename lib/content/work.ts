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
      "A community brand born from car culture and coffee—rooted in a family coffee-farm story and built with Mikayla Hilario to create shared moments of energy and belonging.",
    cover: "/lens/lens-coffee-swirl.png",
    coverAlt: "Close-up of coffee swirling into cream",
    tags: ["Brand", "Community", "CPG"],
    featured: true,
    challenge:
      "Translate a personal heritage and shared passion into a brand people can gather around—beyond a single product drop.",
    approach: [
      "Co-founded with a clear cultural thesis: cars, coffee, and community.",
      "Connected family coffee-farm roots to a modern Bay Area community brand.",
      "Treated brand and product as one experience.",
    ],
    outcome:
      "A living brand that blends lifestyle, product, and community—parallel to the software work, not separate from it.",
  },
  {
    slug: "the-next-creatives",
    title: "The Next Creatives",
    subtitle: "Creative studio & consulting",
    category: "brand",
    year: "2025–",
    role: "Co-Founder",
    summary:
      "A San Francisco creative studio pairing engineering rigor with creative direction—brand systems, digital products, and campaigns for teams who need both taste and execution.",
    cover: "/brand/duality.png",
    coverAlt: "Engineering grid meeting creative brushwork",
    tags: ["Studio", "Brand", "Creative Direction"],
    featured: true,
    challenge:
      "Clients often get either beautiful work that doesn't ship—or products that ship without a point of view.",
    approach: [
      "Positioned the studio at the intersection of product and creative.",
      "Built processes that treat direction and delivery as one loop.",
      "Applied the model across industries and client scales.",
    ],
    outcome:
      "A studio identity that frames Elias's dual practice: engineer who directs, creative who ships.",
  },
  {
    slug: "shinewalk",
    title: "Shinewalk",
    subtitle: "Client product experience",
    category: "client",
    year: "2025",
    role: "Product & Front-end",
    summary:
      "Client-facing digital experience built for a growing brand—clean UX, clear hierarchy, and a system ready to scale.",
    cover: "/brand/hero-bloom.png",
    coverAlt: "Soft warm gradient texture",
    tags: ["Next.js", "Client", "UX"],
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
    slug: "buleh",
    title: "Buleh",
    subtitle: "Brand & web for a client venture",
    category: "client",
    year: "2025",
    role: "Engineering & Creative Direction",
    summary:
      "End-to-end web and brand collaboration for a client business—balancing storytelling with a practical product surface.",
    cover: "/lens/lens-light-study.png",
    coverAlt: "Architectural light study",
    tags: ["Client", "Brand", "Web"],
    challenge:
      "Translate an early-stage business narrative into a credible digital footprint.",
    approach: [
      "Mapped audience journeys before designing screens.",
      "Used typography and whitespace as the primary brand signal.",
      "Kept implementation lean for fast iteration.",
    ],
    outcome:
      "A cohesive brand + web surface that supports outreach and partnerships.",
  },
  {
    slug: "cristian-electrical",
    title: "Cristian Electrical",
    subtitle: "Service business website",
    category: "client",
    year: "2025",
    role: "Full-stack Engineer",
    summary:
      "A conversion-focused site for a trades business—trust, clarity, and easy contact over decoration.",
    cover: "/lens/lens-car-curve.png",
    coverAlt: "Sculptural cream surface with light ribbon",
    tags: ["Client", "Local Business", "Next.js"],
    challenge:
      "Service businesses need trust signals and fast contact—not a design portfolio.",
    approach: [
      "Led with services, proof, and a clear CTA.",
      "Designed for mobile-first discovery.",
      "Kept content editable and lightweight.",
    ],
    outcome:
      "A practical digital storefront that matches how customers actually hire.",
  },
  {
    slug: "mill-valley-real-estate",
    title: "Mill Valley Real Estate",
    subtitle: "Local market presence",
    category: "client",
    year: "2024",
    role: "Engineering & Design",
    summary:
      "A refined web presence for a Bay Area real-estate practice—editorial calm with local credibility.",
    cover: "/lens/lens-light-study.png",
    coverAlt: "Soft architectural shadow study",
    tags: ["Client", "Real Estate", "Brand"],
    challenge:
      "Stand out in a crowded local market without looking generic or loud.",
    approach: [
      "Leaned into place and photography as the brand.",
      "Structured listings and contact flows simply.",
      "Matched the quiet luxury of the market.",
    ],
    outcome:
      "A site that feels like the neighborhood—calm, trustworthy, intentional.",
  },
];

export const getWorkBySlug = (slug: string) =>
  work.find((item) => item.slug === slug);

export const featuredWork = work.filter((item) => item.featured);

export const workByCategory = (category: WorkCategory | "all") =>
  category === "all" ? work : work.filter((item) => item.category === category);
