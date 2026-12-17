# PT-BR: voz, glossário e manutenção

The site exists in English and in Brazilian Portuguese (decided 2026-12-05). English is
the source. Claude translates, and keeps the Portuguese in step with every English
change. This file is how the Portuguese should sound, and how to keep it current.

## It is a version, not a translation

Write the Portuguese a Brazilian Product Designer would write about their own work. Same
facts, same numbers, same structure (the visual anchors depend on it), but sentences that
read native, not English with Portuguese words in it.

- **"Você"**, never "tu" or "o senhor". Speaking to a team: "o seu time", "vocês".
- **First person, like the English.** "Construí", "desenhei", "levei". Marcel as subject.
- **Register: professional, direct, warm.** Like a senior designer talking to a peer at a
  meetup, not like a corporate brochure. "A gente" is fine in light spots (the services'
  "A gente conversa"); prose in the cases stays on "nós" / impersonal constructions.
- **No dash joining clauses**, same rule as the English (no "—", no "–"). Use a period, a
  comma or a colon. The prerender fails the build on a dash in a title or description.
- **Shorter beats literal.** If the English uses an idiom ("a picture of words", "the
  long tail"), find the Portuguese way of saying the idea, not the words.
- **Numbers in Brazilian format**: 1.139 tokens, 4,41:1, 44% (no space before %).
- **Dates**: "set. 2025 a jul. 2026" style in timeframes; months lowercase.

## Glossary: what stays in English

Brazilian product teams say these in English. Keep them, without italics:

design system, design tokens, token(s), handoff, Design Ops, product design, Product
Designer, UX/UI, front-end, framework, stack, deploy, squad(s), roadmap, stakeholder(s),
benchmark, insight(s), skill(s) (of an AI agent), prompt, MCP, plugin, web app, starter
kit, auto layout, slots, variants (in Figma context, "variantes" also fine), props,
dark mode / light mode, mobile, desktop, onboarding, checkout, design-to-code, pipeline,
feedback, call, briefing, spec(s), case(s).

Translate these:

| English | Português |
|---|---|
| component / component library | componente / biblioteca de componentes |
| governance | governança |
| accessibility | acessibilidade |
| primitive / semantic tokens | tokens primitivos / semânticos |
| theme | tema |
| multi-brand | multimarca |
| audit | auditoria |
| research / interviews | pesquisa / entrevistas |
| adoption | adoção |
| coding agent | agente de código |
| AI | IA |
| advisory / hands-on | consultoria / mão na massa |
| loyalty program | programa de fidelidade |
| color blindness | daltonismo |
| user flow | fluxo |
| screenshot | print (in prose), captura (in alt text) |
| free (tool) | gratuito / de graça |
| deadline / timeline | prazo |

WCAG criteria keep their English names when quoted ("1.4.3 Contrast (Minimum)") but
the sentence around them is Portuguese. **Exception: the WCAG reference** (`/pt/ferramentas/wcag`,
2026-12-17) uses the official names of W3C's authorized pt-BR translation ("1.4.3 Contraste
(Mínimo)"), because those are its titles and slugs (approved for SEO). Its copy lives in
`src/content/wcag/copy/pt/`, one file per principle, next to the English in `copy/en/`.

Product and brand names never change: Onfly, Whirlpool, Esfera, Santander, Môre,
Rethink, Design Audit, Atomic Colors, Spec Forge, Radar do Scoop, Portfolio Kit, Figma,
Claude Code, VS Code.

## Where the Portuguese lives

| English source | Portuguese |
|---|---|
| `src/content/cases/<slug>.md` | `src/content/cases/pt/<slug>.md` (same file name; frontmatter: title, summary, role, timeframe, outcome, seoTitle, seoDescription, tags) |
| `src/content/case-visuals/<slug>.tsx` | same file, `tr("english", "português")` on every caption, alt, label and anchor |
| `src/content/services.ts` | `src/content/services.pt.ts` (same shape, same order, English slugs as keys) |
| `src/content/case-cards.ts` | `src/content/case-cards.pt.ts` |
| `src/content/tools.ts` | `toolsPt` at the bottom of the same file |
| `src/i18n/messages/en.ts` | `src/i18n/messages/pt.ts` (typed: a missing key fails `tsc`) |
| URL slugs | `src/i18n/slugs.ts` (frozen once live) |

## The rule: English and Portuguese ship together

Every change to English copy ships with its Portuguese **in the same commit**:

1. Edit the English.
2. Edit the Portuguese to say the same thing (not the same words).
3. If the change touches a sentence a visual is anchored to, update the `tr()` anchor in
   both languages. `node scripts/check-anchors.mjs <slug>` must pass.
4. `node scripts/check-i18n.mjs --stamp <english file>`, which records that the
   Portuguese is current.
5. `npm run build`. It fails if any English source changed without being restamped, if a
   case has no Portuguese twin, or if an anchor misses in either language.

Never stamp a file without updating its Portuguese: the stamp is the only thing that says
the two languages agree.

**SEO titles in Portuguese target what Brazilian teams search**, not a literal translation
(see portfolio-seo, `query-map.md` → Portuguese). Propose them with portfolio-seo.
