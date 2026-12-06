import type { Category, FaqItem, Product, Review } from "./types";

export const SITE_URL = "https://ascent.wtf";
export const DISCORD = "https://discord.gg/ascentud";
export const AFFILIATE_DISCORD = DISCORD;
export const CUSTOMER_PANEL_URL = DISCORD;
export const ACCOUNTS_URL = DISCORD;
export const TRUSTPILOT_URL = "https://www.trustpilot.com/";
export const TIKTOK_URL = "https://www.tiktok.com/@ascentwtf";
export const YOUTUBE_URL = "https://www.youtube.com/@ascentwtf";

export const products: Product[] = [
  {
    id: "fn-private",
    slug: "fortnite-private",
    name: "FN Private",
    game: "Fortnite",
    gameId: "fortnite",
    image: "/sites/ascent/products/fn-private-box.webp",
    price: 9.99,
    status: "Undetected",
    badge: "Popular",
    tagline: "Premium Fortnite enhancement suite",
    description:
      "Undetected Fortnite Private Cheats 2026 – Aimbot, Wallhack & ESP by Ascent. Smooth aimbot, powerful ESP and complete stream-proof protection, updated continuously against Ricochet.",
    features: [
      "Aimbot with bone selection and humanized smoothing",
      "Wallhack and enemy / loot ESP",
      "Stream proof and tournament ready",
      "External cheat with regular updates",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 9.99 },
      { id: "3-day", label: "3 Day", price: 19.99 },
      { id: "7-day", label: "7 Day", price: 34.99 },
      { id: "30-day", label: "30 Day", price: 63.99 },
      { id: "lifetime", label: "Lifetime", price: 229 },
    ],
  },
  {
    id: "r6-crusader",
    slug: "r6",
    name: "R6 Crusader",
    game: "Rainbow Six Siege",
    gameId: "rainbow-six-siege",
    image: "/sites/ascent/products/r6-crusader-box.webp",
    price: 7.49,
    status: "Online",
    badge: "Popular",
    tagline: "Undetected Rainbow Six Siege enhancement",
    description:
      "R6 Crusader delivers a precise aimbot and full player ESP for Rainbow Six Siege. Adjustable FOV, hitbox selection, skeleton ESP and a clean in-game menu, with instant delivery.",
    features: [
      "Aimbot with adjustable FOV and hitboxes",
      "Player, skeleton and gadget ESP",
      "Health bars, operator names and distance",
      "Internal cheat with a lightweight menu",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 7.49 },
      { id: "7-day", label: "7 Day", price: 29.99 },
      { id: "30-day", label: "30 Day", price: 54.99 },
    ],
  },
  {
    id: "rob-run-private",
    slug: "rob-run-private",
    name: "Rob Run Private",
    game: "Roblox",
    gameId: "rob-run",
    image: "/sites/ascent/products/rob-run-private-box.webp",
    price: 6.49,
    status: "Undetected",
    badge: "Popular",
    tagline: "Private Roblox enhancement suite",
    description:
      "Rob Run Private is a full-featured Roblox enhancement with aimbot, ESP, stream proof mode and a complete customization menu. Built for consistent performance and instant delivery.",
    features: [
      "Aimbot with weapon configs and prediction",
      "Box, skeleton and distance ESP",
      "Stream proof mode and FPS counter",
      "Import and export your own configs",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 6.49 },
      { id: "3-day", label: "3 Day", price: 15.99 },
      { id: "7-day", label: "7 Day", price: 27.99 },
      { id: "30-day", label: "30 Day", price: 54.99 },
      { id: "lifetime", label: "Lifetime", price: 139.99 },
    ],
  },
  {
    id: "rob-run-full",
    slug: "rob-run-full",
    name: "Rob Run Full",
    game: "Roblox",
    gameId: "rob-run",
    image: "/sites/ascent/products/rob-run-full-box.webp",
    price: 9.99,
    status: "Undetected",
    badge: "Popular",
    tagline: "The complete Roblox enhancement",
    description:
      "Rob Run Full includes every feature from Rob Run Private with the complete visual package. Aimbot, ESP, stream proof mode and full customization for players who want it all.",
    features: [
      "Complete aimbot and ESP package",
      "Stream proof, tournament ready",
      "Custom colors, configs and radar",
      "Instant automated delivery",
    ],
    variants: [
      { id: "3-day", label: "3 Day", price: 9.99 },
      { id: "7-day", label: "7 Day", price: 14.99 },
      { id: "30-day", label: "30 Day", price: 39.99 },
      { id: "lifetime", label: "Lifetime", price: 99.99 },
    ],
  },
  {
    id: "fivem-suite",
    slug: "fivem-suite",
    name: "FiveM Suite",
    game: "FiveM",
    gameId: "fivem",
    image: "/sites/ascent/products/fivem-suite-box.webp",
    price: 8.99,
    status: "Online",
    badge: "New",
    tagline: "Server-ready FiveM enhancement suite",
    description:
      "FiveM Suite brings a configurable aimbot, player ESP and server-safe visuals to FiveM. Built for roleplay and competitive servers with instant delivery and regular module updates.",
    features: [
      "Configurable aimbot with smooth targeting",
      "Player, vehicle and objective ESP",
      "Server-safe visual presets",
      "Instant delivery and free module updates",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 8.99 },
      { id: "7-day", label: "7 Day", price: 29.99 },
      { id: "30-day", label: "30 Day", price: 59.99 },
    ],
  },
  {
    id: "rust-precision",
    slug: "rust-precision",
    name: "Rust Precision",
    game: "Rust",
    gameId: "rust",
    image: "/sites/ascent/products/rust-precision-box.webp",
    price: 8.49,
    status: "Undetected",
    badge: "Popular",
    tagline: "Precision tools for Rust wipe days",
    description:
      "Rust Precision is built for wipe-day consistency: recoil control, player ESP and a lightweight overlay that stays out of the way. Updated alongside every forced wipe.",
    features: [
      "Recoil control with per-weapon profiles",
      "Player, stash and loot ESP",
      "Wipe-day ready builds",
      "Stream-proof overlay",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 8.49 },
      { id: "7-day", label: "7 Day", price: 24.99 },
      { id: "30-day", label: "30 Day", price: 49.99 },
    ],
  },
  {
    id: "cod-sentinel",
    slug: "cod-sentinel",
    name: "COD Sentinel",
    game: "Call of Duty",
    gameId: "call-of-duty",
    image: "/sites/ascent/products/cod-sentinel-box.webp",
    price: 9.49,
    status: "Undetected",
    badge: "Popular",
    tagline: "Modern Warfare and Warzone, covered",
    description:
      "COD Sentinel pairs a humanized aimbot with full player ESP for Modern Warfare and Warzone. Season-ready builds, stream proofing and a clean in-game menu.",
    features: [
      "Humanized aimbot with bone selection",
      "Player, loot and vehicle ESP",
      "Season-ready offsets",
      "Stream proof and tournament mode",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 9.49 },
      { id: "7-day", label: "7 Day", price: 34.99 },
      { id: "30-day", label: "30 Day", price: 64.99 },
    ],
  },
  {
    id: "arc-private",
    slug: "arc-private",
    name: "ARC Private",
    game: "ARC Raiders",
    gameId: "arc-raiders",
    image: "/sites/ascent/products/arc-private-box.webp",
    price: 10.99,
    status: "Undetected",
    badge: "New",
    tagline: "Extraction-ready ARC Raiders enhancement",
    description:
      "ARC Private is an early-access enhancement for ARC Raiders focused on extraction awareness: player ESP, loot highlights and a clean radar for solo and squad runs.",
    features: [
      "Player and squad ESP",
      "Loot and extraction highlights",
      "Compact radar overlay",
      "Early-access build with frequent updates",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 10.99 },
      { id: "7-day", label: "7 Day", price: 34.99 },
      { id: "30-day", label: "30 Day", price: 69.99 },
    ],
  },
  {
    id: "eft-lens",
    slug: "eft-lens",
    name: "EFT Lens",
    game: "Escape from Tarkov",
    gameId: "escape-from-tarkov",
    image: "/sites/ascent/products/eft-lens-box.webp",
    price: 11.49,
    status: "Undetected",
    badge: "Popular",
    tagline: "Tarkov awareness without the noise",
    description:
      "EFT Lens gives you clean player and loot awareness for Escape from Tarkov. Built to stay light on performance, with configurable visuals and BattlEye-conscious updates.",
    features: [
      "Player, scav and boss ESP",
      "Loot filter and quest highlights",
      "Performance-first overlay",
      "BattlEye-conscious update cycle",
    ],
    variants: [
      { id: "1-day", label: "1 Day", price: 11.49 },
      { id: "7-day", label: "7 Day", price: 39.99 },
      { id: "30-day", label: "30 Day", price: 74.99 },
    ],
  },
];

