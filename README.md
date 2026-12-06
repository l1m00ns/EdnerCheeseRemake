<div align="center">

<img src="public/sites/ascent/favicon.svg" width="84" height="84" alt="Ascent.wtf logo" />

<h1>ASCENT.WTF</h1>

<p><strong>Premium game enhancements. Built like a product, not a template.</strong></p>

<p>A dark, high-contrast storefront with nine products, eight game categories, one complete status surface and automatic seasonal themes.</p>

<br />

<img alt="Next.js 16.4.6" src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&amp;logo=nextdotjs&amp;logoColor=white" />
<img alt="React 19.3.1" src="https://img.shields.io/badge/React-19.3.1-149ECA?style=flat-square&amp;logo=react&amp;logoColor=white" />
<img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" />
<img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&amp;logo=tailwindcss&amp;logoColor=white" />
<br />
<img alt="Version 1.0.1" src="https://img.shields.io/badge/version-1.0.1-E11D48?style=flat-square" />
<img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24+-339933?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white" />
<img alt="13 status services" src="https://img.shields.io/badge/status_services-13-22C55E?style=flat-square" />
<img alt="90-day uptime history" src="https://img.shields.io/badge/uptime_history-90_days-0EA5E9?style=flat-square" />
<img alt="3 automatic themes" src="https://img.shields.io/badge/seasonal_themes-3-E11D48?style=flat-square" />

</div>

<p align="center">
  <a href="#at-a-glance">At a glance</a> &nbsp;·&nbsp;
  <a href="#whats-inside">What's inside</a> &nbsp;·&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="#tech-stack">Stack</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick start</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#automatic-seasonal-themes">Themes</a> &nbsp;·&nbsp;
  <a href="#documentation">Docs</a>
</p>

![Ascent.wtf desktop storefront](docs/screenshots/home.jpg)

<p align="center"><sub>Desktop storefront · Christmas palette · fixed platinum lockup and neutral topbar</sub></p>

## At a glance

| Storefront | Status | Seasonal system |
|:--:|:--:|:--:|
| **9 products** across **8 game categories** | **13 services** with **90-day** uptime bars | **3 automatic themes** — Christmas, Halloween, Aurora |
| Category filters, deep links and a persistent cart | Incidents, maintenance, versions and service detail | Resolved from the local date before first paint |
| **Responsive shell** audited from **320 → 1440 px** | One status route for the entire product range | Fixed platinum brand; seasonal accents live in the page |

## What's inside

### Storefront

- Nine products across eight game categories, arranged as a three-column catalogue on desktop.
- Real category filtering with counts, an “All games” reset and deep links such as `/?game=rust#products`.
- Product quick-view dialog with variant selection, quantity, add-to-cart and buy-now flows.
- Search across the catalogue, keyboard-friendly dialogs and `Esc` to close.
- Cart persistence through `localStorage` (`ascent-cart-v1`); cookie dismissal through `ascent-cookie-dismissed`.
- Reviews, FAQ, affiliate and account surfaces. No promo or exit-intent popup.
- All product art, category art, payment marks and the brand lockup are local assets.

### Status

- A single `/status` route instead of separate cheat and spoofer pages.
- **13 services** across game enhancements and hardware tools.
- **90 daily bars** for the platform summary and every individual service.
- Platform status, uptime percentage, version labels, resolved incidents and scheduled maintenance.
- Product logos and status rows link back to the filtered storefront.
- `/status/cheats` and `/status/spoofers` redirect permanently to `/status`.

### Seasonal system

- Three automatic palettes: **Christmas**, **Halloween** and **Aurora**.
- No theme switcher, no saved preference and no flash of the wrong theme: the inline bootstrap sets `data-theme` before paint.
- The **ASCENT.WTF lockup is fixed platinum** in every theme, including the `.WTF` suffix.
- The topbar background, active navigation, cart badge and Discord CTA are neutral on every palette.
- Seasonal colour is reserved for the page experience: hero glow, CTAs, filters and ambient light.

### Shared shell

- One `Header` component is rendered by the storefront and by status, support and legal pages.
- **89 px** tall on desktop, **81 px** on mobile.
- Five links: Store, Products, Status, Support, FAQ.
- Search and cart on the storefront; search/product links on inner pages.
- Discord CTA to `discord.gg/ascentud`.
- Keyboard-accessible mobile menu below 1120 px, with the `ascentud` handle in the Discord row.
- The hero CTAs stack full-width below 640 px; the layout is free of horizontal overflow from 320 to 1440 px.

## Screenshots

| Product catalogue | One status surface |
|:--:|:--:|
| ![Nine-product catalogue with category filters](docs/screenshots/products.jpg) | ![Single 90-day service status page](docs/screenshots/status.jpg) |
| **9 products · 8 categories** | **13 services · 90 days** |

