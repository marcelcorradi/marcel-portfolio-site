import { CaseFigure } from "@/components/case-figure"
import { CaseGallery } from "@/components/case-gallery"
import { CaseViolation, type Violation } from "@/components/case-violation"
import { OnflyLogo } from "@/components/brand-logos"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"
import contrastImg from "@/assets/cases/onfly/acessibilidade1-imageonly.webp"
import carouselImg from "@/assets/cases/onfly/acessibilidade3-imageonly.webp"
import altTextImg from "@/assets/cases/onfly/acessibilidade4-imageonly.webp"
import insightsImg from "@/assets/cases/onfly/research-insights.webp"
import panoramaImg from "@/assets/cases/onfly/interview-panorama.webp"
import typographyImg from "@/assets/cases/onfly/audit-typography.webp"
import colorsImg from "@/assets/cases/onfly/audit-colors.webp"
import spacingImg from "@/assets/cases/onfly/audit-spacing.webp"
import inventoryImg from "@/assets/cases/onfly/component-inventory.webp"
import tokensBrandImg from "@/assets/cases/onfly/tokens-1.webp"
import tokensThemeImg from "@/assets/cases/onfly/tokens-2.webp"
import buttonImg from "@/assets/cases/onfly/Button.webp"
import textInputImg from "@/assets/cases/onfly/Text-input.webp"
import metricsCardImg from "@/assets/cases/onfly/Metrics-card.webp"
import chipImg from "@/assets/cases/onfly/Chip.webp"
import avatarImg from "@/assets/cases/onfly/Avatar.webp"

type Tr = ReturnType<typeof translator>

/**
 * Accessibility findings, shown as evidence plus text rather than as exported
 * slides. A section about accessibility should not ship its argument as a
 * picture of words.
 */
const violations = (tr: Tr): Violation[] => [
  {
    criterion: "1.4.3 AA",
    requirement: tr(
      "Text must meet a minimum contrast ratio.",
      "O texto precisa atingir uma taxa de contraste mínima.",
    ),
    image: contrastImg,
    alt: tr(
      "Three shortcut buttons labelled Relatórios, Reservar and Despesas, with a contrast checker showing #007DC7 on white at a ratio of 4.41 to 1, failing AA for normal text.",
      "Três botões de atalho, Relatórios, Reservar e Despesas, com um verificador de contraste mostrando #007DC7 sobre branco numa taxa de 4,41 para 1, reprovado no AA para texto normal.",
    ),
    problem: tr(
      "The primary blue on white measured 4.41:1. It passes for large text and fails for the size these labels actually used, on the shortcuts sitting at the top of the home screen.",
      "O azul primário sobre branco mediu 4,41:1. Passa para texto grande e reprova no tamanho que esses labels de fato usavam, nos atalhos que ficam no topo da tela inicial.",
    ),
    fix: tr(
      "Darken the blue used for text until it clears 4.5:1, and keep the original tone for large text and graphics, where it already passed.",
      "Escurecer o azul usado em texto até passar de 4,5:1, e manter o tom original para texto grande e gráficos, onde ele já passava.",
    ),
  },
  {
    criterion: "4.1.2 A",
    requirement: tr(
      "Controls must expose an accessible name.",
      "Os controles precisam expor um nome acessível.",
    ),
    image: carouselImg,
    alt: tr(
      "A promotional carousel with its two pagination dots highlighted, the controls that announce no name to a screen reader.",
      "Um carrossel promocional com os dois pontos de paginação destacados, os controles que não anunciam nenhum nome para um leitor de tela.",
    ),
    problem: tr(
      'The carousel dots announced as "button" and nothing else. A screen reader user could tell something was focusable but not what it would do.',
      'Os pontos do carrossel eram anunciados como "botão" e nada mais. Quem usa leitor de tela sabia que havia algo focável, mas não o que aquilo faria.',
    ),
    fix: tr(
      'aria-label="Previous slide" / aria-label="Next slide"',
      'aria-label="Slide anterior" / aria-label="Próximo slide"',
    ),
    fixIsCode: true,
  },
  {
    criterion: "1.1.1 A",
    requirement: tr(
      "Non-text content must have a text alternative.",
      "Conteúdo que não é texto precisa ter uma alternativa em texto.",
    ),
    image: altTextImg,
    alt: tr(
      "A greeting banner with an aeroplane illustration highlighted, marking an image with no text alternative.",
      "Um banner de boas-vindas com a ilustração de um avião destacada, marcando uma imagem sem alternativa em texto.",
    ),
    problem: tr(
      "The banner illustration carried no alternative text, so a screen reader skipped it entirely. The same was true of the product logo, which announced its element id.",
      "A ilustração do banner não tinha texto alternativo, então o leitor de tela pulava a imagem inteira. O mesmo acontecia com o logo do produto, que anunciava o id do elemento.",
    ),
    fix: tr('alt="An aeroplane in flight"', 'alt="Um avião em voo"'),
    fixIsCode: true,
  },
]

