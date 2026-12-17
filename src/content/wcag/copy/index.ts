import type { Locale } from "@/i18n/locale"
import { criteria } from "../criteria"
import type { CopyTable, CriterionCopy } from "./types"
import { perceivable as perceivableEn } from "./en/perceivable"
import { operable as operableEn } from "./en/operable"
import { understandable as understandableEn } from "./en/understandable"
import { robust as robustEn } from "./en/robust"
import { perceivable as perceivablePt } from "./pt/perceivable"
import { operable as operablePt } from "./pt/operable"
import { understandable as understandablePt } from "./pt/understandable"
import { robust as robustPt } from "./pt/robust"

export type { CriterionCopy } from "./types"

const tables: Record<Locale, CopyTable> = {
  en: { ...perceivableEn, ...operableEn, ...understandableEn, ...robustEn },
  pt: { ...perceivablePt, ...operablePt, ...understandablePt, ...robustPt },
}

/** The words of a criterion in a language, or undefined while it is unwritten. */
export function getCopy(id: string, locale: Locale): CriterionCopy | undefined {
  return tables[locale][id]
}

/**
 * A criterion gets its own page only once both languages have its words
 * (decided 2026-12-17: no thin pages). Until then its card links to W3C.
 */
export function hasCopy(id: string): boolean {
  return Boolean(tables.en[id] && tables.pt[id])
}

/** "WCAG 1.4.3 Contrast (Minimum): how to meet and test it" (pattern approved 2026-12-17). */
export function seoTitleOf(id: string, copy: CriterionCopy, locale: Locale): string {
  if (copy.seoTitle) return copy.seoTitle
  const tail = locale === "pt" ? "como atender e testar" : "how to meet and test it"
  return `WCAG ${id} ${copy.title}: ${tail}`
}

// The two languages must cover the same criteria, and only real ones.
const known = new Set(criteria.map((c) => c.id))
for (const id of Object.keys(tables.en)) {
  if (!known.has(id)) throw new Error(`wcag copy: ${id} is not a WCAG 2.2 criterion`)
  if (!tables.pt[id]) throw new Error(`wcag copy: ${id} has English but no Portuguese`)
}
for (const id of Object.keys(tables.pt)) {
  if (!tables.en[id]) throw new Error(`wcag copy: ${id} has Portuguese but no English`)
}
