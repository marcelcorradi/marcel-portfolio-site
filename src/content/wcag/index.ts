import type { Locale } from "@/i18n/locale"
import {
  criteria,
  guidelineOf,
  principleOf,
  urlSlugOf,
  w3cUrlOf,
  type CriterionFacts,
  type Guideline,
  type Principle,
} from "./criteria"
import { getCopy, hasCopy, seoTitleOf, type CriterionCopy } from "./copy"
import { examples, type CodeExample } from "./examples"

export * from "./criteria"
export { seoTitleOf } from "./copy"
export type { CriterionCopy } from "./copy"

/** The hub's English path. */
export const WCAG_HUB_PATH = "/tools/wcag"

/** When the WCAG copy last changed. Bump it with any edit under src/content/wcag. */
export const WCAG_UPDATED = "2026-12-17"

/** One criterion, ready to render in a language. */
export interface Criterion extends CriterionFacts {
  principle: Principle
  guideline: Guideline
  urlSlug: string
  w3cUrl: string
  /** The English path of its own page, or undefined while its copy is unwritten. */
  path?: string
  copy?: CriterionCopy
  example?: CodeExample
}

function build(facts: CriterionFacts, locale: Locale): Criterion {
  const urlSlug = urlSlugOf(facts)
  return {
    ...facts,
    principle: principleOf(facts.id),
    guideline: guidelineOf(facts.id),
    urlSlug,
    w3cUrl: w3cUrlOf(facts),
    path: hasCopy(facts.id) ? `${WCAG_HUB_PATH}/${urlSlug}` : undefined,
    copy: getCopy(facts.id, locale),
    example: examples[facts.id],
  }
}

/** Every criterion, in WCAG order. */
export function getCriteria(locale: Locale): Criterion[] {
  return criteria.map((facts) => build(facts, locale))
}

/** A criterion by its English URL segment ("1-4-3-contrast-minimum"). */
export function getCriterionByUrlSlug(urlSlug: string, locale: Locale): Criterion | undefined {
  const facts = criteria.find((f) => urlSlugOf(f) === urlSlug)
  return facts && build(facts, locale)
}

/** English paths of every criterion page that exists, for the route list. */
export function criterionPaths(): string[] {
  return criteria.filter((f) => hasCopy(f.id)).map((f) => `${WCAG_HUB_PATH}/${urlSlugOf(f)}`)
}

/** The page title of a criterion, for <title> (the site suffix is added later). */
export function criterionSeoTitle(c: Criterion, locale: Locale): string | undefined {
  return c.copy && seoTitleOf(c.id, c.copy, locale)
}
