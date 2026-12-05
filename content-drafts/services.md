# Services: facts and decisions

Started 2026-12-05. Source of facts for the `/services` pages (hub + four services). Decisions
live in `portfolio-orchestrator/references/project-decisions.md` → "Services"; targets and
titles in `portfolio-seo/references/query-map.md` → "Services" (approved 2026-12-05).

## Pages (approved 2026-12-05)

| Slug | Title direction | Proof |
|---|---|---|
| `/services` (hub) | Design system and product design services | All of the below |
| `ai-ready-design-systems` (**first to write**) | AI-ready design systems for coding agents | Onfly (Figma Variables → JSON → SCSS converter built as a skill + script; design agent, 44% → 78% → 98% conformance), Spec Forge, Portfolio Kit |
| `design-tokens-component-libraries` | Design tokens and component libraries | Whirlpool (653 tokens, 7 brands, 379 shared), Onfly (611 tokens, 143 components), Esfera (224 tokens, 59 components) |
| `design-system-consulting` | Design system consulting and audit | Esfera (built the internal case first), Onfly (24 interviews, 482 insights), Design Audit |
| `product-design-ai-prototyping` | Product design and AI prototyping in code | **Marcel's own products built with AI**: Atomic Colors, Radar do Scoop (decided 2026-12-05: no client prototype to publish). Present them as products he designed and built, not as client prototypes |

Contact on every page: **email only**, subject naming the service. **No WhatsApp on the site.**
English only for now.

## What Marcel confirmed he has done (2026-12-05, his words paraphrased)

- ✅ **Skills and scripts that speed up design system work** (beyond the ones in the cases).
- ✅ **VS Code environments with skills that consume the design system and build front-end
  prototypes using it.** This is real prototyping evidence for the AI-ready and Product Design
  pages. ⚠️ Not yet in any published case: ask where it was (Onfly? another client?) and what
  can be said before writing it. The Onfly case's design agent (five stages ending in
  frontend) is the published part of this.
- ✅ **MCP: configured and used** Figma MCP and Context7 in real work. **Never built an MCP
  server.** Can say "set up MCP servers such as Figma's"; must not say he builds them.
- ⚠️ **Cursor:** never set up for a team specifically. Marcel's view: it's basically VS Code.
  Safe wording names VS Code; mentioning Cursor as a compatible editor is a call to confirm with
  him, not a track-record claim.
- ❌ **Storybook:** not done. He's confident he can do it with AI. Do **not** present it as
  experience or as a proof point. If it appears at all, only as something he can deliver, and
  only if Marcel approves that wording.
- ❌ **Style Dictionary / Tokens Studio:** not confirmed. His pipeline is his own converter.

## Still to collect (portfolio-content asks, one section at a time)

- What advisory vs hands-on covers in each service, and typical duration.
- Price shown or not (default: not shown, invite a conversation).
- Contact email for projects: the current `marcelcorradi@hotmail.com` or another one.

## Written without Marcel's input (2026-12-05); he reviewed the site and approved the push

Marcel asked to run every phase and review on the site at the end. These lines are not
from a case or from him, so confirm or change them in `src/content/services.ts`:

- **"How it works"** (all pages): write → we talk (a call) → written proposal (scope, format,
  timeline) → the work with regular check-ins. Is that how he wants to run engagements?
- **"Taking new projects"** badge on the contact block, and **"I work remotely from Brazil"**.
- **Formats per service** (Advisory × Hands-on lists): drafted from what the cases show he
  did. Remove anything he would not sell.
- **Consulting FAQ "What do you need from us to start?"**: generic answer.
- **Product design FAQ "Do you do research too?"**: from the CV's skills list.
- **AI-ready FAQ**: says he has set up MCP servers such as Figma's (his words), not that he
  builds them. Cursor and Storybook are not mentioned anywhere.
- Defaults used: **no price**, **current email** (`marcelcorradi@hotmail.com`), **no durations**.
- Whirlpool proof uses the published case's numbers (7 brands share the same 379 theme
  tokens), not the older 653 from the plan.
