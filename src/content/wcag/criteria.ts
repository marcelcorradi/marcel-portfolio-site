/**
 * WCAG 2.2: the language-neutral facts of every success criterion.
 *
 * The words live in copy/<lang>/*.ts, the code examples in examples.ts. This
 * file holds what is the same in both languages: number, W3C slug, level, the
 * version that added it, who does the work, who it helps, and which axe-core
 * rules check part of it.
 *
 * Sources (checked 2026-12-17):
 * - Levels, versions and slugs: W3C WCAG 2.2 and its Understanding documents
 *   (https://www.w3.org/WAI/WCAG22/Understanding/).
 * - `axe`: the axe-core 4.10.3 bundled in Design Audit (its rule tags), keeping
 *   only rules that run by default (no experimental, deprecated or disabled
 *   rule). Design Audit runs the wcag2a, wcag2aa, wcag21a and wcag21aa tags,
 *   so every rule here at level A or AA is one Design Audit runs.
 *
 * The slugs are URLs: frozen once live (content-drafts/wcag-seo.md).
 */

export type Level = "A" | "AA" | "AAA"
export type Version = "2.0" | "2.1" | "2.2"
export type Principle = "perceivable" | "operable" | "understandable" | "robust"

/** Who usually does the work to meet it. */
export type Role = "design" | "dev" | "content"
export const ROLES: readonly Role[] = ["design", "dev", "content"]

/** Who it helps most. A short, honest list, not every person it could touch. */
export type Disability =
  | "blind"
  | "low-vision"
  | "color-vision"
  | "deaf"
  | "motor"
  | "cognitive"
  | "seizures-motion"
export const DISABILITIES: readonly Disability[] = [
  "blind",
  "low-vision",
  "color-vision",
  "deaf",
  "motor",
  "cognitive",
  "seizures-motion",
]

/** A live tool shown on the criterion's page. */
export type WcagTool = "contrast" | "target-size" | "text-spacing" | "reflow"

export interface CriterionFacts {
  /** "1.4.3" */
  id: string
  /** The W3C Understanding slug, "contrast-minimum". */
  slug: string
  level: Level
  since: Version
  /** 4.1.1 Parsing: removed in WCAG 2.2, kept so old checklists find it. */
  removed?: boolean
  roles: Role[]
  affects: Disability[]
  /** axe-core rules that check part of it (never all of it). */
  axe?: string[]
  related?: string[]
  tool?: WcagTool
}

export const PRINCIPLES: readonly Principle[] = [
  "perceivable",
  "operable",
  "understandable",
  "robust",
]

/** Guideline numbers, in order. Their names are interface strings (messages). */
export const GUIDELINES = [
  "1.1", "1.2", "1.3", "1.4",
  "2.1", "2.2", "2.3", "2.4", "2.5",
  "3.1", "3.2", "3.3",
  "4.1",
] as const
export type Guideline = (typeof GUIDELINES)[number]

const c = (
  id: string,
  slug: string,
  level: Level,
  since: Version,
  roles: Role[],
  affects: Disability[],
  extra: Partial<Pick<CriterionFacts, "axe" | "related" | "tool" | "removed">> = {},
): CriterionFacts => ({ id, slug, level, since, roles, affects, ...extra })

