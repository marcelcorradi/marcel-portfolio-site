import type { Role } from "../criteria"

/**
 * The words of one success criterion, in one language. Original text, written
 * from W3C's WCAG 2.2 and its Understanding documents. Nothing here is copied
 * from another WCAG guide.
 */
export interface CriterionCopy {
  /** The official name: W3C's in English, the authorized pt-BR translation's in Portuguese. */
  title: string
  /** The card and the meta description: 140 to 160 characters, no dash. */
  summary: string
  /** What it asks for, in plain words. One or two paragraphs. */
  plain: string[]
  /** Who it helps, and how. */
  helps: string
  /** How to meet it, by the role that usually does the work. */
  meet: Partial<Record<Role, string[]>>
  /** How to test it, as steps. */
  test: string[]
  /** What usually goes wrong. */
  fails: string[]
  /** Overrides the title pattern (4.1.1 only). */
  seoTitle?: string
}

/** One language's copy for a set of criteria, keyed by number ("1.4.3"). */
export type CopyTable = Record<string, CriterionCopy>
