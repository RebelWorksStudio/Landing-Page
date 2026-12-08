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
}

export const ICE_SKATE: ShowcaseBuild = {
  slug: "ice-skate",
  title: "Ice Skate System",
  kind: "System",
  status: "live",
  summary:
    "Lace up, glide, carve and spin on a full ice rink. Momentum-based skating with blade trails on the ice, lace-up animation and smooth turns.",
  videoUrl: "https://www.youtube.com/watch?v=V0PeuIlzfz4",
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