| Support centre | Mobile storefront |
|:--:|:--:|
| ![Support centre and Discord support](docs/screenshots/support.jpg) | ![Ascent.wtf on mobile](docs/screenshots/mobile-home.jpg) |
| **Help centre · FAQ · Discord** | **Compact header · stacked CTAs** |

| Mobile navigation | Seasonal themes |
|:--:|:--:|
| ![Mobile navigation menu](docs/screenshots/mobile-menu.jpg) | ![Halloween seasonal theme](docs/screenshots/theme-halloween.jpg) |
| **Neutral menu · active store state** | **Halloween · pumpkin and violet** |

| Aurora — everyday palette | Full storefront |
|:--:|:--:|
| ![Aurora seasonal theme](docs/screenshots/theme-aurora.jpg) | [Open the full-page storefront reference →](docs/design-references/ascent/home-seasonal-full.png) |
| **Aurora · electric violet** | **All sections in one capture** |

All captures are taken from the production UI. The Christmas window is active in the current season; Halloween and Aurora are verified with simulated dates. The full-page reference and the complete design-reference set are in `docs/design-references/ascent/`.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.4.6 with the App Router and Turbopack |
| UI runtime | React 19.3.1 |
| Language | TypeScript 5, strict mode |
| Styling | Tailwind CSS 4 compiled sheet plus hand-authored theme and chrome layers |
| Primitives | Base UI / local shadcn-style components |
| Icons | lucide-react |
| Font | Plus Jakarta Sans, self-hosted `woff2` |
| Data | Local typed data plus a deterministic status demo |
| Rendering | Every route is prerendered at build time; no runtime API is required |

## Quick start

**Requirements:** Node.js **24+** and npm.

```bash
git clone https://github.com/l1m00ns/EdnerCheeseRemake.git
cd EdnerCheeseRemake
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm run start
```

### Windows one-click helpers

Run these from the repository root:

| File | What it does |
| --- | --- |
| `Install.bat` | Checks Node.js 24+, then installs dependencies with `npm ci` or `npm install`. |
| `Start.bat` | Starts the local development server at `http://localhost:3000`. |
| `Build.bat` | Creates the production build with `npm run build`. |

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build; all routes prerender |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run check` | Lint, typecheck and production build in one pass |

## Routes

| Route | Surface |
| --- | --- |
| `/` | Storefront: hero, 9 products, 8 categories, affiliate, reviews, FAQ |
| `/status` | Platform uptime, 13 services, incidents, maintenance and service detail |
| `/support` | Help centre, FAQ and Discord support |
| `/legal/terms` | Terms of service |
| `/legal/privacy` | Privacy policy |
| `/legal/refunds` | Refund policy |
| `/_not-found` | Themed not-found page |

`/status/cheats` and `/status/spoofers` are permanent redirects to `/status`. All routes are statically prerendered.

## Architecture

```text
layout.tsx
  ├─ inline theme bootstrap → data-theme before paint
  ├─ metadata, Open Graph and JSON-LD
  └─ route
      ├─ / → Storefront → Header, Hero, sections, dialogs
      └─ /status, /support, /legal/[slug] → PageShell → Header, content, SiteFooter
```

```text
src/
├─ app/
│  ├─ layout.tsx              metadata, JSON-LD, theme bootstrap
│  ├─ page.tsx                /
│  ├─ status/page.tsx         /status
│  ├─ support/page.tsx        /support
│  ├─ legal/[slug]/page.tsx   /legal/:slug
│  ├─ not-found.tsx
│  ├─ ascent.css              compiled storefront stylesheet
│  ├─ ascent-theme.css        seasonal tokens and brand lockup
│  ├─ ascent-overrides.css    targeted storefront rules
│  └─ site.css                shared status/support/legal chrome
├─ components/
│  ├─ brand/                  SVG lockup and Discord icon
│  ├─ sites/ascent/           Header, Hero, Storefront, sections, dialogs, data
│  ├─ status/StatusView.tsx
│  ├─ site/SiteChrome.tsx
│  └─ ui/button.tsx
├─ hooks/                     dialog and reveal helpers
├─ lib/                       theme, status, legal, utils
public/sites/ascent/          hero, product art, categories, payment marks, favicons
docs/                         screenshots, design references, research
Install.bat                   Windows dependency installer
Start.bat                     Windows local preview
Build.bat                     Windows production build
```

### Design decisions

- **Static-first:** metadata, product data and status history are build-time data; there is no client API dependency.
- **One chrome:** the header and footer are shared by every route, so the storefront and inner pages feel like one product.
- **Brand constants:** the platinum monogram and `.WTF` suffix never inherit a seasonal accent.
- **Page-level seasons:** only the page content changes colour. The topbar stays structurally and visually neutral.
- **Local assets:** the display font, product boxes, category art and payment marks are served from this repository.

## Automatic seasonal themes

There is no theme switcher and no stored preference. The palette is derived from the visitor's local date in `src/lib/theme.ts`.

| Window | Theme | Primary accent |
| --- | --- | --- |
| 1 December – 2 January | `christmas` | `#e11d48` |
| 1 October – 2 November | `halloween` | `#f97316` |
| Every other date | `aurora` | `#7c5cff` |

