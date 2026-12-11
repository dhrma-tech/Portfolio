<p align="center">
  <a href="https://dharma-phi.vercel.app">
    <img src="docs/readme/hero.webp" alt="Portfolio: the word Portfolio and the line Dharmaraj Aparadh's projects, work and writing, next to a screenshot of the site with a night-sky banner over Mount Fuji, a torii gate and the profile card." width="100%">
  </a>
</p>

<h1 align="center">Portfolio</h1>

<p align="center">
  <b>Dharmaraj Aparadh's projects, work and writing.</b><br>
  <a href="https://dharma-phi.vercel.app"><b>Open the portfolio →</b></a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#limits">Limits</a>
</p>

<p align="center">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-e8577c?style=flat-square&labelColor=0b0b0f">
  <img alt="Two modes: Ink and Sakura" src="https://img.shields.io/badge/modes-Ink_·_Sakura-e8577c?style=flat-square&labelColor=0b0b0f">
  <img alt="Data from ONE" src="https://img.shields.io/badge/data-ONE_public_API-e8577c?style=flat-square&labelColor=0b0b0f">
</p>

<!-- product-summary:start -->
This is the personal portfolio of Dharmaraj Aparadh: projects with case studies, work, a Now page and an Ask box that answers from the site's own content. Profile and project facts come from [ONE](https://github.com/dhrma-tech/ONE)'s public API, so each repo's manifest, ONE and this site stay in sync. It has two display modes, switched like dark and light: **Ink**, a calm single column, and **Sakura**, a full-width bento with Japanese art direction.
<!-- product-summary:end -->

![Portfolio: the Sakura mode home page with a night-sky banner over Mount Fuji and a torii gate, the profile card, an Open to internships card listing Crabwalk and Rocky, and the first row of projects.](docs/readme/screenshot-main.webp)

## What it does

| Feature | What you get |
| --- | --- |
| **Projects** | Every project with its status, links and GitHub stats from ONE, plus an MDX case study, cover and alt text per project. |
| **Two modes** | Ink (paper and ink, accent `#FF4F00`, Inter Tight) and Sakura (black and lavender, blossom pinks, Shippori Mincho B1). The mode is shareable with `?mode=` and remembered in a cookie. |
| **Themes and keys** | Light and dark in both modes; `m` switches mode, `d` theme, Ctrl or Cmd + K opens the command palette. Switching runs in a View Transition (instant under reduced motion). |
| **Now** | Current items and an availability badge from the portfolio database. |
| **Ask** | Questions answered from an index of the site's content. |
| **Live from ONE** | Public stats from ONE, plus view counts per page. |

## Screens

<table>
  <tr>
    <td width="50%"><img src="docs/readme/screenshot-projects.webp" alt="Projects index: all 13 projects as cards with covers, status, year and stack, filterable by AI and workflows or web."></td>
    <td width="50%" align="center"><img src="docs/readme/screenshot-mobile.webp" width="300" alt="The portfolio on a phone: the Ink and Sakura switch, a theme toggle and the Mount Fuji banner with the profile photo."></td>
  </tr>
</table>

## Run locally

Needs Node.js 20 or newer. The app lives in [`portfolio/`](portfolio).

```bash
git clone https://github.com/dhrma-tech/Portfolio.git
cd Portfolio/portfolio
npm install
npm run dev
```

Then open http://localhost:3000. Without `ONE_API_URL` and `PORTFOLIO_DATABASE_URL`, content falls back to `data/snapshot.json` and the local data files, and database-backed parts (view counts, Ask logs) stay hidden.

<details>
<summary>All commands</summary>

| Script | What it does |
| --- | --- |
| `npm run typecheck` / `lint` / `test` | tsc, ESLint 9, Vitest (unit) |
| `npm run build` then `npm run test:e2e` | Playwright against `next start` (mode cookie, `?mode=`, no-flash paint, keys, axe in all 4 combinations) |
| `npm run lighthouse` | Mobile Lighthouse for Home in both modes → `docs/lighthouse/` (needs a running server on :3100) |
| `npm run screenshots` | Every page × 1440/390 × ink/sakura × light/dark → `docs/screenshots/v3/all/` (gitignored) |
| `node scripts/capture-covers.mjs [slug…]` | Real screenshots of live projects → `public/projects/<slug>/cover.jpg` |
| `npm run index-content` | Rebuild the Ask knowledge base |
| `npm run snapshot` | Refresh `data/snapshot.json` (runs before every build) |

