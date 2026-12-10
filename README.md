# Mariners Church Website Reconstruction

A high-fidelity, locally runnable, fully editable React + TypeScript + Vite reconstruction of [marinerschurch.org](https://www.marinerschurch.org/).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

For a production build:

```bash
npm run build
npm run preview
```

## Architecture & Editability

- **Design Tokens**: [`src/styles/tokens.css`](src/styles/tokens.css) — Brand colors (`#e46c63`, `#39a1b1`, `#7bc7cf`, `#3364a0`, `#1a374f`, `#9ec73f`, `#69757b`), typography (`Arno Pro` / `Gotham`), container widths, border radii, shadows, and animation timings.
- **Separated Stylesheets**:
  - `src/styles/base.css` — Local `@font-face` (`GothamBook.woff`, `GothamMedium.woff`), typography hierarchy, buttons, play buttons, arrows, and form controls.
  - `src/styles/animations.css` — Configurable Ken Burns hero motion, AOS scroll-reveal transitions, and `prefers-reduced-motion` support.
  - `src/styles/layout.css` — Sticky/transparent/dark/plain Header, Locations dropdown, Full-Screen Mega Menu & `<768px` slide-out Mobile Drawer, Split Teal/Charcoal Footer, Cookie Banner, and Modals.
  - `src/styles/home.css` — All 7 Homepage bands including overlapping hero cards, 3-panel Weekend Experience grid carousel, rotating Transformational Loop, Our Stories, and 16-column staggered Instagram Feed collage.
  - `src/styles/pages.css` — Inner page templates (`/visit/`, `/messages/`, `/series/:slug/`, `/join-a-group/`, `/give/`, `/about-mariners/`, `/the-loop/`, `/events/`, `/contact-us/`, `/leadership/`, `/statement-of-faith/`, `/the-weekly/`, and all 17 campus pages).
- **Local Visual Assets**: Stored in `public/assets/home/` (`home-1` through `home-29`), `public/assets/shared/` (`shared-1` through `shared-7`), and `public/fonts/`, indexed centrally in [`src/data/assets.ts`](src/data/assets.ts) for one-line replacement.
- **Site Content**: Centralized in [`src/data/siteData.ts`](src/data/siteData.ts).

## Third-Party Integrations Configuration

Configured in [`src/config/integrations.ts`](src/config/integrations.ts). Optional environment variables (`.env`) for connecting live external SaaS portals:

- `VITE_PUSHPAY_MERCHANT_KEY` — Live Pushpay checkout widget on `/give/`
- `VITE_ENGIVEN_ORG_ID` — Engiven Crypto & Stock donation modals on `/give/`
- `VITE_ROCK_RMS_API_URL` & `VITE_ROCK_RMS_API_KEY` — Live Rock RMS events & The Weekly newsletter sync
- `VITE_IG_ACCESS_TOKEN` — Real-time Instagram Graph API feed (defaults to locally cached `@marinerschurch` media)
- `VITE_FORMILLA_GUID` — Formilla Live Chat widget
