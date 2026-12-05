import type { ComponentType, ReactNode, SVGProps } from "react"
import type { Metric } from "@/components/case-metrics"
import type { Locale } from "@/i18n/locale"

/**
 * The visuals' words in both languages, side by side, so an English edit sits
 * next to the Portuguese it has to update:
 *
 *   const tr = translator(locale)
 *   caption: tr("Every brand, one set of names.", "Todas as marcas, um só conjunto de nomes."),
 *
 * scripts/check-anchors.mjs reads `anchor: tr("…", "…")` this way: keep both
 * strings as plain double-quoted literals on that call.
 */
export function translator(locale: Locale) {
  return <T,>(en: T, pt: T): T => (locale === "pt" ? pt : en)
}

/**
 * A visual anchored to a sentence in the case's Markdown.
 *
 * The anchor is the exact text the visual should follow. Keeping it here rather
 * than in the Markdown means the writing stays prose and the page owns the
 * visuals, at the cost of the anchor having to match the body verbatim.
 */
export interface CaseInsert {
  anchor: string
  node: ReactNode
}

/** Everything a case page needs beyond the Markdown itself. */
export interface CaseVisuals {
  /** Brand logo for the header, so it matches the card the reader clicked. */
  logo?: ComponentType<SVGProps<SVGSVGElement>>
  /** Per-logo optical height, e.g. "h-6". */
  logoClassName?: string
  /** The scannable figures above the prose. */
  metrics?: Metric[]
  /** Visuals placed between paragraphs, in the order they appear. */
  inserts?: CaseInsert[]
}
