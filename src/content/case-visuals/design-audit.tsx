import { ArrowUpRight } from "lucide-react"
import { CaseFigure } from "@/components/case-figure"
import { Button } from "@/components/ui/button"
import { DESIGN_AUDIT_URL } from "@/content/tools"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"
// Imported rather than referenced by path, so Vite fingerprints them and the
// build fails loudly on a typo instead of shipping a broken <img>.
import panelImg from "@/assets/cases/design-audit/print1.webp"
import a11yImg from "@/assets/cases/design-audit/print2.webp"
import reportImg from "@/assets/cases/design-audit/print3.webp"
import gridImg from "@/assets/cases/design-audit/print4.webp"
import typeImg from "@/assets/cases/design-audit/print5.webp"
import iconsImg from "@/assets/cases/design-audit/print6.webp"
import spacingImg from "@/assets/cases/design-audit/print7.webp"
import a11yReportImg from "@/assets/cases/design-audit/print8.webp"


/**
 * Design Audit.
 *
 * No metrics row: it has 13 installs and no reviews, so any adoption number
 * would undersell a product whose argument is what it extracts, not who uses it.
 * The evidence lives in the figures instead, where the panel and the report show
 * the mechanic working on a real site.
 *
 * The captures are the product in Portuguese, which is what it actually ships
 * in. The English captions carry the reading rather than restating the labels,
 * so the screenshots stay evidence instead of needing translation; on the
 * Portuguese page they simply match.
 */
