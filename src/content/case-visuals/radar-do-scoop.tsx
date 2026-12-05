import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"

const PRODUCT_URL = "https://radardoscoop.com"

/**
 * Radar do Scoop.
 *
 * Prose only for now: screenshots come later. The site is live and free, so
 * the case still ends on the way in, like the other product cases.
 */
export function radarDoScoopVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    inserts: [
      {
        anchor: tr("It is live at radardoscoop.com.", "Está no ar em radardoscoop.com."),
        node: (
          <div className="mt-10">
            <Button asChild size="lg">
              <a href={PRODUCT_URL} target="_blank" rel="noopener noreferrer">
                {tr("Open Radar do Scoop", "Abrir o Radar do Scoop")}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ),
      },
    ],
  }
}
