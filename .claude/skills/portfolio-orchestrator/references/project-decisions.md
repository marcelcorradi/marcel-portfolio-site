# Project Decisions — Source of Truth

Living record of the portfolio project's locked decisions. Keep this updated whenever a decision changes. Everything else in the project should defer to this file.

## Who this is for

**Marcel Corradi** — Product Designer specialized in Design Systems, with a Computer Science degree. 13+ years in tech, 5+ as Product Designer, 4+ specialized in Design Systems. Goal of the site: attract recruiters and land his dream job.

**Two audiences, side by side (decided 2026-12-05).** Applying to jobs was yielding too
little, so the site now also sells Marcel's services to companies (consulting and hands-on
work). Recruiters and clients are served side by side: the Home stays a portfolio, services
get their own entry (nav + `/services`), and Contact speaks to both a role and a project.
Neither audience replaces the other.

**Core differentiator (must come through everywhere):** a Product Designer who owns the technical foundation of design systems (design tokens, component architecture, governance) *and* builds real products/tools with AI coding independently (CS background). He bridges design and engineering.

**Languages: English + Brazilian Portuguese** (EN decided 2026-07-24; PT added 2026-12-05).
English stays the source and the default (`x-default`): it signals reach and fits
distributed/product teams. The Portuguese version serves Brazilian companies hiring the
services, and Marcel asked for it to cover the whole site at once rather than after measuring
in Search Console. Claude translates and keeps it current. See "Languages" below.

**Positioning / recruiter target:** lead with **Design Systems** (his metric-rich strength) while making clear he also operates as a full **Product Designer**. The CS + builds-with-AI angle is the tempering differentiator, not the headline.

## Stack

- **Vite + React + Tailwind + shadcn/ui** — static site, no backend.
- **Cases authored in Markdown** — Claude writes the content, Marcel guides/refines. Content stays separate from code.
- **Deploy: GitHub Pages** via GitHub Actions (static export).

## Page structure

- **Home** — landing page. Personality lives here (the "signature"). Hook headline + who Marcel is + featured work + contact. Think "movie trailer". **All cases are surfaced here** — decided there is no separate page just for cases.
- **Case list (`/cases`)** — route exists but is an unstyled dev stub and nothing links to it. Not part of the intended navigation.
- **Individual case page** — article/reading layout. Single column, clean typography, max readability.
- **About — a Home section, not a route (revised 2026-07-27).** The dedicated `/about`
  page decided on 2026-07-24 was never built, and Marcel chose not to build it for now: the
  six published cases carry the differentiator better than a page about himself, so a full
  About is reinforcement rather than foundation. The Home's short About now owns `#about`
  and the nav points there. Reopen this if that copy starts feeling thin.
- **Services (decided 2026-12-05, live the same day).** A hub plus one page per service, so each
  service has its own URL to rank:
  `/services` (hub), `/services/design-system-consulting`, `/services/design-tokens-component-libraries`,
  `/services/ai-ready-design-systems`, `/services/product-design-ai-prototyping`. Slugs and titles
  approved 2026-12-05 (`portfolio-seo` query-map); frozen once live. Facts in
  `content-drafts/services.md`. Every service page
  offers two formats (advisory and hands-on) and uses the published cases as proof. Content is
  in `src/content/services.ts` (typed, like `tools.ts`: the pages are structured and the
  case frontmatter parser only reads flat fields). Portuguese went live with the rest
  of the site's PT version (2026-12-05, see "Languages"), not as a separate later phase. Generic hiring
  searches belong to marketplaces, so the realistic SEO targets are the new niches (AI-ready
  design systems, Figma tokens to code, skills/MCP for a DS) plus converting visitors sent from
  LinkedIn and referrals.
  **Contact on service pages is email only**, with a subject naming the service. **No WhatsApp
  number anywhere on the site**: Marcel chose this to avoid spam from scraped numbers, and he
  hands WhatsApp over by email to real leads. A separate WhatsApp Business number for the PT
  version is still open: not added on 2026-12-05, Marcel decides. Plan of record: phases SEO proposal → content (section by section, AI-ready
  page first) → design → SEO wiring (`listRoutes()`, schema) → off-site.

## Languages (decided 2026-12-05)

The whole site exists in English and Brazilian Portuguese, except the Design Audit privacy
policy (English only). Decisions, all Marcel's on 2026-12-05:

