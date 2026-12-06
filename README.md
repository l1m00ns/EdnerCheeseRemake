# Ascent.wtf

Storefront, service-status and support frontend for **Ascent.wtf** — premium gaming enhancements. The interface is a dark, high-contrast gaming store with automatic seasonal palettes and a single, complete status surface.

Built with Next.js 16 (App Router), React 19 and TypeScript. The storefront styling is compiled ahead of time, with hand-authored CSS layers for theming and the status/support pages.

## Screenshots

| Storefront | Product catalogue |
| --- | --- |
| ![Ascent.wtf storefront](docs/screenshots/home.jpg) | ![Nine-product catalogue with category filters](docs/screenshots/products.jpg) |
| **Service status** | **Support centre** |
| ![Single 90-day service status page](docs/screenshots/status.jpg) | ![Support centre](docs/screenshots/support.jpg) |
| **Mobile storefront** | **Mobile navigation** |
| ![Ascent.wtf on mobile](docs/screenshots/mobile-home.jpg) | ![Mobile navigation menu](docs/screenshots/mobile-menu.jpg) |
| **Halloween theme** | **Aurora theme** |
| ![Halloween seasonal theme](docs/screenshots/theme-halloween.jpg) | ![Aurora seasonal theme](docs/screenshots/theme-aurora.jpg) |

All captures are from the production UI. The Christmas theme is active during the current seasonal window; Halloween and Aurora are verified with simulated dates.

## Run

Requires Node.js 24+.

```bash
npm install
npm run dev
# http://localhost:3000
```

| Script              | Purpose                                 |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Development server                      |
| `npm run build`     | Production build (all routes prerender) |
| `npm run start`     | Serve the production build              |
| `npm run lint`      | ESLint                                  |
| `npm run typecheck` | `tsc --noEmit`                          |
| `npm run check`     | Lint + typecheck + production build     |

## Routes

| Route              | Page                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| `/`                | Storefront: hero, 9 products, 8 categories, affiliate, reviews, FAQ  |
| `/status`          | One status page: platform uptime, 13 services, incidents, maintenance |
| `/support`         | Help centre, FAQ and Discord support                                 |
| `/legal/terms`     | Terms of service                                                     |
| `/legal/privacy`   | Privacy policy                                                       |
| `/legal/refunds`   | Refund policy                                                        |
| any other path     | Themed not-found page                                                |

`/status/cheats` and `/status/spoofers` are permanent redirects to `/status`. All pages are statically prerendered.

## Header

`src/components/sites/ascent/Header.tsx` is the only header. It is rendered by the storefront and by `PageShell` for status, support and legal pages:

- 89 px tall on desktop, 81 px on mobile;
- five links — Store, Products, Status, Support, FAQ — with active state from the current path;
- search and cart actions on the storefront, search/product links on inner pages;
- a Discord CTA pointing to `discord.gg/ascentud`;
- a keyboard-accessible mobile menu below 1120 px with `ascentud` in the Discord row.

## Automatic seasonal themes

There is no theme switcher and no saved theme preference. `src/lib/theme.ts` resolves the palette from the visitor's local date before first paint:

| Window                    | Theme       | Primary accent |
| ------------------------- | ----------- | -------------- |
| 1 December – 2 January    | `christmas` | `#e11d48`      |
| 1 October – 2 November    | `halloween` | `#f97316`      |
| Every other date          | `aurora`    | `#7c5cff`      |

Edit `SEASON_WINDOWS` to change the dates. The inline bootstrap is generated from the same array, sets `data-theme` on `<html>` before paint, and updates the browser `theme-color`. Windows are inclusive and can wrap across New Year. All colours resolve through CSS variables: `--accent-*`, `--accent-2-*`, `--surface-*` and their `-rgb` forms for alpha compositing. The palettes live in `src/app/ascent-theme.css`; targeted fixes are in `ascent-overrides.css` and shared page chrome in `site.css`.

## Storefront behaviour

- Nine products across eight game categories, shown three-up on desktop and filtered by `gameId`.
- Clicking a category card filters the product grid in place, updates the heading/count, and shows an “All games” reset chip.
- Game links support deep links such as `/?game=rust#products`.
- Product cards open a detail dialog with option selection, quantity, add-to-cart and buy-now.
- Cart state persists in `localStorage` (`ascent-cart-v1`); the cookie notice persists dismissal under `ascent-cookie-dismissed`.
- Header search filters the catalogue; `Esc` closes the dialog.
- The customer panel, account store and community links open the Ascent Discord (`ascentud`).
- The promo/exit-intent pop-up has been removed.

## Project structure

```text
src/
  app/
    page.tsx, layout.tsx
    ascent.css, ascent-theme.css, ascent-overrides.css, site.css
    status/, support/, legal/[slug]/, not-found.tsx
  components/
    brand/BrandLogo.tsx
    sites/ascent/       storefront sections, dialogs, Header, CookieNotice
    status/StatusView.tsx
    site/SiteChrome.tsx shared status/support/legal chrome
    ui/                 shared primitives
  lib/
    status.ts, legal.ts, theme.ts, utils.ts
public/sites/ascent/    brand art, nine product boxes, categories, payment marks
docs/                   brief, design references and verification
```

## Status data

`/status` is a static, deterministic demo: 13 services across game enhancements and hardware tools, 90-day uptime bars, platform summary history, version labels, resolved incidents and scheduled maintenance. Product logos and status rows link to the filtered store. Replace `src/lib/status.ts` with a live incidents/uptime source without changing the page design.

## Verification

`npm run check` runs ESLint, `tsc --noEmit` and the production build. The last browser QA pass reported:

- 0 console errors and 0 page errors;
- 0 horizontal overflow at 1440×1000, 1024×900 and 390×844, including status, support and legal mobile pages;
- header 89 px at 1440/1024 and 81 px at 390;
- nine products and eight categories, with every game filter returning the expected products;
- 13 status services and 90 bars for the summary and each service chart;
- automatic Christmas, Halloween and Aurora themes verified with simulated dates;
- product dialog, add-to-cart, cart, search, FAQ, cookie dismissal and mobile menu all exercised.

Current screenshots are in `docs/design-references/ascent/`; machine-readable results are in `docs/design-references/verification.json`, and the design rationale is in `docs/research/ascent/brief.md`.

## Notes

- Status data, incidents and uptime histories are deterministic demo data in `src/lib/status.ts`; there is no live incidents backend.
- Checkout is a front-end simulation. No payment provider or order API is connected.
- The customer panel and account store links point to Discord; those authenticated experiences are not implemented here.
- Legal copy is a usable template, not legal advice.
- Game names, logos and marks belong to their respective owners. Product art in this build was generated for the Ascent rebrand.