export function designAuditVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    inserts: [
      {
        // The mechanic described just above: browse, and it collects on its own.
        anchor: tr(
          "By the time you have clicked through a product, a checkout and a settings page, you are holding that site's visual language.",
          "Quando você termina de clicar por um produto, um checkout e uma página de configurações, tem nas mãos a linguagem visual daquele site.",
        ),
        node: (
          <CaseFigure
            src={panelImg}
            alt={tr(
              "The Design Audit side panel open beside a website, listing the current page above export and global action buttons, with collapsed sections for screenshots, colours, typography and icons.",
              "O painel lateral do Design Audit aberto ao lado de um site, com a página atual acima dos botões de exportação e de ações gerais, e seções recolhidas para capturas, cores, tipografia e ícones.",
            )}
            caption={tr(
              "The panel sits beside the site and fills itself in, one section per audit. It is pointed at my own portfolio here, which is the fairest thing to audit in public.",
              "O painel fica ao lado do site e se preenche sozinho, uma seção por auditoria. Aqui ele está apontado para o meu próprio portfólio, que é a coisa mais justa para auditar em público.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "It runs the pages you visited against WCAG and scores them, which means the same walk through a site that tells you what its design system is also tells you where it fails the people using it.",
          "Ela roda as páginas que você visitou contra a WCAG e dá uma nota, o que significa que a mesma navegação que mostra qual é o design system de um site também mostra onde ele falha com as pessoas que o usam.",
        ),
        node: (
          <CaseFigure
            src={a11yImg}
            alt={tr(
              "The accessibility section of the panel: counts for critical, serious and passed checks, then violations listed with their WCAG criterion, including a contrast failure and a missing alt attribute.",
              "A seção de acessibilidade do painel: contagens de verificações críticas, sérias e aprovadas, e as violações listadas com o critério da WCAG, incluindo uma falha de contraste e um atributo alt ausente.",
            )}
            caption={tr(
              "Every violation arrives tied to the criterion it breaks, grouped by severity. A finding you cannot trace to a rule is a finding nobody acts on.",
              "Cada violação chega ligada ao critério que ela quebra, agrupada por gravidade. Um achado que não dá para ligar a uma regra é um achado sobre o qual ninguém age.",
            )}
            framed
          />
        ),
      },
      {
        // The consolidated report is the payoff the section has been building to.
        anchor: tr(
          "Then it hands it back in a form you can use: an SVG per audit, built to drop into Figma, or one report with everything in it.",
          "Depois ela devolve tudo num formato que dá para usar: um SVG por auditoria, feito para soltar no Figma, ou um relatório com tudo dentro.",
        ),
        node: (
          <CaseFigure
            src={reportImg}
            alt={tr(
              "The exported HTML report: a tab bar reading Overview, Colors, Typography, Icons, Grid & Layout, Spacing and Accessibility, with the colour tab open on a full palette of twenty-seven swatches labelled with their hex values.",
              "O relatório HTML exportado: uma barra de abas com Visão geral, Cores, Tipografia, Ícones, Grid e Layout, Espaçamento e Acessibilidade, com a aba de cores aberta numa paleta de vinte e sete amostras identificadas pelos valores hex.",
            )}
            caption={tr(
              "The exported report, one tab per audit. Twenty-seven unique colours off a single page, de-duplicated into one palette.",
              "O relatório exportado, uma aba por auditoria. Vinte e sete cores únicas tiradas de uma só página, sem duplicatas, numa única paleta.",
            )}
            framed
          />
        ),
      },
      {
        // The 4px-grid adherence number is the clearest example of the point the
        // paragraph makes: frequency is what separates a system from a mistake.
        anchor: tr(
          "Spacing reads eleven, converts rem and em to pixels so the values are comparable, and counts how often each one appears, because the number that shows up four hundred times is the system and the one that shows up once is a mistake.",
          "A de espaçamento lê onze, converte rem e em para pixels para os valores serem comparáveis e conta quantas vezes cada um aparece, porque o número que aparece quatrocentas vezes é o sistema e o que aparece uma vez é um erro.",
        ),
        node: (
          <CaseFigure
            src={spacingImg}
            alt={tr(
              "The Spacing tab of the report: 36 unique values across one page, zero inconsistencies, and a 4px grid adherence meter reading 50 percent, above a spacing scale where 4px appears 193 times and 2px appears 4 times.",
              "A aba de Espaçamento do relatório: 36 valores únicos numa página, zero inconsistências e um medidor de aderência ao grid de 4px marcando 50%, acima de uma escala de espaçamento em que 4px aparece 193 vezes e 2px aparece 4 vezes.",
            )}
            caption={tr(
              "Thirty-six spacing values, half of them off the 4px grid. The occurrence counts are the tell: 4px appears 193 times and 2px four times, so one of them is the system and the other is a slip.",
              "Trinta e seis valores de espaçamento, metade deles fora do grid de 4px. As contagens entregam tudo: 4px aparece 193 vezes e 2px quatro vezes, então um deles é o sistema e o outro é um deslize.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "Typography has to make a judgement. It carries a list of thirty-four system fonts, so it can tell you which typefaces a site actually chose and which ones it merely fell back to.",
          "A tipografia precisa fazer um julgamento. Ela carrega uma lista de trinta e quatro fontes de sistema, para conseguir dizer quais fontes um site realmente escolheu e em quais ele só caiu por padrão.",
        ),
        node: (
          <CaseFigure
            src={typeImg}
            alt={tr(
              "A typeface entry in the report: Outfit, tagged as a web font with 60 occurrences and 7 variants, shown as a specimen with size, weight, line height, letter spacing and the usage context each variant appears in.",
              "Uma fonte no relatório: Outfit, marcada como web font, com 60 ocorrências e 7 variações, mostrada como espécime com tamanho, peso, altura de linha, espaçamento entre letras e o contexto de uso em que cada variação aparece.",
            )}
            caption={tr(
              "Each typeface comes back as a specimen with its variants counted. Seven variants of one family, each carrying the context it was found in.",
              "Cada fonte volta como um espécime, com as variações contadas. Sete variações de uma família, cada uma com o contexto em que foi encontrada.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "It recognises nine of the common libraries by their own class names, and for a bare SVG with no library behind it, it tries five different ways to work out what the thing is called before giving up.",
          "Reconhece nove das bibliotecas mais comuns pelos próprios nomes de classe e, para um SVG solto sem biblioteca por trás, tenta cinco jeitos diferentes de descobrir como a coisa se chama antes de desistir.",
        ),
        node: (
          <CaseFigure
            src={iconsImg}
            alt={tr(
              "The Icons tab: 73 total icons split into 1 icon font, 38 SVG icons and 34 image icons, with the detected libraries listed, above a grid of individual SVG icons showing their names and viewBox values.",
              "A aba de Ícones: 73 ícones no total, divididos em 1 fonte de ícones, 38 ícones SVG e 34 ícones de imagem, com as bibliotecas detectadas listadas, acima de um grid de ícones SVG com seus nomes e valores de viewBox.",
            )}
            caption={tr(
              "Seventy-three icons, sorted by how they arrive and by which library they came from. The ones it cannot name still come back, with their viewBox, rather than being dropped.",
              "Setenta e três ícones, organizados pelo jeito como chegam e pela biblioteca de onde vieram. Os que ela não consegue nomear voltam mesmo assim, com o viewBox, em vez de serem descartados.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "Grid and layout is the sixth. It reads the containers a page is built from, the way they arrange their children, and the gaps between them, so the layout rhythm comes out alongside the spacing values.",
          "Grid e layout é a sexta. Ela lê os containers de que uma página é feita, o jeito como eles organizam os filhos e os espaços entre eles, para o ritmo do layout sair junto com os valores de espaçamento.",
        ),
        node: (
          <CaseFigure
            src={gridImg}
            alt={tr(
              "The Grid & Layout tab of the report: 51 unique layouts, 4 CSS Grid patterns, 47 Flexbox patterns across one page analysed, above a bar chart of container widths with occurrence counts.",
              "A aba de Grid e Layout do relatório: 51 layouts únicos, 4 padrões de CSS Grid e 47 de Flexbox numa página analisada, acima de um gráfico de barras com as larguras de container e suas ocorrências.",
            )}
            caption={tr(
              "Container widths ranked by how often each one appears. The widths a site repeats are its layout system, whether or not anyone wrote them down.",
              "Larguras de container ordenadas pela frequência com que aparecem. As larguras que um site repete são o sistema de layout dele, tenha alguém escrito isso ou não.",
            )}
            framed
          />
        ),
      },
      {
        // The panel figure earlier shows a11y findings mid-browse; this is the
        // same audit consolidated, which is the artefact you actually hand over.
        anchor: tr(
          "The accessibility audit runs axe-core against WCAG A and AA, scores the pages you visited, and sorts what it finds into categories you can act on.",
          "A auditoria de acessibilidade roda o axe-core contra a WCAG nos níveis A e AA, dá nota às páginas que você visitou e organiza o que encontra em categorias sobre as quais dá para agir.",
        ),
        node: (
          <CaseFigure
            src={a11yReportImg}
            alt={tr(
              "The Accessibility tab of the report: 20 percent conformance against WCAG 2.1 Level AA, with 3 critical, 95 serious, 14 needing review and 25 passed checks, above violations grouped by category with occurrence counts.",
              "A aba de Acessibilidade do relatório: 20% de conformidade com a WCAG 2.1 nível AA, com 3 verificações críticas, 95 sérias, 14 para revisar e 25 aprovadas, acima das violações agrupadas por categoria com o número de ocorrências.",
            )}
            caption={tr(
              "A conformance score with the counts behind it, and every violation grouped by what it breaks. The score is the headline; the grouping is what makes it fixable.",
              "Uma nota de conformidade com as contagens por trás dela, e cada violação agrupada pelo que ela quebra. A nota é a manchete; o agrupamento é o que torna tudo corrigível.",
            )}
            framed
          />
        ),
      },
      {
        // The extension is public and installable, so the case ends on the way in.
        anchor: tr("It is live on the Chrome Web Store.", "Está no ar na Chrome Web Store."),
        node: (
          <div className="mt-10">
            <Button asChild size="lg">
              <a href={DESIGN_AUDIT_URL} target="_blank" rel="noopener noreferrer">
                {tr(
                  "Get Design Audit on the Chrome Web Store",
                  "Instalar o Design Audit na Chrome Web Store",
                )}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ),
      },
    ],
  }
}
