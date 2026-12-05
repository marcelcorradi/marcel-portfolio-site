import type { Locale } from "@/i18n/locale"
import type { CaseVisuals } from "./types"
import { onflyVisuals } from "./onfly-design-system"
import { whirlpoolVisuals } from "./whirlpool-design-system"
import { esferaVisuals } from "./esfera-design-system"
import { atomicColorsVisuals } from "./atomic-colors"
import { specForgeVisuals } from "./spec-forge"
import { designAuditVisuals } from "./design-audit"
import { radarDoScoopVisuals } from "./radar-do-scoop"
import { portfolioKitVisuals } from "./portfolio-kit"

/**
 * Each case's visuals, by English slug, built for a language.
 *
 * A case with no entry here renders as prose, which is the correct fallback:
 * the Markdown is the case, and the figures are an enhancement on top of it.
 * Add a case by dropping a file in this folder and registering it below.
 *
 * Every file exports `(locale) => CaseVisuals` and writes its words with
 * `tr(english, portuguese)`, anchors included: an anchor must match the
 * Markdown of its own language verbatim (scripts/check-anchors.mjs).
 */
const caseVisuals: Record<string, (locale: Locale) => CaseVisuals> = {
  "onfly-design-system": onflyVisuals,
  "whirlpool-design-system": whirlpoolVisuals,
  "esfera-design-system": esferaVisuals,
  "atomic-colors": atomicColorsVisuals,
  "spec-forge": specForgeVisuals,
  "design-audit": designAuditVisuals,
  "radar-do-scoop": radarDoScoopVisuals,
  "portfolio-kit": portfolioKitVisuals,
}

export function getCaseVisuals(slug: string | undefined, locale: Locale = "en"): CaseVisuals {
  const build = slug ? caseVisuals[slug] : undefined
  return build ? build(locale) : {}
}

export type { CaseVisuals, CaseInsert } from "./types"
