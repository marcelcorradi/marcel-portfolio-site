# Query map

One row per indexable URL: what it should rank for, the searcher's intent, and its title and
description. **Proposals stay proposals until Marcel approves them.** Once approved, the copy
goes through `portfolio-content` (its rules apply) and the Status column changes to *live*.
Don't infer a target Marcel didn't choose. Ask.

Target families (set by Marcel, 2026-09-25): **role/service** (people hiring a product or
design system designer), **client + topic**, **tool names**. His own name is *not* a target.

Title format: `<query-bearing title> · Marcel Corradi`, ~60 chars, no `—`/`–`.
Only terms the published page supports. Each term below was checked in the case text.

## Current state (2026-09-25)

The proposals below shipped on 2026-09-25 (Marcel asked for every SEO fix), some tightened
to fit ~60 characters. Cases carry them as `seoTitle` / `seoDescription` in the frontmatter,
the other pages in their `usePageMeta` call. The live values are in the code, so check there
before editing this table. Marcel can still revise any of them.

## Map

| URL | Target family → queries | Intent | `<title>` before 2026-09-25 | `<title>` now | Status |
|---|---|---|---|---|---|
| `/` | Role: "product designer design systems", "design system designer" | Evaluate a candidate | Marcel Corradi — Product Designer · Design Systems | Product Designer for Design Systems · Marcel Corradi | live |
| `/tools` | Tools: "free design system tools", the four tool names | Find a tool | My tools — Marcel Corradi | Free design system tools · Marcel Corradi | live |
| `/cases/whirlpool-design-system` | Client + topic: "Whirlpool design system", "multi-brand design system case study", "multi-brand design tokens" | Learn / evaluate | Seven brands, one system — Marcel Corradi | Whirlpool multi-brand design system case study · Marcel Corradi | live |
| `/cases/onfly-design-system` | Client + topic: "Onfly design system", "B2B design system case study", "design tokens sync" | Learn / evaluate | A design system that keeps itself in sync — Marcel Corradi | Onfly design system case study, B2B travel · Marcel Corradi | live |
| `/cases/esfera-design-system` | Client + topic: "Esfera Santander design system", "loyalty program design system" | Learn / evaluate | The design system I had to sell first — Marcel Corradi | Esfera (Santander) loyalty design system · Marcel Corradi | live |
| `/cases/design-audit` | Tool: "design audit chrome extension", "extract design tokens from website" | Find a tool / how it was built | A design system, read back out of a website — Marcel Corradi | Design Audit, a Chrome extension that audits a UI · Marcel Corradi | live |
| `/cases/atomic-colors` | Tool: "Atomic Colors", "semantic color palette generator", "color blind safe palette" | Find a tool | Colour decisions, written as an algorithm — Marcel Corradi | Atomic Colors, a semantic colour palette generator · Marcel Corradi | live |
| `/cases/spec-forge` | Tool: "Spec Forge figma plugin", "figma component spec for AI agents" | Find a tool | A spec the AI can build from — Marcel Corradi | Spec Forge, a Figma plugin for AI-ready specs · Marcel Corradi | live |
| `/cases/portfolio-kit` | Tool: "portfolio kit claude code", "designer portfolio template" | Find a tool | This portfolio, as a kit — Marcel Corradi | Portfolio Kit, a free portfolio built with Claude Code · Marcel Corradi | live |
| `/cases/radar-do-scoop` | None of the three families (a consumer product in Portuguese) | Evaluate range | Every discount, checked against its history — Marcel Corradi | Radar do Scoop, a supplement price tracker · Marcel Corradi | live |
| `/design-audit/privacy` | Not a target (legal page, out of the sitemap) | Store review | Design Audit privacy policy — Marcel Corradi | Design Audit privacy policy · Marcel Corradi | live |

Google truncates by pixel width (~600 px), so on the longer titles the suffix is what gets
cut, and the query terms up front survive.

## Services (APPROVED by Marcel 2026-12-05, live since 2026-12-05)

The live values are in `src/content/services.ts` (`seoTitle`, `seoDescription`, and
`servicesHub`). Check there before editing this table.

Facts Marcel confirmed for these pages (MCP configured but never built, Storybook not done,
VS Code environments with DS skills that build prototypes) are in
`content-drafts/services.md`. Read it before using any term from the "not supported" list.

Decided in `project-decisions.md` → "Services": a hub plus four pages, English first.
Family = **role/service** (hiring intent). Generic hiring queries go to marketplaces, so
each page targets the narrower query where its proof is strongest. The titles below are
proposals. `portfolio-content` writes the final title and description once a row is approved.

**Supported by the cases (checked 2026-12-05):** Figma Variables → JSON → SCSS conversion,
skills, a design agent measured from 44% to 98% conformance (Onfly); specs for coding
agents (Spec Forge); Claude Code skills (Portfolio Kit); multi-brand tokens (Whirlpool);
governance and adoption (Esfera, Whirlpool, Onfly); audit (Design Audit, Onfly).
**Not supported anywhere yet:** "MCP", "Cursor", "Storybook", "Tokens Studio", "Style
Dictionary", "prototype". None of these goes in a title or description until a page or case
supports it with something Marcel confirms.