- **URLs: `/pt/` prefix with translated slugs**, in one table (`src/i18n/slugs.ts`): `/pt/`,
  `/pt/ferramentas`, `/pt/servicos/<slug-pt>`, `/pt/cases/<slug>` (case slugs are names, so
  they stay). Approved by Marcel 2026-12-05 and live: frozen. Reasons: `content-drafts/pt-slugs.md`.
- **Everything at once**: Home, services, tools and all eight cases.
- **Jargon as the Brazilian market says it**: design system, tokens, handoff, Design Ops and
  the like stay in English (glossary in portfolio-content's `pt-br-guide.md`).
- **Review**: Marcel reviewed the whole translation in one PR (`feat/pt-br`) and approved it
  on 2026-12-05 to go live as is ("a tradução ficou boa, com tempo vamos refinando"). Refinements
  come later, page by page, as he reads the live site.

How it is built (no i18n library): the URL decides the language (`localeOfPath`), English
paths are localized on the way out (`src/i18n/paths.ts`), interface strings live in a typed
dictionary (`src/i18n/messages/en.ts` → `pt.ts`, a missing key fails `tsc`), structured
content has a Portuguese twin with the same type (`services.pt.ts`, `case-cards.pt.ts`,
`toolsPt` in `tools.ts`), cases have `src/content/cases/pt/<slug>.md`, and the case visuals
write every caption and anchor as `tr(en, pt)`. hreflang, `<html lang>`, `og:locale` and the
sitemap alternates come from the prerender.

**Keeping it current is enforced, not remembered.** `scripts/check-i18n.mjs` (first step of
`npm run build`) fails when an English source changed since its Portuguese was last stamped,
when a case has no twin, or when PT slugs collide; `check-anchors.mjs` checks both languages.
So an English edit without its Portuguese blocks the deploy. That is accepted on purpose:
it is the guarantee that the two never drift. Rule for every skill: English and Portuguese
change in the same commit, then `--stamp`.

**Automatic redirect, one way (Marcel, 2026-12-06):** a browser whose first language is
Portuguese, landing on an English page that has a Portuguese twin, goes to the twin before
first paint (inline script in `index.html`, reading the page's own hreflang link). Never the
reverse: a `/pt/` page sends nobody to English, so crawlers, which browse in English, still
read both. Browser language, not country: GitHub Pages has no server to look up an IP, and
language is the better signal anyway. Choosing EN or PT in the nav switch stores `lang` in
localStorage and turns the redirect off for that visitor.

## Two types of case study

1. **Design System cases** (big-brand, metric-rich): Onfly, Whirlpool (via Môre), Esfera — Santander loyalty program (via Rethink).
2. **Authorial product/AI cases** (rare, high-signal): Design Audit (Chrome extension), Atomic Colors (web app), Spec Forge (Figma plugin).

**Brand logos on cards (decided 2026-07-24):** the three Design System cards show real client
logos, rendered **monochrome** (inline SVG tinted via `currentColor`, so they match the muted
foreground and flip in dark mode). Onfly + Whirlpool (full wordmark lockup) use their own marks;
the **Esfera** card shows the **Santander** logo (Esfera is Santander's loyalty program and has
no clean vector mark online — Santander is the recognizable parent brand). The authorial AI cards
stay as text wordmarks (they're Marcel's own projects). Logo components live in
`src/components/brand-logos.tsx`.

## Primary color

**Decided (2026-07-24): Indigo (Tailwind scale).** Base `--primary` = Tailwind `indigo-600` (`#4F46E5`). Chosen to communicate confidence, system, and engineering rigor — reinforcing Marcel's Design Systems + CS positioning.

**Token strategy (approach A):** use Tailwind's ready-made `indigo` scale as the primitive values, and map shadcn's semantic tokens (`--primary`, `--primary-foreground`, `--ring`) onto it — semantic → primitive, the standard DS pattern. Do NOT hardcode `bg-indigo-600` on components; components stay on `bg-primary` so theming/dark-mode/color swaps live in one place. Full mapping recipe lives in the `portfolio-design` skill's references.

## Deploy — DONE & LIVE

Site is live at **https://marcelcorradi.com** — custom domain (updated 2026-07-27; previously the
default `marcelcorradi.github.io/marcel-portfolio-site/` path). Repo
`marcelcorradi/marcel-portfolio-site` is public; GitHub Pages Source = GitHub Actions, custom domain
set via `public/CNAME`. Because the site is now at a domain root, Vite `base` = `/`; React Router
`basename` = `import.meta.env.BASE_URL`. Every push to `main` auto-deploys via
`.github/workflows/deploy.yml`. **Every page is prerendered at build time (2026-09-25):** a
server build of `src/entry-server.tsx` renders each route with the real components, and
`scripts/prerender.mjs` writes `dist/<route>.html` with the page's content and its own head
(title, description, canonical, Open Graph, JSON-LD), plus `sitemap.xml` and `llms.txt`. GitHub
Pages serves `foo.html` for `/foo`, so that is also what makes each route answer 200. The one
list of pages is `listRoutes()` in `entry-server.tsx`; cases add themselves from
`src/content/cases/*.md`. Details and traps: the `portfolio-seo` skill. Anything else falls through to `public/404.html`, which serves with a 404 status
and redirects into the SPA (a real 404 is correct there). Before this (until 2026-09-24) every case URL
answered 404, so Google likely hadn't indexed them.

## Build status (updated 2026-07-27)

Base: Vite + React + TS at repo root, Tailwind v4 + shadcn/ui (radix-nova, Geist font, Lucide icons),
indigo tokens in `src/index.css`. Routing via react-router v7. Cases load from
`src/content/cases/*.md` via `import.meta.glob(...?raw)` + a dependency-free frontmatter parser in
`src/lib/cases.ts`. **Dark is the default theme**, applied before first paint so there's no flash.

**DONE:**
- **Home** — built and content-approved section by section. Nav (floating glass pill / mobile Sheet),
  hero "spec ring" (annotated avatar over a dot-grid vignette), featured work (two groups, 6 cards),
  "What I do" (numbered 01–04), short About + Contact w/ availability badge, footer.
- **All six cases published** — Onfly (`onfly-design-system`), Whirlpool
  (`whirlpool-design-system`, "Seven brands, one system"), Esfera (`esfera-design-system`),
  Atomic Colors (`atomic-colors`), Spec Forge (`spec-forge`) and Design Audit
  (`design-audit`, "A design system, read back out of a website", shipped 2026-07-27).
  The last three are `product-ai`: three sections, plain language, no metrics row, ending
  on a CTA button to the live product. **Every Home card now resolves; no 404s left.**
  **Radar do Scoop** (`radar-do-scoop`, "Every discount, checked against its history", shipped
  2026-09-25) is the fourth product case: prose only for now (screenshots later), consumer angle,
  no revenue/affiliate/B2B numbers. Facts in `content-drafts/radar-do-scoop-case.md`.
  **Portfolio Kit** (`portfolio-kit`, "This portfolio, as a kit", 2026-09-25) is the fifth: the
  kit extracted from this site, now free under MIT (1.1.0), downloaded from GitHub Releases.
  Facts in `content-drafts/portfolio-kit-case.md`. The Home's "Built with AI" row is 3 + 2 (kept).
- **`/tools` ("My tools" in the nav, 2026-09-25).** A real route (`src/pages/Tools.tsx`) listing
  the free design tools as spec rows (`tool-row.tsx`): Design Audit, Atomic Colors, Spec Forge,
  Portfolio Kit, each with its primary action and "How I built it". Radar do Scoop is left out
  on purpose (consumer site in Portuguese). Ends on a support block with the PayPal email and a
  copy button. `src/content/tools.ts` is the single source of the tools' public URLs; the case
  CTAs import from it. `/tools` is prerendered and in the sitemap.
- ⚠️ The shadcn CLI generated `import { cn } from "cn"` for `badge` and installed a random npm
  package `cn`. Removed it and fixed the import to `@/lib/utils`. Check every `shadcn add`.
  Design Audit's origin is stated in the Onfly case (he built it to survive that audit),
  so the two cases cross-reference and must stay consistent.
  The case page is the **template the remaining cases reuse**: `case-header`, `case-prose`,
  `case-metrics`, `case-figure`, `case-image`, `case-violation`, `case-gallery`, `case-contents`,
  `case-footer-nav`, `case-token-tiers`. Esfera is the only case using scrolling figures, so the
  scroll path is effectively Esfera-only; the non-scroll path is shared by all three.
- **Case visuals are data-driven** — one file per case in `src/content/case-visuals/<slug>.tsx` +
  a line in `index.ts`. A case with no entry renders as prose, which is a valid state.
- Contrast verified WCAG AA in both themes.

- **Portuguese version (live 2026-12-05).** Whole site in PT-BR under `/pt/`, plus the build
  checks that keep it in step. Slugs and titles approved; Marcel refines the tone over time.

**OPEN, roughly in priority order:**
1. **SEO (2026-09-25).** Owned by the `portfolio-seo` skill; the audit and its status are
   in `content-drafts/seo-audit.md`. SEO target: people hiring a product/design-system
   designer, not people searching Marcel's name. Done: prerender, per-page titles and
   descriptions (`seoTitle`/`seoDescription` in case frontmatter), JSON-LD, share card
   (`public/og-default.png`), code splitting. Still open: responsive image sizes on the
   cases, and the off-site items only Marcel can do (GitHub website field, marketplace
   profiles, Search Console).

**Design Audit privacy policy (2026-09-24).** `/design-audit/privacy` hosts the Chrome
extension's privacy policy (`src/pages/DesignAuditPrivacy.tsx`, text in
`src/content/legal/design-audit-privacy.md`, rendered with `caseProse`). The Chrome Web Store
listing links to this URL, so **never rename or remove the route**. Bump `LAST_UPDATED` in the page
when the text changes. It is not in the sitemap on purpose: it's a legal page, not portfolio work.
It must answer with a real HTTP 200 so store review can reach it (see Deploy: prerender).
The extension went 100% free in 2026-09 (no PRO, no backend).

