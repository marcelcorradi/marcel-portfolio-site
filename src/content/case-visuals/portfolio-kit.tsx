import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PORTFOLIO_KIT_URL } from "@/content/tools"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"

/**
 * Portfolio Kit.
 *
 * Prose only for now. The kit is this site's own foundation, so the case
 * itself is the screenshot. It ends on the download, not on a live product.
 */
export function portfolioKitVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    inserts: [
      {
        anchor: tr("The latest version is on GitHub.", "A versão mais recente está no GitHub."),
        node: (
          <div className="mt-10">
            <Button asChild size="lg">
              <a href={PORTFOLIO_KIT_URL} target="_blank" rel="noopener noreferrer">
                {tr("Download Portfolio Kit", "Baixar o Portfolio Kit")}
                <Download data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ),
      },
    ],
  }
}
