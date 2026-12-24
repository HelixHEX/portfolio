export const site = {
  name: "Elias Wambugu",
  shortName: "Elias",
  tagline: "Software, brand, and creative direction.",
  description:
    "Full-stack engineer and creative director. Founder of Astracollab. Co-founder of The Next Creatives and Clutch Coffee Club. Based in the San Francisco Bay Area.",
  location: "Mill Valley / San Francisco Bay Area",
  email: "helixlabsmedia@mgail.com",
  url: "https://eliaswambugu.com",
  socials: {
    instagram: {
      handle: "shootsbyelias",
      href: "https://instagram.com/shootsbyelias",
      label: "Instagram",
    },
    x: {
      handle: "eliasdevs",
      href: "https://x.com/eliasdevs",
      label: "X",
    },
    tiktok: {
      handle: "notelias",
      href: "https://www.tiktok.com/@notelias",
      label: "TikTok",
    },
    github: {
      handle: "HelixHEX",
      href: "https://github.com/HelixHEX",
      label: "GitHub",
    },
    linkedin: {
      handle: "eliaswambugu",
      href: "https://linkedin.com/in/eliaswambugu",
      label: "LinkedIn",
    },
    medium: {
      handle: "eliaswambugu",
      href: "https://eliaswambugu.medium.com",
      label: "Medium",
    },
  },
} as const;

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  // { href: "/lens", label: "Lens" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