export const categories: Category[] = [
  {
    id: "rob-run",
    name: "Rob Run",
    image: "/sites/ascent/categories/rob-run.png",
  },
  {
    id: "fortnite",
    name: "Fortnite",
    image: "/sites/ascent/categories/fortnite.png",
  },
  {
    id: "arc-raiders",
    name: "ARC Raiders",
    image: "/sites/ascent/categories/arc-raiders.png",
  },
  {
    id: "fivem",
    name: "FiveM",
    image: "/sites/ascent/categories/fivem.png",
  },
  {
    id: "rainbow-six-siege",
    name: "Rainbow Six Siege",
    image: "/sites/ascent/categories/rainbow-six-siege.png",
  },
  {
    id: "rust",
    name: "Rust",
    image: "/sites/ascent/categories/rust.png",
  },
  {
    id: "call-of-duty",
    name: "Call of Duty",
    image: "/sites/ascent/categories/call-of-duty.png",
  },
  {
    id: "escape-from-tarkov",
    name: "Escape from Tarkov",
    image: "/sites/ascent/categories/escape-from-tarkov.png",
  },
];

export const reviews: Review[] = [
  {
    name: "Alex M.",
    initial: "A",
    time: "2d ago",
    stars: 5,
    text: "Been using Ascent for 3 months now. Smooth performance, no issues. Support team is super responsive too.",
  },
  {
    name: "Sarah K.",
    initial: "S",
    time: "1w ago",
    stars: 5,
    text: "Finally found a provider that actually delivers. Instant access and works exactly as described.",
  },
  {
    name: "John D.",
    initial: "J",
    time: "3d ago",
    stars: 4,
    text: "Great features and stable. Only reason for 4 stars is I wish there were more customization options.",
  },
  {
    name: "Mike R.",
    initial: "M",
    time: "1d ago",
    stars: 5,
    text: "Top tier. The detection rate is way better than competitors I've tried. Worth every penny.",
  },
  {
    name: "Emily W.",
    initial: "E",
    time: "5h ago",
    stars: 5,
    text: "Setup took less than 5 minutes. Everything just works. Highly recommend to anyone looking.",
  },
  {
    name: "David B.",
    initial: "D",
    time: "Just now",
    stars: 5,
    text: "Just purchased and already impressed. Clean interface, runs smooth in the background.",
  },
  {
    name: "Chris P.",
    initial: "C",
    time: "4d ago",
    stars: 5,
    text: "Been a customer for over a year. Updates are frequent and they actually listen to feedback.",
  },
  {
    name: "Jessica L.",
    initial: "J",
    time: "2w ago",
    stars: 5,
    text: "The best I've used. Performance is unmatched and their Discord support is always helpful.",
  },
  {
    name: "Ryan T.",
    initial: "R",
    time: "1d ago",
    stars: 4,
    text: "Solid product overall. Had a small issue at first but support resolved it within an hour.",
  },
  {
    name: "Kevin H.",
    initial: "K",
    time: "3h ago",
    stars: 5,
    text: "Literally no FPS drops. This is how it should be done. 10/10 would recommend.",
  },
  {
    name: "Lisa M.",
    initial: "L",
    time: "5d ago",
    stars: 5,
    text: "Switched from another provider and the difference is night and day. Much more reliable.",
  },
  {
    name: "Tom B.",
    initial: "T",
    time: "1w ago",
    stars: 5,
    text: "Fast delivery, easy setup, great results. What more could you ask for?",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What Windows versions do the product work on?",
    answer:
      "Our products are built for Windows 10 and Windows 11, 64-bit. Both Intel and AMD processors are supported. Make sure Windows is fully updated and that your antivirus has not quarantined the loader.",
  },
  {
    question: "Is the Software easy to setup?",
    answer:
      "Yes. After checkout you receive your license instantly. Download the loader, sign in with your key and follow the short setup guide. Most customers are up and running in under five minutes, and our team is available 24/7 if you need a hand.",
  },
  {
    question: "What Payment methods do you accept?",
    answer:
      "We accept iDEAL, Bancontact, Visa, Mastercard, Apple Pay, Google Pay and cryptocurrency. Every payment is processed through an encrypted checkout and your license is delivered automatically.",
  },
  {
    question: "Do you offer refunds if the software doesn't work?",
    answer:
      "If a product cannot be activated or is not working as described, contact our support team and we will help you resolve it. Refunds are handled according to our refund policy and are reviewed case by case.",
  },
];

