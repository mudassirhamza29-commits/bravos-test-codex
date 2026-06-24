import {
  BadgeDollarSign,
  Brush,
  Clapperboard,
  LineChart,
  Megaphone,
  Search,
  Share2,
  Store
} from "lucide-react";

export const services = [
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    summary: "Positioning, messaging, voice, and market architecture for brands that need a sharper reason to exist.",
    icon: Search,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    outcomes: ["Audience and competitor map", "Messaging house", "Launch-ready brand narrative"],
    process: ["Discovery interviews and market audit", "Positioning territories and proof points", "Voice, messaging, and rollout playbook"]
  },
  {
    slug: "creative-campaigns",
    title: "Creative Campaigns",
    summary: "Concepts, art direction, and campaign systems that make your offer impossible to scroll past.",
    icon: Megaphone,
    image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1200&q=80",
    outcomes: ["Campaign platform", "Visual direction", "Multi-channel creative kit"],
    process: ["Insight mining", "Concept development", "Production and channel adaptation"]
  },
  {
    slug: "paid-media-growth",
    title: "Paid Media Growth",
    summary: "Performance advertising across search, social, and programmatic with clear testing and reporting rhythms.",
    icon: BadgeDollarSign,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    outcomes: ["Channel strategy", "Creative testing matrix", "Weekly optimization dashboard"],
    process: ["Tracking and funnel audit", "Campaign buildout", "Scaling and conversion analysis"]
  },
  {
    slug: "social-content",
    title: "Social Content",
    summary: "Always-on content, creator direction, and editorial systems for brands that need a daily cultural pulse.",
    icon: Share2,
    image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=1200&q=80",
    outcomes: ["Content pillars", "Monthly production calendar", "Platform-native assets"],
    process: ["Audience and platform read", "Editorial planning", "Production, publishing, and learning"]
  },
  {
    slug: "studio-production",
    title: "Studio Production",
    summary: "Photography, film, motion, and design production with premium taste and practical timelines.",
    icon: Clapperboard,
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    outcomes: ["Shot lists and scripts", "Photo and video assets", "Motion-ready design files"],
    process: ["Creative pre-production", "Shoot and edit", "Delivery for every channel"]
  },
  {
    slug: "web-conversion",
    title: "Web & Conversion",
    summary: "Fast, elegant websites and landing pages shaped around trust, clarity, and measurable action.",
    icon: Store,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    outcomes: ["Conversion architecture", "High-performance pages", "Analytics and SEO setup"],
    process: ["Journey mapping", "Design and development", "Launch, QA, and iteration"]
  }
];

export const cases = [
  {
    title: "Aster Lane",
    category: "Retail launch",
    result: "3.8x return on launch media spend",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Northline",
    category: "B2B repositioning",
    result: "41% lift in qualified demo requests",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Vela House",
    category: "Hospitality content",
    result: "2.1M organic impressions in 90 days",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
  }
];

export const stats = [
  ["76%", "average lift in branded search after campaign launches"],
  ["$42M", "tracked client revenue influenced by paid and owned channels"],
  ["18", "markets served across consumer, SaaS, hospitality, and retail"]
];

export const accentServices = [
  Brush,
  LineChart
];
