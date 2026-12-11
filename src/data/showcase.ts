/**
 * Builds shown in the "Recent Builds" section.
 *
 * - "live": has a video and frames in /assets/showcase/<slug>/ → shown as a full showcase.
 * - "coming-soon": no media yet → shown as a "Coming soon" card.
 *
 * To launch a coming-soon build: add its frames (<file>-640.webp and <file>-1280.webp),
 * fill in `videoUrl` and `shots`, and set `status: "live"`. Newest first in SHOWCASE.
 */
export interface ShowcaseShot {
  /** Base name in /assets/showcase/<slug>/, served as <file>-640.webp and <file>-1280.webp. */
  file: string;
  caption: string;
  alt: string;
}

export type ShowcaseStatus = "live" | "coming-soon";

export interface ShowcaseBuild {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  status: ShowcaseStatus;
  videoUrl?: string;
  shots: readonly ShowcaseShot[];
  /** Short feature list shown under the summary. */
  features?: readonly string[];
  /** Fine print, e.g. which rig it supports. */
  note?: string;
  /** e.g. "$25.99". null/undefined = not on sale yet. */
  price?: string | null;
  /** BuiltByBit product page. Empty = listing not live yet: the button falls back to Discord. */
  buyUrl?: string;
  /** Product page (/systems/<slug>) is built only for builds that have a `price`. */
  product?: ProductDetails;
}

export interface ProductDetails {
  included: readonly string[];
  setup: readonly string[];
  controls: readonly { keys: readonly string[]; action: string }[];
  requirements: readonly string[];
  license: string;
  version: string;
}

export { CONTACT_EMAIL as SUPPORT_EMAIL } from "./contact";

export const ICE_SKATE: ShowcaseBuild = {
  slug: "ice-skate",
  title: "Ice Skate System",
  kind: "System",
  status: "live",
  summary:
    "Turn any part into skateable ice. Players lace up automatically, push to build speed, glide when they let go and carve turns while their blades leave trails on the ice.",
  videoUrl: "https://www.youtube.com/watch?v=V0PeuIlzfz4",
  features: [
    "Momentum glide, stride and carving turns",
    "Crouch, duck, boost and jump",
    "Spin and skate backwards with custom animations",
    "Hold hands: skate side by side with another player",
    "Skater bumps and ice trails",
    "One Config module, one-line install",
  ],
  note: "R15 avatars only. R6 version sold separately.",
  price: "$25.99",
  // Paste the BuiltByBit product link here once the listing is approved.
  buyUrl: "",
  product: {
    version: "V.0.0.1",
    included: [
      "The full system as one .rbxm: server, client, HUD and Config",
      "A demo ice rink and skate blades",
      "Spin and Backwards animations, ready to publish to your account",
      "Rink and shoe models as .gltf / .obj",
      "Readme with step-by-step setup",
    ],
    setup: [
      "Insert the .rbxm into Studio.",
      "Paste one line into the Command Bar. Everything moves into place.",
      "Publish the 2 animations to your account or group, then paste their IDs at the top of the Config.",
    ],
    controls: [
      { keys: ["C"], action: "Crouch" },
      { keys: ["X"], action: "Duck" },
      { keys: ["Q"], action: "Spin" },
      { keys: ["R"], action: "Backwards" },
      { keys: ["Space"], action: "Jump" },
      { keys: ["Shift"], action: "Boost" },
      { keys: ["G"], action: "Hold hands" },
      { keys: ["Y", "N"], action: "Accept / decline" },
      { keys: ["F"], action: "Let go" },
    ],
    requirements: [
      "R15 avatars only. The R6 version is sold separately.",
      "Roblox only plays animations owned by the game's owner, so you publish the 2 included animations yourself (about 2 minutes, steps in the Readme).",
      "Gamepad bindings and on-screen mobile buttons are included.",
    ],
    license:
      "Use it in your own games, including games that earn Robux. Do not resell, share or re-upload it. Full terms are in LICENSE.txt.",
  },
  shots: [
    { file: "title", caption: "The rink", alt: "Roblox avatar next to an ice rink with an 'Ice Skate System' glass sign" },
    { file: "glide", caption: "Lace-up animation", alt: "Avatar crouching to lace up skates at the edge of the rink" },
    { file: "approach", caption: "Blade trails", alt: "Avatar skating toward the camera leaving white blade trails on the ice" },
    { file: "spin", caption: "Spins", alt: "Avatar spinning on the ice with curved blade trails" },
    { file: "trails", caption: "Momentum glide", alt: "Avatar gliding across the open rink" },
    { file: "carve", caption: "Carving turns", alt: "Avatar leaning into a turn on the ice" },
  ],
};

export const AYO_DANCE: ShowcaseBuild = {
  slug: "ayo-dance",
  title: "Ayo Dance System",
  kind: "System",
  status: "coming-soon",
  summary: "Rhythm dance: hit the beat, chain combos and move in sync with the music.",
  shots: [],
};

export const DRIVER_SIMULATOR: ShowcaseBuild = {
  slug: "driver-simulator",
  title: "Driver Simulator System",
  kind: "System",
  status: "coming-soon",
  summary: "Drivable vehicles with simulator-style controls for city and road games.",
  shots: [],
};

export const AIR_HOCKEY: ShowcaseBuild = {
  slug: "air-hockey",
  title: "Air Hockey System",
  kind: "System",
  status: "coming-soon",
  summary: "Table air hockey with puck physics, paddles and scoring.",
  shots: [],
};

export const HAMMER: ShowcaseBuild = {
  slug: "hammer",
  title: "Hammer System",
  kind: "System",
  status: "coming-soon",
  summary: "Swing, hit and smash with a hammer tool, animations and impact effects.",
  shots: [],
};

export const SHOWCASE: readonly ShowcaseBuild[] = [ICE_SKATE, AYO_DANCE, DRIVER_SIMULATOR, AIR_HOCKEY, HAMMER];

export const LIVE_BUILDS = SHOWCASE.filter((b) => b.status === "live" && b.shots.length > 0);
export const COMING_SOON = SHOWCASE.filter((b) => b.status === "coming-soon");