export const criteria: CriterionFacts[] = [
  // 1.1 Text Alternatives
  c("1.1.1", "non-text-content", "A", "2.0", ["design", "dev", "content"], ["blind", "low-vision"], {
    axe: ["image-alt", "input-image-alt", "object-alt", "role-img-alt", "svg-img-alt", "aria-meter-name", "aria-progressbar-name"],
    related: ["1.4.5", "2.4.4", "4.1.2"],
  }),

  // 1.2 Time-based Media
  c("1.2.1", "audio-only-and-video-only-prerecorded", "A", "2.0", ["content", "dev"], ["blind", "deaf"], { related: ["1.2.3", "1.2.8"] }),
  c("1.2.2", "captions-prerecorded", "A", "2.0", ["content", "dev"], ["deaf"], { axe: ["video-caption"], related: ["1.2.4", "1.2.6"] }),
  c("1.2.3", "audio-description-or-media-alternative-prerecorded", "A", "2.0", ["content"], ["blind"], { related: ["1.2.5", "1.2.8"] }),
  c("1.2.4", "captions-live", "AA", "2.0", ["content"], ["deaf"], { related: ["1.2.2", "1.2.9"] }),
  c("1.2.5", "audio-description-prerecorded", "AA", "2.0", ["content"], ["blind"], { related: ["1.2.3", "1.2.7"] }),
  c("1.2.6", "sign-language-prerecorded", "AAA", "2.0", ["content"], ["deaf"], { related: ["1.2.2"] }),
  c("1.2.7", "extended-audio-description-prerecorded", "AAA", "2.0", ["content"], ["blind"], { related: ["1.2.5"] }),
  c("1.2.8", "media-alternative-prerecorded", "AAA", "2.0", ["content"], ["blind", "deaf"], { related: ["1.2.3", "1.2.1"] }),
  c("1.2.9", "audio-only-live", "AAA", "2.0", ["content"], ["deaf"], { related: ["1.2.4"] }),

  // 1.3 Adaptable
  c("1.3.1", "info-and-relationships", "A", "2.0", ["design", "dev"], ["blind", "cognitive"], {
    axe: ["aria-hidden-body", "aria-required-children", "aria-required-parent", "definition-list", "dlitem", "list", "listitem", "td-headers-attr", "th-has-data-cells"],
    related: ["1.3.2", "2.4.6", "4.1.2"],
  }),
  c("1.3.2", "meaningful-sequence", "A", "2.0", ["dev", "design"], ["blind"], { related: ["1.3.1", "2.4.3"] }),
  c("1.3.3", "sensory-characteristics", "A", "2.0", ["content", "design"], ["blind", "low-vision", "cognitive"], { related: ["1.4.1"] }),
  c("1.3.4", "orientation", "AA", "2.1", ["design", "dev"], ["motor"], { related: ["1.4.10"] }),
  c("1.3.5", "identify-input-purpose", "AA", "2.1", ["dev"], ["cognitive", "motor"], { axe: ["autocomplete-valid"], related: ["1.3.6", "3.3.7"] }),
  c("1.3.6", "identify-purpose", "AAA", "2.1", ["dev"], ["cognitive"], { related: ["1.3.5"] }),

  // 1.4 Distinguishable
  c("1.4.1", "use-of-color", "A", "2.0", ["design"], ["color-vision", "low-vision"], { axe: ["link-in-text-block"], related: ["1.3.3", "1.4.11"] }),
  c("1.4.2", "audio-control", "A", "2.0", ["design", "dev"], ["blind"], { axe: ["no-autoplay-audio"], related: ["2.2.2", "1.4.7"] }),
  c("1.4.3", "contrast-minimum", "AA", "2.0", ["design", "dev"], ["low-vision", "color-vision"], { axe: ["color-contrast"], related: ["1.4.6", "1.4.11"], tool: "contrast" }),
  c("1.4.4", "resize-text", "AA", "2.0", ["design", "dev"], ["low-vision"], { axe: ["meta-viewport"], related: ["1.4.10", "1.4.12"] }),
  c("1.4.5", "images-of-text", "AA", "2.0", ["design", "content"], ["low-vision", "cognitive"], { related: ["1.4.9", "1.1.1"] }),
  c("1.4.6", "contrast-enhanced", "AAA", "2.0", ["design"], ["low-vision", "color-vision"], { related: ["1.4.3"], tool: "contrast" }),
  c("1.4.7", "low-or-no-background-audio", "AAA", "2.0", ["content"], ["deaf"], { related: ["1.4.2"] }),
  c("1.4.8", "visual-presentation", "AAA", "2.0", ["design", "dev"], ["low-vision", "cognitive"], { related: ["1.4.12", "1.4.10"] }),
  c("1.4.9", "images-of-text-no-exception", "AAA", "2.0", ["design", "content"], ["low-vision"], { related: ["1.4.5"] }),
  c("1.4.10", "reflow", "AA", "2.1", ["design", "dev"], ["low-vision"], { related: ["1.4.4", "1.3.4"], tool: "reflow" }),
  c("1.4.11", "non-text-contrast", "AA", "2.1", ["design"], ["low-vision", "color-vision"], { related: ["1.4.3", "2.4.13"], tool: "contrast" }),
  c("1.4.12", "text-spacing", "AA", "2.1", ["design", "dev"], ["low-vision", "cognitive"], { axe: ["avoid-inline-spacing"], related: ["1.4.8", "1.4.4"], tool: "text-spacing" }),
  c("1.4.13", "content-on-hover-or-focus", "AA", "2.1", ["design", "dev"], ["low-vision", "motor", "cognitive"], { related: ["2.4.11", "3.2.1"] }),

  // 2.1 Keyboard Accessible
  c("2.1.1", "keyboard", "A", "2.0", ["dev", "design"], ["blind", "motor"], {
    axe: ["frame-focusable-content", "scrollable-region-focusable", "server-side-image-map"],
    related: ["2.1.2", "2.1.3", "2.4.7"],
  }),
  c("2.1.2", "no-keyboard-trap", "A", "2.0", ["dev"], ["blind", "motor"], { related: ["2.1.1"] }),
  c("2.1.3", "keyboard-no-exception", "AAA", "2.0", ["dev"], ["blind", "motor"], { related: ["2.1.1"] }),
  c("2.1.4", "character-key-shortcuts", "A", "2.1", ["dev"], ["motor"], { related: ["2.1.1"] }),

  // 2.2 Enough Time
  c("2.2.1", "timing-adjustable", "A", "2.0", ["design", "dev"], ["cognitive", "motor", "blind"], { axe: ["meta-refresh"], related: ["2.2.6", "2.2.5"] }),
  c("2.2.2", "pause-stop-hide", "A", "2.0", ["design", "dev"], ["cognitive", "seizures-motion"], { axe: ["blink", "marquee"], related: ["2.3.3", "1.4.2"] }),
  c("2.2.3", "no-timing", "AAA", "2.0", ["design"], ["cognitive", "motor"], { related: ["2.2.1"] }),
  c("2.2.4", "interruptions", "AAA", "2.0", ["design", "dev"], ["cognitive"], { related: ["2.2.2"] }),
  c("2.2.5", "re-authenticating", "AAA", "2.0", ["dev"], ["cognitive", "motor"], { related: ["2.2.6"] }),
  c("2.2.6", "timeouts", "AAA", "2.1", ["design", "content"], ["cognitive"], { related: ["2.2.5", "2.2.1"] }),

  // 2.3 Seizures and Physical Reactions
  c("2.3.1", "three-flashes-or-below-threshold", "A", "2.0", ["design", "content"], ["seizures-motion"], { related: ["2.3.2"] }),
  c("2.3.2", "three-flashes", "AAA", "2.0", ["design", "content"], ["seizures-motion"], { related: ["2.3.1"] }),
  c("2.3.3", "animation-from-interactions", "AAA", "2.1", ["design", "dev"], ["seizures-motion"], { related: ["2.2.2"] }),

  // 2.4 Navigable
  c("2.4.1", "bypass-blocks", "A", "2.0", ["dev", "design"], ["blind", "motor"], { axe: ["bypass"], related: ["1.3.1", "2.4.6"] }),
  c("2.4.2", "page-titled", "A", "2.0", ["content", "dev"], ["blind", "cognitive"], { axe: ["document-title"], related: ["2.4.6"] }),
  c("2.4.3", "focus-order", "A", "2.0", ["dev", "design"], ["blind", "motor"], { related: ["1.3.2", "2.4.7"] }),
  c("2.4.4", "link-purpose-in-context", "A", "2.0", ["content", "dev"], ["blind", "cognitive"], { axe: ["area-alt", "link-name"], related: ["2.4.9", "2.5.3"] }),
  c("2.4.5", "multiple-ways", "AA", "2.0", ["design"], ["cognitive", "blind"], { related: ["2.4.8"] }),
  c("2.4.6", "headings-and-labels", "AA", "2.0", ["content", "design"], ["cognitive", "blind"], { related: ["1.3.1", "2.4.10", "3.3.2"] }),
  c("2.4.7", "focus-visible", "AA", "2.0", ["design", "dev"], ["low-vision", "motor"], { related: ["2.4.11", "2.4.13"] }),
  c("2.4.8", "location", "AAA", "2.0", ["design"], ["cognitive"], { related: ["2.4.5"] }),
  c("2.4.9", "link-purpose-link-only", "AAA", "2.0", ["content"], ["blind", "cognitive"], { related: ["2.4.4"] }),
  c("2.4.10", "section-headings", "AAA", "2.0", ["content"], ["cognitive", "blind"], { related: ["2.4.6"] }),
  c("2.4.11", "focus-not-obscured-minimum", "AA", "2.2", ["design", "dev"], ["low-vision", "motor"], { related: ["2.4.7", "2.4.12"] }),
  c("2.4.12", "focus-not-obscured-enhanced", "AAA", "2.2", ["design", "dev"], ["low-vision", "motor"], { related: ["2.4.11"] }),
  c("2.4.13", "focus-appearance", "AAA", "2.2", ["design"], ["low-vision", "motor"], { related: ["2.4.7", "1.4.11"] }),

  // 2.5 Input Modalities
  c("2.5.1", "pointer-gestures", "A", "2.1", ["design", "dev"], ["motor"], { related: ["2.5.7"] }),
  c("2.5.2", "pointer-cancellation", "A", "2.1", ["dev"], ["motor", "cognitive"], { related: ["2.5.1"] }),
  c("2.5.3", "label-in-name", "A", "2.1", ["content", "dev"], ["motor", "blind"], { related: ["4.1.2", "2.4.6"] }),
  c("2.5.4", "motion-actuation", "A", "2.1", ["design", "dev"], ["motor"], { related: ["2.5.1"] }),
  c("2.5.5", "target-size-enhanced", "AAA", "2.1", ["design"], ["motor", "low-vision"], { related: ["2.5.8"], tool: "target-size" }),
  c("2.5.6", "concurrent-input-mechanisms", "AAA", "2.1", ["dev"], ["motor"], { related: ["2.5.4"] }),
  c("2.5.7", "dragging-movements", "AA", "2.2", ["design", "dev"], ["motor"], { related: ["2.5.1"] }),
  c("2.5.8", "target-size-minimum", "AA", "2.2", ["design", "dev"], ["motor", "low-vision"], { related: ["2.5.5"], tool: "target-size" }),

  // 3.1 Readable
  c("3.1.1", "language-of-page", "A", "2.0", ["dev"], ["blind", "cognitive"], { axe: ["html-has-lang", "html-lang-valid", "html-xml-lang-mismatch"], related: ["3.1.2"] }),
  c("3.1.2", "language-of-parts", "AA", "2.0", ["content", "dev"], ["blind", "cognitive"], { axe: ["valid-lang"], related: ["3.1.1"] }),
  c("3.1.3", "unusual-words", "AAA", "2.0", ["content"], ["cognitive"], { related: ["3.1.4", "3.1.5"] }),
  c("3.1.4", "abbreviations", "AAA", "2.0", ["content"], ["cognitive", "blind"], { related: ["3.1.3"] }),
  c("3.1.5", "reading-level", "AAA", "2.0", ["content"], ["cognitive"], { related: ["3.1.3"] }),
  c("3.1.6", "pronunciation", "AAA", "2.0", ["content"], ["cognitive", "blind"], { related: ["3.1.3"] }),

  // 3.2 Predictable
  c("3.2.1", "on-focus", "A", "2.0", ["dev", "design"], ["blind", "cognitive", "motor"], { related: ["3.2.2"] }),
  c("3.2.2", "on-input", "A", "2.0", ["dev", "design"], ["blind", "cognitive"], { related: ["3.2.1", "3.2.5"] }),
  c("3.2.3", "consistent-navigation", "AA", "2.0", ["design"], ["cognitive", "low-vision"], { related: ["3.2.4", "3.2.6"] }),
  c("3.2.4", "consistent-identification", "AA", "2.0", ["design", "content"], ["cognitive", "blind"], { related: ["3.2.3"] }),
  c("3.2.5", "change-on-request", "AAA", "2.0", ["design", "dev"], ["cognitive", "blind"], { related: ["3.2.2"] }),
  c("3.2.6", "consistent-help", "A", "2.2", ["design"], ["cognitive"], { related: ["3.2.3", "3.3.5"] }),

  // 3.3 Input Assistance
  c("3.3.1", "error-identification", "A", "2.0", ["design", "dev", "content"], ["blind", "cognitive"], { related: ["3.3.3", "4.1.3"] }),
  c("3.3.2", "labels-or-instructions", "A", "2.0", ["design", "content"], ["blind", "cognitive"], { axe: ["form-field-multiple-labels"], related: ["1.3.1", "2.4.6"] }),
  c("3.3.3", "error-suggestion", "AA", "2.0", ["content", "dev"], ["cognitive"], { related: ["3.3.1"] }),
  c("3.3.4", "error-prevention-legal-financial-data", "AA", "2.0", ["design", "dev"], ["cognitive", "motor"], { related: ["3.3.6"] }),
  c("3.3.5", "help", "AAA", "2.0", ["content", "design"], ["cognitive"], { related: ["3.3.2", "3.2.6"] }),
  c("3.3.6", "error-prevention-all", "AAA", "2.0", ["design", "dev"], ["cognitive"], { related: ["3.3.4"] }),
  c("3.3.7", "redundant-entry", "A", "2.2", ["design", "dev"], ["cognitive", "motor"], { related: ["1.3.5"] }),
  c("3.3.8", "accessible-authentication-minimum", "AA", "2.2", ["design", "dev"], ["cognitive"], { related: ["3.3.9"] }),
  c("3.3.9", "accessible-authentication-enhanced", "AAA", "2.2", ["design", "dev"], ["cognitive"], { related: ["3.3.8"] }),

  // 4.1 Compatible
  c("4.1.1", "parsing", "A", "2.0", ["dev"], [], { removed: true, related: ["4.1.2"] }),
  c("4.1.2", "name-role-value", "A", "2.0", ["dev"], ["blind", "motor"], {
    axe: [
      "area-alt", "aria-allowed-attr", "aria-braille-equivalent", "aria-command-name", "aria-conditional-attr",
      "aria-deprecated-role", "aria-hidden-body", "aria-hidden-focus", "aria-input-field-name", "aria-prohibited-attr",
      "aria-required-attr", "aria-roles", "aria-toggle-field-name", "aria-tooltip-name", "aria-valid-attr-value",
      "aria-valid-attr", "button-name", "duplicate-id-aria", "frame-title", "frame-title-unique", "input-button-name",
      "input-image-alt", "label", "link-name", "nested-interactive", "select-name", "summary-name",
    ],
    related: ["1.3.1", "2.5.3", "4.1.3"],
  }),
  c("4.1.3", "status-messages", "AA", "2.1", ["dev"], ["blind", "cognitive"], { related: ["3.3.1"] }),
]