| URL (slug proposal) | Queries | Intent | Proposed `<title>` (page part) | Description direction | Status |
|---|---|---|---|---|---|
| `/services` | "design system consultant", "design system services", "freelance design system designer" | Shortlist someone to hire | Design system and product design services | The four services in one line each, the two formats (advisory or hands-on), and the proof names (Whirlpool, Onfly, Santander's Esfera) | approved |
| `/services/ai-ready-design-systems` | "AI-ready design system", "design system for AI coding agents", "design system Claude Code", "Figma to code with AI agents" | Hire someone to make the system usable by agents | AI-ready design systems for coding agents | Tokens that export from Figma to code, skills and agents that respect the system; the measured 44% → 98% conformance at Onfly | approved. **Priority page**: the term exists, consultancies use it, and no personal site shows up |
| `/services/design-tokens-component-libraries` (was `design-tokens-components`) | "design token architecture", "design tokens Figma variables to code", "multi-brand design tokens", "component library design system" | Hire someone to build the foundation | Design tokens and component libraries | Token architecture (primitive, semantic, component), multi-brand with one shared set, libraries in Figma and code; Whirlpool 7 brands, Onfly 611 tokens and 143 components | approved. Slug changed to say "component libraries", the term people search |
| `/services/design-system-consulting` | "design system audit", "design system consulting", "design system strategy", "design system adoption" | Diagnose a system, or decide whether to build one | Design system consulting and audit | Audit, roadmap, governance, adoption, and making the internal case; Esfera (sold internally first), Onfly (24 stakeholder interviews), the Design Audit extension | approved. These results are almost all Contra and Dribbble listings, so a Contra listing pointing here does more than the page alone |
| `/services/product-design-ai-prototyping` | "product designer who codes", "AI prototyping in code", "product designer for startups" | Hire a designer who can ship working prototypes | Product design and AI prototyping in code | Flows and interfaces in Figma, then working prototypes built with AI in the team's own stack | approved. No case mentions prototyping, so the proof is **Marcel's own products built with AI** (Atomic Colors, Radar do Scoop), decided 2026-12-05 |

Title lengths with the ` · Marcel Corradi` suffix: 58, 58, 54, 51, 59 characters.
No title repeats an existing one.

Spelling: the site writes British "colour", and the titles follow it. Google treats
colour/color as the same query. Switch to "color" only if Marcel asks.

## Portuguese (APPROVED by Marcel 2026-12-05, live since 2026-12-05)

Every page above has a Portuguese twin under `/pt/` (decided 2026-12-05). Its title and
description target what Brazilian teams search, not a translation of the English: "design
system para IA", "consultoria de design system", "design tokens", "design system multimarca".
"Design system" stays in English: it is how the Brazilian market searches.

The live values are in the code: cases in `src/content/cases/pt/*.md` (`seoTitle`,
`seoDescription`), services in `src/content/services.pt.ts`, Home and Tools in
`src/i18n/messages/pt.ts` (`meta`). The URL slugs, the full title list and the reasoning
are in `content-drafts/pt-slugs.md`. The `/pt/` slugs are frozen now that they are live.

Same rules as the English: ~60 characters with the suffix, 140 to 160 for descriptions,
no dash, no title repeated across the two languages (the prerender checks this).

## WCAG 2.2 reference (approved by Marcel and live, 2026-12-17)

Full proposal, all 87 slugs (EN + PT) and the reasoning: `content-drafts/wcag-seo.md`.
Decided by Marcel 2026-12-17: a hub in `/tools` plus one page per criterion, all 86 criteria
plus 4.1.1, original text (nothing from guia-wcag.com, which appears to be CC BY-NC-SA).

**A new target family: reference.** These searchers consult WCAG (designers, devs, QA); they
are not hiring. The value is indirect: accessibility authority, backlinks, a funnel to Design
Audit. English results are held by w3.org, WebAIM and universities, so EN plays for the long
tail. **Portuguese is the main bet**: no WCAG 2.2 checklist in Portuguese showed up
(2026-12-17), and W3C's authorized pt-BR translation (March 2025) gives the official names
that PT titles and slugs use. **Never target "guia wcag"** (the competitor's name).

| URL | Queries | Intent | Proposed `<title>` (page part) | Status |
|---|---|---|---|---|
| `/tools/wcag` | "WCAG 2.2 checklist", "WCAG quick reference" | Look up / check a product | WCAG 2.2 checklist and quick reference | live |
| `/pt/ferramentas/wcag` | "checklist WCAG 2.2", "WCAG em português", "critérios WCAG 2.2" | Same | Checklist WCAG 2.2 em português | live |
| `/tools/wcag/<n-n-n>-<w3c-slug>` | "wcag 1.4.3", "<official name> wcag", "how to test <name>" | Understand and test one criterion | `WCAG <n> <official name>: how to meet and test it` | live |
| `/pt/ferramentas/wcag/<n-n-n>-<nome-oficial>` | "wcag 1.4.3", "<nome oficial> wcag", "como testar <nome>" | Same | `WCAG <n> <nome oficial>: como atender e testar` | live |

A criterion page enters the sitemap only once its copy exists in both languages (no thin
pages). Cards without a page link to W3C.

## Descriptions

Written by `portfolio-content` once the titles are approved: 140 to 160 characters, saying
what the page proves, in the searcher's words. The frontmatter `summary` is the starting
point, but most summaries open with a narrative line that makes a weak snippet.

## Gaps: queries with no page to rank

| Query family | Why nothing ranks | Options (Marcel decides) |
|---|---|---|
| "product designer for prototypes / MVP" | No case mentions prototyping. The word appears only in the Home's "What I do" line | A case that shows prototyping work, if one exists and can be published. Otherwise, rank for it through the marketplaces |
| "design system consultant / hire" | Marketplace SERPs, and no page on the site states the service | **Decided 2026-12-05:** `/services` hub + four service pages (see "Services" above). Still realistic only alongside a marketplace listing pointing here |

## How to add a row

New page → add its row here **before** it ships, with the target and intent confirmed by
Marcel. Then follow SKILL.md trap 2 (register the route) and "Before saying done".