**Free tools (updated 2026-09-25).** Design Audit (v2.4.0) and Atomic Colors are free; both
cases now tell the paid layer as history, then say it was removed, with Marcel's reason (he
would rather show value for free and accept donations). Design Audit's support is a copyable
PayPal email; Atomic Colors has no support option yet, so its case must not mention one until
it ships. **Atomic Colors is free but NOT open source**, and **Figma Make does nothing for it
anymore** (Claude Code + its own repo, deployed on Cloudflare). Facts and Marcel's own words:
`content-drafts/free-tools.md`.

- **Services live (2026-12-05).** `/services` hub +
  four pages (`src/pages/Services.tsx`, `ServicePage.tsx`, blocks in
  `src/components/service-blocks.tsx`, copy in `src/content/services.ts`). "Services" in the
  nav; the Home's "What I do" and Contact link to them; every case ends with a "Need this for
  your team?" card pointing at its service (`getServiceForCase` in `services.ts`). Contact data
  lives in `src/content/contact.ts`, buttons in `contact-buttons.tsx`, shared with the Home.
  Home card data moved to `src/content/case-cards.ts` so the services pages reuse the cards as
  proof. Schema: `Service` + visible `FAQPage` per page, `ItemList` on the hub. Copy Marcel
  still has to confirm: see `content-drafts/services.md` → "Review before deploy".

