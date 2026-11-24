// Generates public/og.png (1200x630) for social sharing. Run: node scripts/make-og.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const W = 1200, H = 630;
const mark = await sharp(readFileSync("public/assets/rebel-works-wordmark-h.svg"), { density: 300 })
  .resize({ width: 820 })
  .png()
  .toBuffer();
const meta = await sharp(mark).metadata();

const tagline = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="120">
     <text x="50%" y="52" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="40" fill="#ffffff">Custom Roblox maps, systems &amp; assets</text>
     <text x="50%" y="100" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="28" fill="#291e2e">Commissions open · Worldwide</text>
   </svg>`
);

await sharp({ create: { width: W, height: H, channels: 4, background: "#f81f1f" } })
  .composite([
    { input: mark, left: Math.round((W - 820) / 2), top: Math.round(240 - meta.height / 2) },
    { input: tagline, left: 0, top: 370 },
  ])
  .png()
  .toFile("public/og.png");
console.log("wrote public/og.png");
