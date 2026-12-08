import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Set SITE_URL in the host's environment variables once the real domain is live.
// Until then it falls back to the Netlify site URL (URL) or Vercel production URL, then a placeholder.
const site =
  process.env.SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://rebelworks.example");

export default defineConfig({
  site,
  integrations: [sitemap()],
});
