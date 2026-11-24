import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Set SITE_URL in Vercel (Project Settings → Environment Variables) once the real domain is live.
// Until then it falls back to the Vercel production URL if present, then a placeholder.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://rebelworks.example");

export default defineConfig({
  site,
  integrations: [sitemap()],
});