</details>

## How it works

- `<html data-mode="ink|sakura">` is rendered on the server. `proxy.ts` rewrites `/x` to the prerendered `/{mode}/x` from `?mode=` (shareable, stored in the `mode` cookie) or the cookie; `/ink/*` and `/sakura/*` redirect to the clean URL. The old name `pixel` (query, cookie or path) still works and is upgraded to `sakura`.
- Theme is a class on `<html>` (`light` / `dark`) set by a tiny head script before paint (stored theme, else OS in Ink, dark in Sakura).
- Only three components have per-mode variants (hero, project grid, footer); everything else is one tree styled by `[data-mode]` CSS.
- All reads go through `lib/data/` (zod-typed, async: `getProfile`, `getProjects`, `getExperience`, `getNow`, `getStats`, …). ESLint blocks direct imports of `data/*` elsewhere.

| Data | Source | Fallback |
| --- | --- | --- |
| Profile, experience, education, certifications, skills | ONE `GET /api/public/profile` (`ONE_API_URL`, cached 5 min, tag `profile`) | `data/snapshot.json`, then `data/*.ts` |
| Which projects, their facts, order, status, links, GitHub stats | ONE `GET /api/public/projects` (tag `projects`), merged by slug with `content/projects/<slug>.mdx` (case study, cover, alt text) | `data/snapshot.json`, then the MDX alone |
| Now items, availability badge | `portfolio.now_items` / `site_settings` (tags `now`, `profile`) | `data/now.ts`, no date |
| View counts, Ask index and logs | `portfolio.*` via `PORTFOLIO_DATABASE_URL` (`lib/db.ts`, role `portfolio_server`, transaction pooler) | hidden |
| Live from ONE | ONE `GET /api/public-stats` (tag `stats`) | hidden |

`npm run snapshot` refreshes `data/snapshot.json`; an endpoint that fails keeps its old copy. ONE calls `POST /api/revalidate` with `x-revalidate-secret` and `{"tags": ["projects", "profile", "stats"]}` after each sync; only `projects`, `profile`, `stats`, `now` and `portfolio-public` are honoured (no body = all). The tables and the `portfolio_server` role are ONE's migration `0006_portfolio.sql`; see ONE's `docs/PORTFOLIO-DB.md`.

| Layer | Tech |
| --- | --- |
| App | Next.js 16 (App Router, React 19), Tailwind CSS 3, MDX (`next-mdx-remote`) |
| Data | ONE's public API, Postgres in ONE's Supabase project, Upstash Redis for rate limits |
| Ask | Google GenAI over the content index |
| Hosting | Vercel, with Vercel Analytics and Speed Insights |
| Tests | Vitest, Playwright + axe, Lighthouse |

Design notes: [`portfolio/docs/03-two-modes.md`](portfolio/docs/03-two-modes.md) (mode system) and [`portfolio/docs/04-sakura-gap.md`](portfolio/docs/04-sakura-gap.md) (Sakura, measured against heyalok.com). The detailed app README is [`portfolio/README.md`](portfolio/README.md).

## Limits

- Most content comes from ONE. Without ONE's API and database, the site runs from the committed snapshot and hides views, Ask logs and live stats.
- It is a personal site: the code is public for reference, not packaged as a template.

## Credits

- Fonts, all SIL OFL 1.1 and self-hosted: Inter, Inter Tight, Instrument Serif and Shippori Mincho B1 via `next/font/google`; Geist Mono via `next/font/local` (`app/fonts/`, licence alongside).
- Sakura's art direction is measured against heyalok.com (see `portfolio/docs/04-sakura-gap.md`).

Built by **Dharmaraj Aparadh** ([@dhrma-tech](https://github.com/dhrma-tech)).

## License

No license has been chosen yet: all rights reserved until the owner adds one.