export const footerProductLinks = [
  { label: "All Products", href: "/#products" },
  { label: "Rob Run Cheats", href: "/?game=rob-run#products" },
  { label: "Fortnite Cheats", href: "/?game=fortnite#products" },
  { label: "ARC Raiders Cheats", href: "/?game=arc-raiders#products" },
  { label: "FiveM Cheats", href: "/?game=fivem#products" },
  { label: "Rainbow Six Siege Cheats", href: "/?game=rainbow-six-siege#products" },
  { label: "Rust Cheats", href: "/?game=rust#products" },
  { label: "Call of Duty Cheats", href: "/?game=call-of-duty#products" },
  { label: "EFT Cheats", href: "/?game=escape-from-tarkov#products" },
  { label: "Service Status", href: "/status" },
];

export const paymentMethods = [
  { name: "iDEAL", image: "/sites/ascent/pm/ideal.svg" },
  { name: "Bancontact", image: "/sites/ascent/pm/bancontact.svg" },
  { name: "Visa", image: "/sites/ascent/pm/visa-alt.svg" },
  { name: "Mastercard", image: "/sites/ascent/pm/mastercard.svg" },
  { name: "Apple Pay", image: "/sites/ascent/pm/apple-pay.svg" },
  { name: "Google Pay", image: "/sites/ascent/pm/google-pay-alt.svg" },
  { name: "Crypto", image: "/sites/ascent/pm/crypto.svg" },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}
