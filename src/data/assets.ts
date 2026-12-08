/**
 * 3D assets sold on their own (without the scripted system), shown on /assets.
 * Models live on Sketchfab (RebelWorksStudio); thumbnails are copied to /assets/3d/.
 *
 * Prices are in USD. Leave `price` null until decided: the card then says so instead of
 * showing a made-up number. Buying goes through BuiltByBit (see BUILTBYBIT_URL in packages.ts).
 */

export interface AssetSet {
  id: string;
  title: string;
  summary: string;
  /** Showcase slug of the system that uses this set, if any. */
  system?: string;
}

export interface Asset3D {
  /** Sketchfab model uid. */
  uid: string;
  name: string;
  /** URL-friendly name, used for the Sketchfab link. */
  slug: string;
  set: AssetSet["id"];
  /** Triangle count from Sketchfab. */
  faces: number;
  /** File in /assets/3d/ (null = no thumbnail yet: a placeholder is shown). */
  thumb: string | null;
  price: string | null;
}

export const ASSET_SETS: readonly AssetSet[] = [
  {
    id: "dance",
    title: "Dance Set",
    summary: "Arcade dance machine and a two-player dance floor. Used in the Ayo Dance System.",
    system: "ayo-dance",
  },
  {
    id: "ice-skate",
    title: "Ice Skate Set",
    summary: "Rink, rink gate and skate shoes. Used in the Ice Skate System.",
    system: "ice-skate",
  },
];

export const ASSETS: readonly Asset3D[] = [
  { uid: "f8812a53fff241e987544c3e3fcd7588", name: "Dance Machine", slug: "dancemachine", set: "dance", faces: 7468, thumb: "dance-machine.webp", price: null },
  { uid: "2624b21f974a4e579b3b077e5cb74679", name: "Dance Floor", slug: "dance-floor", set: "dance", faces: 3380, thumb: "dance-floor.webp", price: null },
  { uid: "542a0670dae548fa9a7f5e964de824d2", name: "Ice Skate Arena", slug: "lapangan-ice-skate", set: "ice-skate", faces: 18264, thumb: null, price: null },
  { uid: "f908f28052254ab184d8a8de1263a459", name: "Ice Rink", slug: "rink-ice", set: "ice-skate", faces: 2840, thumb: "ice-rink.webp", price: null },
  { uid: "a0a3e0843a6a4050aa5d06b72947d57e", name: "Rink Gate", slug: "ice-skate-2-gate", set: "ice-skate", faces: 20368, thumb: "ice-rink-gate.webp", price: null },
  { uid: "d635f47968ae45e19a361d417c15666d", name: "Ice Skate Shoes", slug: "ice-skate-shoes", set: "ice-skate", faces: 10232, thumb: "ice-skate-shoes.webp", price: null },
  { uid: "68536c558a4643bca1af6e5329a4cd15", name: "Ice Skate Shoes (Low Poly)", slug: "shoes-ice-skate", set: "ice-skate", faces: 1804, thumb: "ice-skate-shoes-lowpoly.webp", price: null },
];

export const sketchfabPage = (a: Asset3D) => `https://sketchfab.com/3d-models/${a.slug}-${a.uid}`;
export const sketchfabEmbed = (a: Asset3D) =>
  `https://sketchfab.com/models/${a.uid}/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_watermark_link=0`;
