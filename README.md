# Rebel Works — Landing Page

The official website of **Rebel Works Studio**: ready-made Roblox systems, standalone 3D assets and custom commissions.

**Live:** https://rebelworksstudio.netlify.app

![Astro](https://img.shields.io/badge/Astro-7-ff5d01?logo=astro&logoColor=white)
![Netlify](https://img.shields.io/badge/deployed%20on-Netlify-00c7b7?logo=netlify&logoColor=white)
![Static](https://img.shields.io/badge/output-static-291e2e)

---

## Contents

- [Pages](#pages)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Adding a new system](#adding-a-new-system)
- [SEO & Search Console](#seo--search-console)
- [Analytics](#analytics)
- [Deployment](#deployment)
- [Development notes](#development-notes)
- [Logo credits](#logo-credits)

---

## Pages

| Route | Source | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Landing page: hero, services, packages, builds, toolkit, contact |
| `/systems` | `src/pages/systems/index.astro` | Catalogue of every system, live and coming soon |
| `/systems/<slug>` | `src/pages/systems/[slug].astro` | Product page per system for sale (price, video, features, setup, controls, license) |
| `/assets` | `src/pages/assets.astro` | 3D models sold on their own, with an in-page Sketchfab viewer |
| `/pass` | `src/pages/pass.astro` | **Rebel Pass** order form: builds a brief the visitor sends on Discord or by email |
| `/robots.txt` | `src/pages/robots.txt.ts` | Allows all crawlers, points to the sitemap |
| `/sitemap-index.xml` | generated | Built by `@astrojs/sitemap` |

### How a sale flows

```
Packages ──► Full Systems ──► /systems ──► /systems/<slug> ──► Buy on BuiltByBit
         ├─► Assets Only  ──► /assets  ──► Ask to buy ──┐
         └─► Custom Order ──────────────────────────────┴──► /pass ──► Discord DM or email
```

"Ask to buy" buttons open `/pass` with the form already filled in (`/pass?type=asset&item=Dance%20Floor`).

---

## Tech stack

- **[Astro 7](https://astro.build)**, fully static output, no server or database
- **Plain CSS** with design tokens in `src/styles/global.css`
- **Vanilla JS** for the isometric illustrations, the mobile menu, copy buttons and the Rebel Pass
- **@astrojs/sitemap** for the sitemap
- Hosted on **Netlify**

Brand palette: grey `#291e2e`, lime `#bbf555`, red `#f81f1f`, blue `#3770ff`. Typeface: Plus Jakarta Sans.

---

## Getting started

Requires **Node.js 22.23.4 or newer** (Astro 7). Tested on Node 24 and 26.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

Copy `.env.example` to `.env` for local builds that need environment variables (see [Analytics](#analytics)).

---

## Project structure

```
Landing-Page/
├── public/
│   ├── assets/                  # images, brand SVGs, showcase frames, 3D thumbnails (served at /assets/...)
│   ├── google<id>.html          # Google Search Console verification (do not delete)
│   └── og.png                   # social share image
├── scripts/
│   └── make-og.mjs              # regenerates public/og.png
├── src/
│   ├── assets/logos/            # toolkit logos, inlined as SVG
│   ├── components/
│   │   ├── Packages.astro       # the 3 ways to buy
│   │   ├── Showcase.astro       # "Recent Builds" on the homepage
│   │   ├── SiteFooter.astro     # footer for inner pages
│   │   └── Toolkit.astro        # "Our Toolkit" logo wall
│   ├── data/                    # ← all editable content lives here
│   │   ├── contact.ts           # email + Discord username
│   │   ├── showcase.ts          # systems: copy, price, buy link, product page details
│   │   ├── packages.ts          # package cards + BuiltByBit store URL
│   │   ├── assets.ts            # standalone 3D models (Sketchfab)
│   │   └── social.ts            # social links
│   ├── layouts/Base.astro       # <head>: SEO, Open Graph, JSON-LD, analytics, verification
│   ├── pages/                   # one file per route
│   ├── scripts/
│   │   ├── home.js              # isometric scenes, mobile menu, order panel
│   │   ├── pass.js              # Rebel Pass form and ticket
│   │   └── copy.js              # shared "Copy" buttons
│   └── styles/
│       ├── global.css           # tokens, shared components, Pass page
│       ├── home.css             # homepage
│       ├── assets.css           # /assets and the shared top bar
│       └── product.css          # /systems and product pages
├── astro.config.mjs
└── package.json
```

---

## Editing content

Almost everything is data. Change the file, rebuild, deploy.

| I want to change… | Edit |
|---|---|
| Email or Discord username | `src/data/contact.ts` |
| A system's description, features, price | `src/data/showcase.ts` |
| The BuiltByBit link of a system | `buyUrl` in `src/data/showcase.ts` |
| Package cards | `src/data/packages.ts` |
| BuiltByBit store link (assets page and packages) | `BUILTBYBIT_URL` in `src/data/packages.ts` |
| 3D assets, prices, Sketchfab models | `src/data/assets.ts` |
| Social links (footer, JSON-LD) | `src/data/social.ts` |
| Toolkit logos | `src/assets/logos/` + `src/components/Toolkit.astro` |

**Prices** are in USD. Leave a price `null` until it is decided: the site then shows a note instead of a made-up number.

**Buy buttons** fall back automatically. While `buyUrl` is empty, product pages show *Ask to buy* (opens the Rebel Pass). Once it is filled in, they switch to *Buy on BuiltByBit*.

---

## Adding a new system

1. Add frames to `public/assets/showcase/<slug>/` as `<name>-640.webp` and `<name>-1280.webp` (16:9).
2. In `src/data/showcase.ts`, fill in the build: `status: "live"`, `videoUrl`, `shots`, `features`, `note`.
3. To sell it, add `price` and a `product` block (`included`, `setup`, `controls`, `requirements`, `license`, `version`).
   A page at `/systems/<slug>` is generated automatically, and it joins the sitemap.
4. Paste the BuiltByBit link into `buyUrl` once the listing is approved.

Systems that are not ready stay as `status: "coming-soon"` and show as cards on `/systems` and the homepage.

---

## SEO & Search Console

Included out of the box:

- Title, description and canonical URL per page
- Open Graph and Twitter cards (`public/og.png`, regenerated with `node scripts/make-og.mjs`)
- JSON-LD: `ProfessionalService` on the homepage, `Product` on product pages (with an `Offer` once a buy link exists)
- `robots.txt` and an automatic `sitemap-index.xml`

**Safe indexing.** Only production deploys are `index, follow`. Deploy previews and `npm run dev` are `noindex` automatically (see `src/layouts/Base.astro`).

**Search Console.** The site is verified as a *URL-prefix* property (`https://rebelworksstudio.netlify.app/`) using both the HTML file in `public/` and the meta tag in `Base.astro`. Keep both in place. After verifying, submit `sitemap-index.xml` under *Sitemaps*.

> A *Domain* property cannot be used on `*.netlify.app`, because it needs a DNS record on a domain you own.

**Custom domain.** Set `SITE_URL` (for example `https://rebelworks.id`) in Netlify so canonical URLs, the sitemap and Open Graph use it. Without it, the Netlify URL is used.

---

## Analytics

Google Analytics 4 / Google Tag Manager loads **only on production deploys** (Netlify `CONTEXT=production`, Vercel `VERCEL_ENV=production`). Never in dev or previews.

1. Copy your tag ID from Google Analytics: a Tag Manager container (`GTM-XXXXXXX`) or a measurement ID (`G-XXXXXXX`).
2. In Netlify: *Site configuration → Environment variables*, add `PUBLIC_GA_ID`.
3. Redeploy, then check *Reports → Realtime* while visiting the site.

Without `PUBLIC_GA_ID` no tag is loaded. A malformed ID fails the build on purpose.

---

## Deployment

The site deploys to **Netlify** on every push to `main`.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Environment variables | `PUBLIC_GA_ID`, optional `SITE_URL` |

No adapter is needed: the output is fully static.

---

## Development notes

- **Curly braces in markup.** In `.astro` files `{` and `}` start an expression. The Lua sample on `/pass` uses `&#123;` and `&#125;` for that reason.
- **Illustrations are drawn in JavaScript.** Elements with `data-scene` or `data-art` are filled with SVG by `home.js`. Add a new scene to the `scenes` object, then use its name in the markup.
- **Paths.** Assets are referenced from the root (`/assets/...`). Pages link with clean URLs (`/pass`, `/systems`, `/#contact`), never `.html`.
- **Contact without a backend.** The Rebel Pass is not submitted to a server. The visitor copies it to a Discord DM or sends it with a pre-filled email.
- **Heavy embeds load on click.** The Sketchfab viewer and the YouTube player only load when the visitor asks for them.

---

## Logo credits

Toolkit logos live in `src/assets/logos/`. Single-colour logos use `fill="currentColor"` so they follow the tile colour.

| Logo | Source |
|---|---|
| Roblox, Lua, Figma, Git, GitHub, Discord | [Simple Icons](https://simpleicons.org) |
| Luau | Wikimedia Commons (`Luau_Logo_(Programming_Language).svg`) |
| Blender | Wikimedia Commons (`Blender_logo_no_text.svg`) |
| VS Code | Wikimedia Commons |
| ArtCraft | getartcraft.com (`artcraft-icon.svg`, recoloured white) |
| Azul | traced by hand from the PNG on azul.ransomwave.games |
| Remotion | official brand package, [remotion-dev/remotion](https://github.com/remotion-dev/remotion/tree/main/packages/brand) (recoloured to `currentColor`) |

All logos are trademarks of their owners and are shown only to list the tools we use. They do not imply a partnership. Check each brand's guidelines before using them in promotional material.

---

© 2026 Rebel Works Studio. All rights reserved. Not affiliated with Roblox Corporation.

Questions: rebelworkstudio@gmail.com
