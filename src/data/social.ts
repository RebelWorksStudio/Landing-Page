/** Official Rebel Works accounts. Used by the footer, the TikTok CTA and JSON-LD `sameAs`. */
export interface SocialLink {
  name: string;
  url: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: "YouTube", url: "https://www.youtube.com/@rebelworksstudio" },
  { name: "TikTok", url: "https://www.tiktok.com/@rebelworksstudio" },
  { name: "Sketchfab", url: "https://sketchfab.com/RebelWorksStudio" },
  { name: "GitHub", url: "https://github.com/RebelWorksStudio" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597371111470" },
];

export const TIKTOK_URL = "https://www.tiktok.com/@rebelworksstudio";