- **WCAG 2.2 reference in /tools (decided and shipped 2026-12-17).** A hub (`/tools/wcag`,
  `/pt/ferramentas/wcag`) with all 87 criteria as filterable cards, plus one page per
  criterion (`/tools/wcag/1-4-3-contrast-minimum`, `/pt/ferramentas/wcag/1-4-3-contraste-minimo`).
  Marcel's choices: general WCAG in **original text** (nothing copied from guia-wcag.com, which
  inspired it and appears to be CC BY-NC-SA), all 86 criteria + 4.1.1, and four differentiators:
  rich criterion pages (who it helps, how to test, failures, pass/fail example), a checklist
  with role filter and Markdown/CSV export, interactive mini-tools (contrast, target size, text
  spacing, reflow) and a Design Audit tie-in on criteria axe-core checks. Slugs and title
  patterns approved 2026-12-17 (`content-drafts/wcag-seo.md`, frozen once live). PT titles and
  slugs use the names of W3C's authorized pt-BR translation; Portuguese is the main SEO bet.
  **A criterion page goes live only with full EN + PT copy**, in waves; cards without one
  link to W3C. Plan: SEO → facts (`criteria.ts`) → pilot copy (1.1.1, 1.4.3, 2.5.8) → design
  → wiring → waves by principle.
  **Shipped 2026-12-17, after Marcel reviewed it locally.** Marcel asked for every
  step at once ("faz todos os passos, verifico tudo no final"), so there was no section by
  section pacing and no waves: all 87 criteria have EN + PT copy, and the build writes 176
  WCAG pages (207 in total). Where things live: facts `src/content/wcag/criteria.ts`, copy
  `src/content/wcag/copy/{en,pt}/<principle>.ts` (in `check-i18n`), code examples
  `examples.ts`, pages `WcagHub.tsx` / `WcagCriterion.tsx`, components `src/components/wcag/`,
  interface strings `messages.*.wcag`, PT slugs `WCAG_SLUG_PT`. Changes from the plan, on purpose:
  the filter panel is **not sticky** (under the fixed nav it would cover focused cards, failing
  2.4.11 on the page that explains it); the mini-tools are plain imports, not lazy (they are
  small and the criterion page is already its own chunk); the WCAG row on `/tools` is kept out
  of `tools.ts` so the tools' SoftwareApplication schema does not claim it. **Design Audit
  runs only the wcag2a/2aa/21a/21aa tags of axe-core 4.10.3**, so the tie-in never appears on
  2.2 criteria (2.5.8 target-size is off by default and not run); recheck `axe` in
  `criteria.ts` if the extension's axe version or tags change.
  **No pass/fail marking (Marcel, 2026-12-17).** The first build let visitors mark each
  criterion pass / fail / N/A (localStorage) and export the marks as Markdown or CSV. Marcel
  cut it: a criterion covers many elements across an interface, so one mark per criterion
  says nothing useful. In its place, his choice among options: **export a test checklist**.
  The hub copies or downloads the "how to test" steps of the filtered criteria as Markdown
  (`- [ ]` items, a scope line naming the filters) to paste into a ticket or review doc
  (`src/lib/wcag-export.ts`). Nothing is stored on the site. Don't bring the marking back.
  **Design Audit block at the top of the hub (Marcel, 2026-12-17)**, to promote the
  extension: same component as the per-criterion box (`design-audit-callout.tsx`), with the
  count of criteria it checks (from `designAuditChecks`, 19 today) and a link that turns on
  the "Partly automatable" filter, which uses the same rule.