export function onflyVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    logo: OnflyLogo,
    logoClassName: "h-6",

    // The three numbers that describe the system itself. The agent's conformance
    // result (44% without the skill, 98% with it) used to sit here as a fourth
    // card and read as a before/after of the design system, because a row of
    // counts sets that expectation and an arrow reinforces it. It is a controlled
    // comparison of two conditions, so it belongs in the prose that explains the
    // method, next to the paragraph describing how it was measured.
    metrics: [
      {
        value: "611",
        label: "Design tokens",
        note: tr("primitive, semantic, component", "primitivos, semânticos, de componente"),
      },
      {
        value: "143",
        label: tr("Components", "Componentes"),
        note: tr("Figma library rebuilt from scratch", "biblioteca do Figma refeita do zero"),
      },
      {
        value: "~40",
        label: tr("Developers", "Desenvolvedores"),
        note: tr("plus 5 designers", "mais 5 designers"),
      },
    ],

    inserts: [
      {
        anchor: tr(
          "filtered by team, by type, and by theme.",
          "filtrado por time, por tipo e por tema.",
        ),
        node: (
          <CaseFigure
            src={insightsImg}
            alt={tr(
              "Diagnosis slide: 482 insights collected, 36% of them pains, 54% of those pains related to the absence of a design system, with the distribution by insight type.",
              "Slide de diagnóstico: 482 insights coletados, 36% deles dores, 54% dessas dores ligadas à falta de um design system, com a distribuição por tipo de insight.",
            )}
            caption={tr(
              "482 insights, categorised by type. Pains were 36% of everything raised, and over half of them traced to the missing design system.",
              "482 insights, categorizados por tipo. As dores foram 36% de tudo o que foi levantado, e mais da metade delas vinha da falta de um design system.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "take into any room in the company and point at.",
          "levar para qualquer sala da empresa e apontar.",
        ),
        node: (
          <CaseFigure
            src={panoramaImg}
            alt={tr(
              "The dashboard's final overview: total stakeholders and insights, most-cited themes by type, and a table pairing each recommendation with the evidence behind it.",
              "A visão geral final do dashboard: total de stakeholders e de insights, temas mais citados por tipo e uma tabela que liga cada recomendação à evidência por trás dela.",
            )}
            caption={tr(
              "Every recommendation carried the evidence that produced it. Prioritise standardisation, because the tag came up 101 times.",
              "Cada recomendação trazia a evidência que a gerou. Priorizar a padronização, porque a tag apareceu 101 vezes.",
            )}
          />
        ),
      },
      {
        anchor: tr(
          "used one family on a modular scale.",
          "usavam uma família numa escala modular.",
        ),
        node: (
          <CaseFigure
            src={typographyImg}
            alt={tr(
              "Audit slide showing Onfly's 102 typographic variants against Travelperk's 17 and Expensify's 39.",
              "Slide da auditoria mostrando as 102 variações tipográficas da Onfly contra 17 da Travelperk e 39 da Expensify.",
            )}
            caption={tr(
              "102 type variants against Travelperk's 17.",
              "102 variações tipográficas contra 17 da Travelperk.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "not different enough for anyone to see why.",
          "não diferentes o bastante para alguém entender por quê.",
        ),
        node: (
          <CaseFigure
            src={colorsImg}
            alt={tr(
              "Audit slide showing the 60 colours found in the product, including 16 greys and 13 blues, several of them nearly identical.",
              "Slide da auditoria mostrando as 60 cores encontradas no produto, incluindo 16 cinzas e 13 azuis, vários deles quase idênticos.",
            )}
            caption={tr(
              "60 colours with no organisation. The blues at the bottom are separate values that look the same.",
              "60 cores sem organização. Os azuis embaixo são valores separados que parecem iguais.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "no scale underneath for anything to land on.",
          "nenhuma escala por baixo em que qualquer coisa pudesse se apoiar.",
        ),
        node: (
          <CaseFigure
            src={spacingImg}
            alt={tr(
              "Audit slide listing 101 unique spacing values, including decimals like 4.8px, 6.4px and 14.69px.",
              "Slide da auditoria listando 101 valores únicos de espaçamento, incluindo decimais como 4,8px, 6,4px e 14,69px.",
            )}
            caption={tr(
              "101 spacing values against Travelperk's 44, decimals included.",
              "101 valores de espaçamento contra 44 da Travelperk, com decimais.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "or on whether labels were uppercase.",
          "nem sobre os labels serem em caixa alta.",
        ),
        node: (
          <CaseFigure
            src={inventoryImg}
            alt={tr(
              "Inventory slide showing the buttons found across the product side by side: different colours, corner radii, heights and label casing.",
              "Slide do inventário mostrando os botões encontrados no produto lado a lado: cores, raios de borda, alturas e caixa dos labels diferentes.",
            )}
            caption={tr(
              "A single component type, as found in the product. Nobody decided this; it accumulated.",
              "Um único tipo de componente, como foi encontrado no produto. Ninguém decidiu isso; foi se acumulando.",
            )}
            framed
          />
        ),
      },
      {
        anchor: tr(
          "Three of them show the range of what was failing.",
          "Três delas mostram a variedade do que estava falhando.",
        ),
        node: (
          <>
            {violations(tr).map((violation) => (
              <CaseViolation key={violation.criterion + violation.image} {...violation} />
            ))}
          </>
        ),
      },
      {
        anchor: tr(
          "for cases where a specific part needs its own decision.",
          "para os casos em que uma parte específica precisa de uma decisão própria.",
        ),
        node: (
          <CaseFigure
            src={tokensBrandImg}
            alt={tr(
              "The Figma Variables panel showing the collections: Brand 136, Foundation 37, Theme 118, Layout 43, Typography 101, Effects 80 and Grid 24, with the brand colour scale from 50 to 950.",
              "O painel de Figma Variables com as coleções: Brand 136, Foundation 37, Theme 118, Layout 43, Typography 101, Effects 80 e Grid 24, com a escala da cor da marca de 50 a 950.",
            )}
            caption={tr(
              "The primitive layer. Each collection holds raw values, with the brand colour running 50 to 950.",
              "A camada primitiva. Cada coleção guarda valores crus, com a cor da marca indo de 50 a 950.",
            )}
          />
        ),
      },
      {
        anchor: tr("everyone after had copied.", "todo mundo depois tinha copiado."),
        node: (
          <CaseFigure
            src={tokensThemeImg}
            alt={tr(
              "The Theme collection in Figma, where semantic tokens like brand-solid, error-subtle-1 and disabled-subtle resolve to primitive values such as color/brand/500 and color/danger/50.",
              "A coleção Theme no Figma, em que tokens semânticos como brand-solid, error-subtle-1 e disabled-subtle resolvem para valores primitivos como color/brand/500 e color/danger/50.",
            )}
            caption={tr(
              "The semantic layer, pointing back at the primitives. `brand-solid` is not a hex, it is a reference to `color/brand/500`.",
              "A camada semântica, apontando de volta para os primitivos. `brand-solid` não é um hex, é uma referência a `color/brand/500`.",
            )}
          />
        ),
      },
      {
        anchor: tr(
          "rebuilding cost less than repairing.",
          "reconstruir custava menos que consertar.",
        ),
        node: (
          <CaseGallery
            items={[
              {
                src: buttonImg,
                title: "Button.",
                caption: tr(
                  "Four styles across five intents, five states and three sizes, in both orientations. This is the same component the audit found scattered in eight unrelated versions.",
                  "Quatro estilos em cinco intenções, cinco estados e três tamanhos, nas duas orientações. É o mesmo componente que a auditoria encontrou espalhado em oito versões sem relação entre si.",
                ),
                alt: tr(
                  "The button component in Figma: a large matrix of solid, light, outlined and text styles crossed with primary, success, warning, danger and info intents, each in enabled, focused, hovered, pressed and disabled states, at three sizes.",
                  "O componente de botão no Figma: uma matriz grande de estilos solid, light, outlined e text cruzados com as intenções primary, success, warning, danger e info, cada uma nos estados habilitado, com foco, hover, pressionado e desabilitado, em três tamanhos.",
                ),
              },
              {
                src: textInputImg,
                title: tr("Text input.", "Campo de texto."),
                caption: tr(
                  "Seven states at three sizes. The focus ring is its own token, so every field in the product treats focus the same way.",
                  "Sete estados em três tamanhos. O anel de foco é um token próprio, então todo campo do produto trata o foco do mesmo jeito.",
                ),
                alt: tr(
                  "The text input component showing empty, active, filled, error, success, disabled and read-only states at large, medium and small sizes.",
                  "O componente de campo de texto nos estados vazio, ativo, preenchido, erro, sucesso, desabilitado e somente leitura, nos tamanhos grande, médio e pequeno.",
                ),
              },
              {
                src: metricsCardImg,
                title: tr("Metrics card.", "Card de métricas."),
                caption: tr(
                  "The semantic intents applied to a composite component: brand, info, success, warning and danger, each across three states.",
                  "As intenções semânticas aplicadas a um componente composto: brand, info, success, warning e danger, cada uma em três estados.",
                ),
                alt: tr(
                  "The metrics card component in brand, info, success, warning and danger variants, each shown enabled, hovered and selected.",
                  "O componente de card de métricas nas variantes brand, info, success, warning e danger, cada uma habilitada, em hover e selecionada.",
                ),
              },
              {
                src: chipImg,
                title: "Chip.",
                caption: tr(
                  "Composition in practice. The close button inside it carries its own component tokens rather than inheriting the chip's.",
                  "Composição na prática. O botão de fechar dentro dele tem os próprios tokens de componente, em vez de herdar os do chip.",
                ),
                alt: tr(
                  "The chip component and its variants, including the version with a close button.",
                  "O componente chip e as variantes dele, incluindo a versão com botão de fechar.",
                ),
              },
              {
                src: avatarImg,
                title: "Avatar.",
                caption: tr(
                  "The component with the most dedicated tokens in the system, covering sizes, fallbacks and grouping.",
                  "O componente com mais tokens dedicados no sistema, cobrindo tamanhos, fallbacks e agrupamento.",
                ),
                alt: tr(
                  "The avatar component across its sizes and fallback treatments.",
                  "O componente avatar nos seus tamanhos e tratamentos de fallback.",
                ),
              },
            ]}
          />
        ),
      },
    ],
  }
}