```ts
{
  theme: "christmas",
  label: "Christmas",
  start: { month: 12, day: 1 },
  end: { month: 1, day: 2 },
}
```

`SEASON_WINDOWS` is the single source of truth for both the server-side default and the pre-paint bootstrap. Windows are inclusive, support New Year wrapping and update the browser `theme-color` alongside `data-theme`.

All colours resolve through tokens in `src/app/ascent-theme.css`: `--accent-*`, `--accent-2-*`, `--surface-*` and their `-rgb` forms for alpha compositing.

## Storefront behaviour

- Category cards filter the product grid in place, update the heading and count, and expose an “All games” reset.
- Filters produce shareable URLs such as `/?game=rust#products`.
- Product dialogs support variant selection, quantity, add-to-cart and buy-now.
- Cart lines persist in `localStorage` under `ascent-cart-v1`.
- Search filters the catalogue without leaving the page.
- Desktop navigation is visible at 1120 px and above; below that, the same links move into the keyboard-accessible mobile menu.
- The customer panel, account store and affiliate links open the Ascent Discord (`ascentud`).

## Configuration

| What | Where |
| --- | --- |
| Site URL | `src/app/layout.tsx` and `src/components/sites/ascent/data.ts` |
| Discord, support and account URLs | `src/components/sites/ascent/data.ts` |
| Trustpilot URL | `src/components/sites/ascent/data.ts` |
| Seasonal calendar | `src/lib/theme.ts` |
| Legacy status redirects | `next.config.ts` |
| Status history and service data | `src/lib/status.ts` |
| Product and category data | `src/components/sites/ascent/data.ts` |

The demo build requires **no environment variables**. When deploying, update both `SITE_URL` constants to the production domain.

## Status data

`/status` is a static, deterministic demo: 13 services across game enhancements and hardware tools, 90-day uptime bars, platform summary history, version labels, resolved incidents and scheduled maintenance. Product logos and status rows link to the filtered store.

Replace `src/lib/status.ts` with a live incidents/uptime source without changing the page design.

## Deployment

```bash
npm run build
npm run start
```

All routes are prerendered at build time. Deploy the standard Next.js output to any Node.js host that can run `next start`; no database, payment provider or incident API is required for this build. Update `SITE_URL` and the configured social/account links before publishing.

## Quality

`npm run check` runs ESLint, `tsc --noEmit` and the production build. The current local pass is clean and produces **8 static pages**.

The final browser audit covered:

- responsive widths from **320 to 1440 px** with no horizontal overflow on the storefront;
- header heights of **89 px** desktop and **81 px** mobile;
- neutral topbar and fixed brand rendering across Christmas, Halloween and Aurora;
- the full 9-product catalogue, 13-service status page and mobile navigation.

The complete browser QA record is in [`docs/design-references/verification.json`](docs/design-references/verification.json). The refreshed screenshot set lives in [`docs/screenshots/`](docs/screenshots/) and [`docs/design-references/ascent/`](docs/design-references/ascent/).

## Documentation

- [Brand and product brief](docs/research/ascent/brief.md)
- [Browser verification record](docs/design-references/verification.json)
- [README screenshot set](docs/screenshots/)
- [Design reference captures](docs/design-references/ascent/)

## Scope

- Status history, incidents and maintenance entries are deterministic demo data in `src/lib/status.ts`; there is no live incidents backend.
- Checkout is a front-end simulation. No payment provider or order API is connected.
- The customer panel, account store and affiliate destination open Discord; authenticated experiences are not implemented here.
- Legal copy is a usable template, not legal advice.
- Game names, logos and marks belong to their respective owners. Product art in this build was generated for the Ascent rebrand.

## Credits

Built for **Ascent.wtf**. The storefront, status surface and design system are implemented in this repository. Product art and the Ascent identity were created for this build.

## License

MIT, as declared in `package.json`.

<p align="center"><sub>Project version: <strong>v1.0.1</strong> · <a href="https://github.com/l1m00ns/EdnerCheeseRemake/releases/tag/v1.0.1">Release notes</a></sub></p>

<p align="center"><sub><a href="https://discord.gg/ascentud">Discord</a> · <a href="https://www.tiktok.com/@ascentwtf">TikTok</a> · <a href="https://www.youtube.com/@ascentwtf">YouTube</a> · <a href="https://github.com/l1m00ns/EdnerCheeseRemake">GitHub</a></sub></p>