**Settled, do not reopen without a reason:**
- **`/cases` stays an unstyled stub (2026-07-27).** Marcel decided a dedicated cases page
  is not needed: all six cases are surfaced on the Home. Nothing links to it, and the
  "Case not found" state now points at `/#work` instead.
- **Catch-all route added (2026-07-27).** `src/pages/NotFound.tsx` on `path: "*"`, declared
  last in `main.tsx`. It sets a `noindex, follow` robots meta on mount, and `public/404.html`
  carries the same tag statically, because GitHub Pages serves both with a 200 and Google
  would otherwise treat them as soft 404s and could index them.

⚠️ **Case visual anchors fail silently.** Visuals attach to sentences in the Markdown via
`splitByAnchors`; editing the prose drops the figure with no error and the build still passes.
Run `node scripts/check-anchors.mjs` before committing (no argument checks every case).

Images: `src/assets/cases/<slug>/`, converted with `node scripts/to-webp.mjs <dir>`. Only
PNGs are converted; the .webp is what gets committed and the original is deleted.

⚠️ **Do not run `to-webp.mjs` on browser screenshots of a dark UI.** Its crop scans inward for
pixels brighter than a threshold, to strip Figma's dark canvas, and a dark-mode interface sits
below that threshold everywhere: it cropped an Atomic Colors capture from 1269x945 to 398x492.
Convert those with sharp directly, no crop.

⚠️ **Export Figma figures in Light Mode.** Section fills are bound to `Layout/Body`, which
resolves dark in Dark Mode and bakes a dark surround into the pixels — unfixable in CSS, and it
draws a square corner through rounded scroll frames. `to-webp.mjs` crops that margin on import.
Full workflow in `portfolio-design`'s [references/case-images.md](../../portfolio-design/references/case-images.md).

## Repo conventions

- Skills live in `.claude/skills/<name>/SKILL.md`, tracked by `skills-lock.json`. (No `.agents/` — removed.)
- Portfolio skills: `portfolio-orchestrator` (this project's parent), `portfolio-design`, `portfolio-content`, `portfolio-seo` (search visibility, 2026-09-25). `upwork-proposals` also lives here, outside the portfolio routing.
