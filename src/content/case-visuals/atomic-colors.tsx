import { ArrowUpRight } from "lucide-react"
import { CaseFigure } from "@/components/case-figure"
import { Button } from "@/components/ui/button"
import { ATOMIC_COLORS_URL } from "@/content/tools"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"
// Imported rather than referenced by path, so Vite fingerprints them and the
// build fails loudly on a typo instead of shipping a broken <img>.
import semanticImg from "@/assets/cases/atomic-works/semantic-suggestions.webp"
import scaleImg from "@/assets/cases/atomic-works/screen-logged.webp"


/**
 * Atomic Colors.
 *
 * The only case whose subject is still running, so it ends on a link to the
 * live product rather than on a result. Screenshots are browser captures in the
 * app's dark theme, not Figma exports: they were converted straight to WebP,
 * skipping `to-webp.mjs`, whose canvas crop reads a dark UI as margin and eats
 * the interface.
 */
export function atomicColorsVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    metrics: [
      { value: "11", label: tr("shades per scale", "tons por escala") },
      { value: "6", label: tr("semantic colours", "cores semânticas") },
      { value: "5", label: tr("export formats", "formatos de exportação") },
    ],

    inserts: [
      {
        // The thesis, on screen. Discovery failing while the rest pass is the
        // whole argument for the check existing, so it leads.
        anchor: tr(
          "If two of them are not, it fixes that before you ever see it.",
          "Se duas delas não estão, ele corrige isso antes de você ver.",
        ),
        node: (
          <CaseFigure
            src={semanticImg}
            alt={tr(
              "The Semantic Colors panel: success, warning, error, discovery, info and neutral generated from a blue reference, each carrying three colour blindness scores and a verdict. Discovery reads fail, info reads borderline, the rest read accessible.",
              "O painel Semantic Colors: sucesso, alerta, erro, descoberta, informação e neutro gerados a partir de uma referência azul, cada um com três notas de daltonismo e um veredito. Descoberta aparece como reprovada, informação como limítrofe, e o resto como acessível.",
            )}
            caption={tr(
              "Every semantic colour carries three scores, one per type of colour blindness, and is judged on the worst of them. Discovery failed against the palette here, which is the check doing its job.",
              "Cada cor semântica tem três notas, uma por tipo de daltonismo, e é julgada pela pior delas. Aqui a cor de descoberta reprovou contra a paleta, que é a verificação fazendo o trabalho dela.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "That means the code it exports matches what you would have got by hand.",
          "Isso significa que o código exportado bate com o que você teria feito à mão.",
        ),
        node: (
          <CaseFigure
            src={scaleImg}
            alt={tr(
              "The generator: one blue brand colour, the eleven shades derived from it, and the export panel showing tabs for CSS, SCSS, JavaScript, JSON and Figma Variables.",
              "O gerador: uma cor de marca azul, os onze tons derivados dela e o painel de exportação com abas para CSS, SCSS, JavaScript, JSON e Figma Variables.",
            )}
            caption={tr(
              "One hex in, eleven shades out, and the export sitting directly underneath. Shade 500 is the colour you typed; the rest are it, layered over white or black.",
              "Um hex entra, onze tons saem, e a exportação fica logo abaixo. O tom 500 é a cor que você digitou; os outros são ela, sobreposta ao branco ou ao preto.",
            )}
            framed
          />
        ),
      },
      {
        // The only case still running, so it closes on a way in rather than on a
        // result. New tab: the reader is mid-portfolio and should keep their place.
        anchor: tr(
          "It is live at atomicolors.com, free, with no account to create.",
          "Está no ar em atomicolors.com, gratuito, sem conta para criar.",
        ),
        node: (
          <div className="mt-10">
            <Button asChild size="lg">
              <a href={ATOMIC_COLORS_URL} target="_blank" rel="noopener noreferrer">
                {tr("Open Atomic Colors", "Abrir o Atomic Colors")}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ),
      },
    ],
  }
}