/** "1.4.3" → "1-4-3-contrast-minimum": the English URL segment. */
export const urlSlugOf = (facts: CriterionFacts) =>
  `${facts.id.replace(/\./g, "-")}-${facts.slug}`

export const principleOf = (id: string): Principle =>
  PRINCIPLES[Number(id.split(".")[0]) - 1]

export const guidelineOf = (id: string): Guideline =>
  id.split(".").slice(0, 2).join(".") as Guideline

export const w3cUrlOf = (facts: CriterionFacts) =>
  `https://www.w3.org/WAI/WCAG22/Understanding/${facts.slug}.html`

const byId = new Map(criteria.map((f) => [f.id, f]))
const byUrlSlug = new Map(criteria.map((f) => [urlSlugOf(f), f]))

export const getFacts = (id: string) => byId.get(id)
export const getFactsByUrlSlug = (urlSlug: string) => byUrlSlug.get(urlSlug)

/** Design Audit runs axe-core's WCAG 2.0 and 2.1 A/AA rules (see the top). */
export const designAuditChecks = (facts: CriterionFacts) =>
  !facts.removed && (facts.level === "A" || facts.level === "AA") && (facts.axe?.length ?? 0) > 0

// Guard the table: 87 entries, no duplicates, every related id real.
if (criteria.length !== 87 || byId.size !== 87) {
  throw new Error(`wcag/criteria.ts: expected 87 criteria, got ${criteria.length} (${byId.size} unique)`)
}
for (const f of criteria) {
  for (const r of f.related ?? []) {
    if (!byId.has(r)) throw new Error(`wcag/criteria.ts: ${f.id} relates to unknown ${r}`)
  }
}
