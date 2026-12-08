/**
 * The three ways to buy from Rebel Works, shown in the "Packages" section.
 *
 * Prices are in USD. Leave `price` as null until a price is decided: the card then shows
 * `priceNote` instead, so the site never shows a made-up number.
 */

/** Rebel Works store on BuiltByBit. Empty until the store is live: buttons then point to #builds. */
export const BUILTBYBIT_URL = "";

export interface PackageOffer {
  id: string;
  title: string;
  tagline: string;
  /** Isometric illustration drawn by scripts/home.js (data-scene). */
  scene: "system" | "city" | "nodes";
  includes: readonly string[];
  /** e.g. "From $15". null = not decided yet. */
  price: string | null;
  priceNote: string;
  cta: { label: string; href: string; external: boolean };
  /** Show the list of ready-made systems under the card. */
  listSystems?: boolean;
}

const storeReady = BUILTBYBIT_URL.length > 0;

export const PACKAGES: readonly PackageOffer[] = [
  {
    id: "ready-made",
    title: "Ready-made Systems",
    tagline: "Buy once, drop it in your game today.",
    scene: "system",
    includes: [
      "Plug-and-play .rbxm model",
      "Short setup guide",
      "Instant download on BuiltByBit",
      "Bug-fix updates",
    ],
    price: null,
    priceNote: storeReady ? "Prices in USD on BuiltByBit" : "Store opening soon on BuiltByBit",
    cta: storeReady
      ? { label: "Buy on BuiltByBit", href: BUILTBYBIT_URL, external: true }
      : { label: "See the systems", href: "#builds", external: false },
    listSystems: true,
  },
  {
    id: "custom",
    title: "Custom Commission",
    tagline: "Your idea, built from scratch.",
    scene: "city",
    includes: [
      "Maps, systems or UI made to your brief",
      "Concept, timeline & quote before we start",
      "Revision rounds as agreed",
      "Handoff with files & setup notes",
    ],
    price: null,
    priceNote: "Quote per project, in USD",
    cta: { label: "Send your brief", href: "#discord", external: false },
  },
  {
    id: "fix",
    title: "Fix & Optimize",
    tagline: "Your game exists, but it lags or breaks.",
    scene: "nodes",
    includes: [
      "Lag & performance fixes",
      "Bug hunting in existing scripts",
      "Messy code cleaned into modules",
      "Short report of what changed",
    ],
    price: null,
    priceNote: "Quote per project, in USD",
    cta: { label: "Get a fix quote", href: "#discord", external: false },
  },
];
