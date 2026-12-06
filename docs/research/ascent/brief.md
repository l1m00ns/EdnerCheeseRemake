# Ascent.wtf — brand and product brief

Status: implemented December 2026.

## Direction

Ascent.wtf is a premium gaming-enhancement storefront. The visual language is dark, high-contrast and product-led: large game key art, tight typography, a single strong accent per theme, and restrained surfaces so product art stays dominant.

The brand mark is code-native: a geometric **A** monogram with a fixed platinum finish, paired with the `ASCENT.WTF` wordmark. The `.WTF` suffix uses a fixed muted platinum tone, so the lockup stays identical across every seasonal theme. The mark is used in the shared header, footer and favicon set.

Typography is Plus Jakarta Sans, served locally, with wide tracking on labels and tight tracking on display headings.

## Palette system

Themes are implemented as token sets in `src/app/ascent-theme.css`, switched by `data-theme` on the `<html>` element.

| Token group | Role |
| --- | --- |
| `--accent-50…950` | Primary interactive accent, glows, gradients and page-level active states |
| `--accent-2-*` | Seasonal secondary accent for ambient light and supporting details |
| `--surface-0…3` | Page, card, raised-card and border surfaces |
| `--accent-*-rgb`, `--surface-*-rgb` | Channel triplets for alpha compositing in compiled utilities |

### Automatic seasonal calendar

There is no manual theme selector. `src/lib/theme.ts` owns `SEASON_WINDOWS` and resolves a theme from the visitor's local date before the first paint. The same array generates the inline bootstrap, so the configured dates and the applied theme cannot drift apart.

| Window | Theme |
| --- | --- |
| 1 December – 2 January | Christmas |
| 1 October – 2 November | Halloween |
| Every other date | Aurora |

Dates are inclusive and support windows that wrap across New Year. Edit `SEASON_WINDOWS` to change the programme.

### Aurora — default

Blue-violet `#7c5cff` with blue `#4478ff`. Near-black blue surfaces, violet ambient glows and a cool-neutral text ramp. This is the everyday brand expression.

### Christmas — refined holiday red

Crimson `#e11d48` with restrained gold `#e8b64b`. Surfaces shift to a deep wine tone rather than pure red, so the page stays premium instead of decorative. Gold is reserved for small secondary details; the lockup and topbar stay fixed platinum. Red carries page CTAs, active states and ambient light. Category and supporting art receive a red-family correction so seasonal assets sit inside the palette.

### Halloween — pumpkin and violet

Pumpkin orange `#f97316` with violet `#a855f7`. Orange drives the page actions and glow; violet appears in the secondary ambient light and supporting details. Surfaces move to a dark umber. The result is seasonal without relying on cartoon imagery.

Health colours on status pages (green operational, amber degraded, red outage) are deliberately independent of the accent so status semantics remain readable in every theme.

## Information architecture

### Storefront

`/` keeps the commerce flow: hero with product key art, nine trending products in a three-up grid, eight category cards, account-store callout, trust/why-us block, affiliate programme, reviews, FAQ and a full footer. Products open detail dialogs with licence selection, quantity and cart. Search and cart are client-side.

Category cards filter the product grid by `gameId` in place. The active game changes the section heading and product count, shows a reset chip, and can be deep-linked with `?game=…#products`. Every game returns a real subset; “Rob Run” returns two products, the other seven return one each.

The promo/exit-intent offer has been removed. Customer panel, account store and community destinations point to the Ascent Discord (`ascentud`). Categories, products, FAQ, status, support and legal links stay internal.

### Shared chrome

`Header.tsx` is the single topbar for the storefront and all inner pages. It carries five links (Store, Products, Status, Support, FAQ), an active state from the current path, search/cart actions, a Discord CTA and a mobile menu below 1120 px. It is 89 px tall on desktop and 81 px on mobile. The glass background, active navigation state, cart badge and Discord CTA are a fixed neutral charcoal/platinum in every theme, so the topbar is visually identical across seasons. Search and cart are interactive on the storefront and link to products on status/support/legal pages.

### Status

`/status` is the complete status surface, not an index of sub-pages:

- platform summary with headline uptime and 90 small bars;
- 13 services across game enhancements and hardware tools;
- product logo, version, relative update time, health pill and 90 bars per service;
- resolved incidents and scheduled maintenance;
- grouped uptime summaries and a Discord follow CTA.

`/status/cheats` and `/status/spoofers` permanently redirect to `/status`. The status system is a static, deterministic demo: seeded 90-day histories with operational, partial and outage days, version labels, and incident/maintenance entries. `src/lib/status.ts` can be replaced by a live incidents API without changing the page design.

### Support, legal and errors

`/support` is a help centre with a searchable FAQ, response-time expectations and Discord escalation. `/legal/terms`, `/legal/privacy` and `/legal/refunds` render long-form policy templates from `src/lib/legal.ts`. The themed 404 reuses the site chrome and links back to the store and support.

## Interaction and accessibility decisions

- The seasonal theme is resolved before first paint; there is no flash and no selector to manage.
- The shared header keeps active states, keyboard focus, a body-scroll lock in the mobile menu and Escape-to-close.
- The mobile menu exposes the Discord handle `ascentud`.
- Focus states, native dialog semantics, escape-to-close and reduced-motion handling are retained from the storefront shell.
- No horizontal overflow at 1440, 1024 or 390 px on the storefront or inner pages.
- Theme changes update the browser `theme-color` and seasonal art filters.

## Assets

- Brand mark and favicons: `public/sites/ascent/favicon.svg`, PNG favicons and Apple touch icon.
- Product boxes: nine generated WebP images in `public/sites/ascent/products/*-box.webp`.
- Game categories: eight generated key-art tiles.
- Hero, why-us, affiliate and payment art: `public/sites/ascent/`.
- Verified screenshots: `docs/design-references/ascent/`.

## Constraints and follow-ups

- Status data is illustrative until connected to a monitoring source.
- Checkout is a front-end simulation; no payment or fulfilment integration exists.
- Customer panel and account store are Discord destinations, not built applications.
- Legal text should be reviewed by counsel before production use.
- Game titles and marks remain the property of their owners.
