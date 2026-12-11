/**
 * The three ways to buy from Rebel Works, shown in the "Packages" section:
 * a full system (scripts + models), the 3D models only, or a custom order.
 *
 * Prices are in USD. Leave `price` as null until a price is decided: the card then shows
 * `priceNote` instead, so the site never shows a made-up number.
 */

/** Rebel Works store on BuiltByBit. Empty until the store is live. */
export const BUILTBYBIT_URL = "";

export interface PackageOffer {
  id: string;
  title: string;
  tagline: string;
  /** Isometric illustration drawn by scripts/home.js (data-scene). */
  scene: "system" | "asset" | "city" | "nodes";
  includes: readonly string[];
  /** e.g. "From $15". null = not decided yet. */
  price: string | null;
  priceNote: string;
  cta: { label: string; href: string; external: boolean };
  /** Show the list of ready-made systems under the card. */
  listSystems?: boolean;
}

export const PACKAGES: readonly PackageOffer[] = [
  {
    id: "systems",
    title: "Full Systems",
    tagline: "Scripts + models, ready to play.",
    scene: "system",
    includes: [
      "One plug-and-play .rbxm: scripts, models and UI",
      "One-line install and a short setup guide",
      "Everything tweakable in one Config module",
      "Bug-fix updates",
    ],
    price: "From $25.99",
    priceNote: "One-time, in USD",
    cta: { label: "Browse systems", href: "/systems", external: false },
    listSystems: true,
  },
  {
    id: "assets",
    title: "Assets Only",
    tagline: "Just the 3D models, no scripts.",
    scene: "asset",
    includes: [
      "Rinks, skates, dance machines and more",
      "Spin every model in 3D before you buy",
      "Triangle count listed on every model",
      "Use them in any of your own games",
    ],
    price: null,
    priceNote: "Priced per model, in USD",
    cta: { label: "Browse 3D assets", href: "/assets", external: false },
  },
  {
    id: "custom",
    title: "Custom Order",
    tagline: "Your idea, built or fixed.",
    scene: "nodes",
    includes: [
      "Maps, systems or UI made to your brief",
      "Lag fixes, bug hunting and code cleanup",
      "Quote & timeline before we start",
      "Revisions and handoff with setup notes",
    ],
    price: null,
    priceNote: "Quote per project, in USD",
    cta: { label: "Get a Rebel Pass", href: "/pass", external: false },
  },
];
