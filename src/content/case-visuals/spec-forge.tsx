import { ArrowUpRight } from "lucide-react"
import { CaseFigure } from "@/components/case-figure"
import { Button } from "@/components/ui/button"
import { SPEC_FORGE_URL } from "@/content/tools"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"
// Imported rather than referenced by path, so Vite fingerprints them and the
// build fails loudly on a typo instead of shipping a broken <img>.
import coverImg from "@/assets/cases/spec-forge/cover.webp"
import optionsImg from "@/assets/cases/spec-forge/print1.webp"
import resultImg from "@/assets/cases/spec-forge/print2.webp"


/**
 * Spec Forge.
 *
 * No metrics row. The numbers this case has (421 layers, 1,131 bindings, 72
 * variants) describe one run over one button, not something built: as figures
 * at the top they read as achievement, and they are evidence. They carry the
 * argument in the result figure's caption instead, where the screenshot backs
 * them up.
 *
 * The two panel shots are narrow (~425px), so they are held to their own width.
 * Stretched to the reading column they blur, and a plugin panel that wide would
 * misrepresent how it actually sits inside Figma.
 */
export function specForgeVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    inserts: [
      {
        anchor: tr(
          "It runs entirely inside Figma with no network access, so nothing about the design system leaves the file.",
          "Ele roda inteiro dentro do Figma, sem acesso à rede, então nada sobre o design system sai do arquivo.",
        ),
        node: (
          <CaseFigure
            src={coverImg}
            alt={tr(
              "Spec Forge cover art: the plugin panel over a dark grid, beside the product name.",
              "Capa do Spec Forge: o painel do plugin sobre um grid escuro, ao lado do nome do produto.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "You select a component, an instance, a variant set or a frame, choose how much detail you want, and run it. The spec comes back as Markdown, ready to paste.",
          "Você seleciona um componente, uma instância, um conjunto de variantes ou um frame, escolhe quanto detalhe quer e roda. A spec volta em Markdown, pronta para colar.",
        ),
        node: (
          <CaseFigure
            src={optionsImg}
            alt={tr(
              "The plugin panel: a Compact and Detailed toggle, then six checkboxes for nested components, bound variables, component properties, text and paint styles, layout data and hidden layers.",
              "O painel do plugin: um seletor entre Compact e Detailed, e seis caixas de seleção para componentes aninhados, variáveis ligadas, propriedades de componente, estilos de texto e de cor, dados de layout e camadas ocultas.",
            )}
            caption={tr(
              "Two levels of detail and six switches. The defaults keep everything except hidden layers, which is the right starting point for a component and the wrong one for a page.",
              "Dois níveis de detalhe e seis chaves. O padrão mantém tudo menos as camadas ocultas, que é o ponto de partida certo para um componente e o errado para uma página.",
            )}
            width="max-w-xs"
            framed
          />
        ),
      },
      {
        // The summary line is the case's argument, stated by the product itself.
        anchor: tr(
          "Those reasons ship in the spec, so the agent can see what the plugin kept and why rather than trusting a black box.",
          "Esses motivos vão na spec, para o agente ver o que o plugin manteve e por quê, em vez de confiar numa caixa-preta.",
        ),
        node: (
          <CaseFigure
            src={resultImg}
            alt={tr(
              "The generated result for a Button: 421 layers, 1131 token bindings, 1131 inferences, above the Markdown spec listing the variant groups Hierarchy, Size and State.",
              "O resultado gerado para um Button: 421 camadas, 1131 ligações de token e 1131 inferências, acima da spec em Markdown que lista os grupos de variantes Hierarchy, Size e State.",
            )}
            caption={tr(
              "One button, extracted: three variant axes producing 72 variants, 421 layers and 1,131 token bindings. The spec opens by naming the axes before it lists anything, so the agent reads the shape of the component before its contents.",
              "Um botão, extraído: três eixos de variante gerando 72 variantes, 421 camadas e 1.131 ligações de token. A spec começa nomeando os eixos antes de listar qualquer coisa, para o agente ler o formato do componente antes do conteúdo.",
            )}
            width="max-w-xs"
            framed
          />
        ),
      },
      {
        // The plugin is public and installable, so the case ends on the way in.
        anchor: tr("It is on the Figma Community.", "Está na Figma Community."),
        node: (
          <div className="mt-10">
            <Button asChild size="lg">
              <a href={SPEC_FORGE_URL} target="_blank" rel="noopener noreferrer">
                {tr("Open Spec Forge on Figma", "Abrir o Spec Forge no Figma")}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ),
      },
    ],
  }
}
