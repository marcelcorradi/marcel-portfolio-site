import { CaseFigure } from "@/components/case-figure"
import { CaseGallery } from "@/components/case-gallery"
import { CaseTokenTiers } from "@/components/case-token-tiers"
import { WhirlpoolLogo } from "@/components/brand-logos"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"
import themeVariablesImg from "@/assets/cases/whirlpool/gds-theme-variables-1.webp"
import semanticVariablesImg from "@/assets/cases/whirlpool/gds-theme-variables-2.webp"
import polarisVariablesImg from "@/assets/cases/whirlpool/polaris-theme-variables-1.webp"
import atomicDesignImg from "@/assets/cases/whirlpool/web-atomic-design-example.webp"
import productContainerImg from "@/assets/cases/whirlpool/web-product-container-component.webp"
import polarisNavbarImg from "@/assets/cases/whirlpool/polaris-navbar-component.webp"
import polarisInputImg from "@/assets/cases/whirlpool/polaris-input-component.webp"
import polarisDropdownImg from "@/assets/cases/whirlpool/polaris-dropdown-component.webp"
import polarisCardButtonImg from "@/assets/cases/whirlpool/polaris-cardbutton-component.webp"
import aetherButtonImg from "@/assets/cases/whirlpool/web-button-aether-brand.webp"
import amanaButtonImg from "@/assets/cases/whirlpool/web-button-amana-brand.webp"
import jennairButtonImg from "@/assets/cases/whirlpool/web-button-jennair-brand.webp"
import kitchenaidButtonImg from "@/assets/cases/whirlpool/web-button-kitchenaid-brand.webp"
import maytagButtonImg from "@/assets/cases/whirlpool/web-button-maytag-brand.webp"
import whirlpoolButtonImg from "@/assets/cases/whirlpool/web-button-whirlpool-default-brand.webp"

type Tr = ReturnType<typeof translator>

/**
 * The Polaris components Marcel maintained and extended.
 *
 * Each one carries its own written description in the file, which is the
 * technical documentation the engagement produced, and each is shown across all
 * four brands: KitchenAid crimson, Maytag blue, Whirlpool gold, and JennAir's
 * dark treatment. Same component, four brands, one structure.
 */
const polarisComponents = (tr: Tr) => [
  {
    src: polarisNavbarImg,
    title: "Navbar.",
    caption: tr(
      "The clearest case for theming a component rather than forking it. The accent and the labels both change per brand: Inspiration for KitchenAid, Stain Guide for Maytag, Explore for Whirlpool, Culinary Center for JennAir. One component, four brand vocabularies.",
      "O caso mais claro de tematizar um componente em vez de duplicá-lo. O destaque e os labels mudam por marca: Inspiration na KitchenAid, Stain Guide na Maytag, Explore na Whirlpool, Culinary Center na JennAir. Um componente, quatro vocabulários de marca.",
    ),
    alt: tr(
      "The Polaris navbar component documented across four brands, each with a different accent colour and different navigation labels, shown with each of the three tabs active.",
      "O componente de navbar do Polaris documentado em quatro marcas, cada uma com uma cor de destaque e labels de navegação diferentes, mostrado com cada uma das três abas ativa.",
    ),
  },
  {
    src: polarisInputImg,
    title: tr("Input field.", "Campo de texto."),
    caption: tr(
      "Six states per brand, including the password-rules variant. The usage note above it tells a designer how to change the field's height, which is the kind of documentation that stops a component being rebuilt by hand.",
      "Seis estados por marca, incluindo a variante com regras de senha. A nota de uso acima dele diz a um designer como mudar a altura do campo, que é o tipo de documentação que impede um componente de ser refeito à mão.",
    ),
    alt: tr(
      "The Polaris input field component in four brand themes, each showing default, focused, filled, disabled, error and password-validation states.",
      "O componente de campo de texto do Polaris em quatro temas de marca, cada um com os estados default, com foco, preenchido, desabilitado, erro e validação de senha.",
    ),
  },
  {
    src: polarisDropdownImg,
    title: "Dropdown.",
    caption: tr(
      "The selection state is where brand colour has to be unambiguous, so the checkbox fill reads as the brand in every theme while the list structure stays identical.",
      "O estado de seleção é onde a cor da marca precisa ser inequívoca, então o preenchimento da caixa de seleção é a cor da marca em todo tema, enquanto a estrutura da lista fica idêntica.",
    ),
    alt: tr(
      "The Polaris dropdown component across four brands, showing list items, a selected item with a brand-coloured checkbox, and the field-with-label composition.",
      "O componente de dropdown do Polaris em quatro marcas, com itens de lista, um item selecionado com caixa de seleção na cor da marca e a composição de campo com label.",
    ),
  },
  {
    src: polarisCardButtonImg,
    title: tr("Card button.", "Card button."),
    caption: tr(
      "Default, disabled and pressed, in four brands. The disabled state is deliberately the one place all four agree, because a disabled control should not look brand-forward.",
      "Default, desabilitado e pressionado, em quatro marcas. O estado desabilitado é de propósito o único lugar em que as quatro concordam, porque um controle desabilitado não deve chamar atenção para a marca.",
    ),
    alt: tr(
      "The Polaris card button component in default, disabled and pressed states across four brand themes.",
      "O componente card button do Polaris nos estados default, desabilitado e pressionado em quatro temas de marca.",
    ),
  },
]

/**
 * The same button, once per brand.
 *
 * Six slides for seven brands: Whirlpool Default and Whirlpool B2B resolve the
 * button to identical values, so they share a slide rather than shipping two
 * pixel-identical ones, which would read as a bug.
 *
 * Every slide is the same matrix in the same position: Large, Medium and Thin
 * across Primary, Secondary, Tertiary and Neutral, each in Active, Disabled and
 * Highlight. Only the values change. That is the case's argument, so the
 * carousel is the case's most important figure.
 *
 * Counts verified against the Figma variables panel: Primitives 213, Globals 61,
 * Themes 379 per brand.
 */
const brandButtons = (tr: Tr) => [
  {
    src: kitchenaidButtonImg,
    title: "KitchenAid.",
    caption: tr(
      "Crimson on white. The grid below is the full 99-variant matrix: three sizes across four hierarchies, each in active, disabled and highlight.",
      "Carmim sobre branco. O grid abaixo é a matriz completa de 99 variantes: três tamanhos em quatro hierarquias, cada uma em ativo, desabilitado e destaque.",
    ),
    alt: tr(
      "The KitchenAid button matrix: large, medium and thin sizes across primary, secondary, tertiary and neutral hierarchies, in active, disabled and highlight states, rendered in crimson on a white background.",
      "A matriz de botões da KitchenAid: tamanhos large, medium e thin nas hierarquias primária, secundária, terciária e neutra, nos estados ativo, desabilitado e destaque, em carmim sobre fundo branco.",
    ),
  },
  {
    src: jennairButtonImg,
    title: "JennAir.",
    caption: tr(
      "Gold on black, and the same grid in the same order. Nothing about the structure moved; the brand supplied different values for the same tokens.",
      "Dourado sobre preto, e o mesmo grid na mesma ordem. Nada na estrutura mudou; a marca forneceu valores diferentes para os mesmos tokens.",
    ),
    alt: tr(
      "The JennAir button matrix in the identical layout to KitchenAid's, rendered in gold on a black background.",
      "A matriz de botões da JennAir no mesmo layout da KitchenAid, em dourado sobre fundo preto.",
    ),
  },
  {
    src: maytagButtonImg,
    title: "Maytag.",
    caption: tr(
      "Same 379 tokens, filled in with Maytag's values.",
      "Os mesmos 379 tokens, preenchidos com os valores da Maytag.",
    ),
    alt: tr(
      "The Maytag button matrix, in the same layout as the other brands.",
      "A matriz de botões da Maytag, no mesmo layout das outras marcas.",
    ),
  },
  {
    src: amanaButtonImg,
    title: "Amana.",
    caption: tr(
      "Same 379 tokens, filled in with Amana's values.",
      "Os mesmos 379 tokens, preenchidos com os valores da Amana.",
    ),
    alt: tr(
      "The Amana button matrix, in the same layout as the other brands.",
      "A matriz de botões da Amana, no mesmo layout das outras marcas.",
    ),
  },
  {
    src: aetherButtonImg,
    title: "Aether.",
    caption: tr(
      "Aether carried the most primitives of any brand, at 45, and still resolves to the same 379 theme tokens as the rest.",
      "A Aether tinha mais primitivos que qualquer outra marca, 45, e mesmo assim resolve para os mesmos 379 tokens de tema que as demais.",
    ),
    alt: tr(
      "The Aether button matrix, in the same layout as the other brands.",
      "A matriz de botões da Aether, no mesmo layout das outras marcas.",
    ),
  },
  {
    src: whirlpoolButtonImg,
    title: tr("Whirlpool, default and B2B.", "Whirlpool, default e B2B."),
    caption: tr(
      "Two separate brands that currently resolve the button identically. They stay independently themeable, so B2B can diverge later without anyone forking a library.",
      "Duas marcas separadas que hoje resolvem o botão do mesmo jeito. Elas continuam tematizáveis de forma independente, então a B2B pode divergir depois sem ninguém duplicar uma biblioteca.",
    ),
    alt: tr(
      "The Whirlpool button matrix, used by both the default and B2B brand themes.",
      "A matriz de botões da Whirlpool, usada tanto pelo tema default quanto pelo B2B.",
    ),
  },
]

export function whirlpoolVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    logo: WhirlpoolLogo,
    logoClassName: "h-7",

    metrics: [
      {
        value: tr("1,139", "1.139"),
        label: "Design tokens",
        note: tr("653 on web, 486 on mobile", "653 na web, 486 no mobile"),
      },
      {
        value: "7",
        label: tr("Brands", "Marcas"),
        note: tr("on web, plus 4 on mobile", "na web, mais 4 no mobile"),
      },
      {
        value: "379",
        label: tr("Tokens per brand", "Tokens por marca"),
        note: tr("the same ones in every theme", "os mesmos em todo tema"),
      },
      {
        value: tr("2 months", "2 meses"),
        label: tr("To live", "Até entrar no ar"),
        note: tr("in use and evolving from then on", "em uso e evoluindo desde então"),
      },
    ],

    // Anchors must appear in the same order as the Markdown, since each one is
    // matched against the remainder of the body.
    inserts: [
      // Section 1, the hook.
      {
        anchor: tr(
          "variants, instead of one button per brand.",
          "variantes, em vez de um botão por marca.",
        ),
        node: <CaseGallery items={brandButtons(tr)} />,
      },
      // Section 3, the diagnosis of the inherited system.
      {
        anchor: tr(
          "Then there is no shared vocabulary to agree in.",
          "Aí não existe um vocabulário compartilhado em que concordar.",
        ),
        node: (
          <CaseFigure
            src={polarisVariablesImg}
            alt={tr(
              "The Polaris variables panel, showing the Theme collection at 321 tokens with Components at 252 and Semantics at 69, and four brand columns where brand-primary resolves to red, blue, gold and brass.",
              "O painel de variáveis do Polaris, com a coleção Theme em 321 tokens, Components em 252 e Semantics em 69, e quatro colunas de marca em que brand-primary resolve para vermelho, azul, dourado e latão.",
            )}
            caption={tr(
              "Polaris, as I found it. The sidebar tells the story: 252 component tokens against 69 semantic. The four brands do resolve cleanly, but almost every decision lives at the component level rather than in a shared vocabulary.",
              "O Polaris, como encontrei. A barra lateral conta a história: 252 tokens de componente contra 69 semânticos. As quatro marcas resolvem direito, mas quase toda decisão mora no nível do componente, e não num vocabulário compartilhado.",
            )}
          />
        ),
      },
      // Section 4, the architecture.
      {
        anchor: tr(
          "40 component tokens, and 2 composites.",
          "40 tokens de componente e 2 compostos.",
        ),
        node: (
          <CaseTokenTiers
            caption={tr(
              "The three tiers, drawn the way they resolve. Primitives are per brand because a palette cannot be shared; globals are one set everyone agrees on; the theme layer is a single shape instantiated seven times.",
              "As três camadas, desenhadas do jeito que resolvem. Os primitivos são por marca porque uma paleta não pode ser compartilhada; os globais são um conjunto em que todos concordam; a camada de tema é um único formato instanciado sete vezes.",
            )}
            tiers={[
              {
                name: tr("Theme", "Tema"),
                count: 379,
                instances: 7,
                accent: true,
                description: tr(
                  "One shape, filled in once per brand. Every theme answers the same token names, so a brand is a configuration rather than a fork.",
                  "Um formato, preenchido uma vez por marca. Todo tema responde aos mesmos nomes de token, então uma marca é uma configuração, e não um fork.",
                ),
                segments: [
                  { label: tr("semantics", "semânticos"), count: 337 },
                  { label: tr("components", "de componente"), count: 40 },
                  { label: tr("composite", "compostos"), count: 2 },
                ],
              },
              {
                name: tr("Globals", "Globais"),
                count: 61,
                description: tr(
                  "Border, scale, and structural colour. What every brand agrees on regardless of its identity, so it is defined once and never themed.",
                  "Borda, escala e cor estrutural. Aquilo em que todas as marcas concordam, seja qual for a identidade, então é definido uma vez e nunca tematizado.",
                ),
              },
              {
                name: tr("Primitives", "Primitivos"),
                count: 213,
                description: tr(
                  "Raw values, organised by brand: Aether 45, Amana 33, Maytag 29, Whirlpool B2B 28, KitchenAid 27, Whirlpool Default 27, JennAir 24.",
                  "Valores crus, organizados por marca: Aether 45, Amana 33, Maytag 29, Whirlpool B2B 28, KitchenAid 27, Whirlpool Default 27, JennAir 24.",
                ),
              },
            ]}
          />
        ),
      },
      // The claim the case rests on, shown rather than asserted.
      {
        anchor: tr("Not similar ones. The same ones.", "Não parecidos. Os mesmos."),
        node: (
          <CaseFigure
            src={themeVariablesImg}
            alt={tr(
              "The Figma variables panel for GDS Foundations, showing the Themes collection with one column per brand: Aether, Amana, JennAir, KitchenAid, Maytag and Whirlpool Default. Each row is a single token name, such as components/button/background/brand, resolving to a different per-brand primitive in every column.",
              "O painel de variáveis do Figma do GDS Foundations, com a coleção Themes e uma coluna por marca: Aether, Amana, JennAir, KitchenAid, Maytag e Whirlpool Default. Cada linha é um único nome de token, como components/button/background/brand, resolvendo para um primitivo diferente de cada marca em cada coluna.",
            )}
            caption={tr(
              "One row per token, one column per brand. `components/button/background/brand` exists once and resolves to each brand's own primitive. The sidebar counts the three tiers: Primitives 213, Globals 61, Themes 379.",
              "Uma linha por token, uma coluna por marca. `components/button/background/brand` existe uma vez e resolve para o primitivo de cada marca. A barra lateral conta as três camadas: Primitives 213, Globals 61, Themes 379.",
            )}
          />
        ),
      },
      {
        anchor: tr(
          "That is the part documentation cannot do.",
          "Essa é a parte que a documentação não consegue fazer.",
        ),
        node: (
          <CaseFigure
            src={semanticVariablesImg}
            alt={tr(
              "The semantics group of the Themes collection, showing text colour tokens such as primary, primary-hover, secondary, disabled and error-primary resolving to neutral and brand primitives across the KitchenAid, Maytag, Whirlpool Default and Whirlpool B2B columns.",
              "O grupo de semânticos da coleção Themes, com tokens de cor de texto como primary, primary-hover, secondary, disabled e error-primary resolvendo para primitivos neutros e de marca nas colunas KitchenAid, Maytag, Whirlpool Default e Whirlpool B2B.",
            )}
            caption={tr(
              "The semantic layer, 337 of the 379. Tokens carry meanings like `primary-hover` and `disabled`, not values, and each brand answers them in its own palette. Whirlpool B2B is the only brand resolving these to a blue scale.",
              "A camada semântica, 337 dos 379. Os tokens carregam significados como `primary-hover` e `disabled`, e não valores, e cada marca responde a eles com a própria paleta. A Whirlpool B2B é a única marca que resolve esses tokens para uma escala azul.",
            )}
          />
        ),
      },
      {
        anchor: tr(
          "each of those is a component in its own right.",
          "cada um deles é um componente por si só.",
        ),
        node: (
          <CaseFigure
            src={productContainerImg}
            alt={tr(
              "The Product Container component documented for five brands, broken into its header, image gallery and product info parts, with the assembled component shown alongside.",
              "O componente Product Container documentado para cinco marcas, dividido em header, galeria de imagens e informações do produto, com o componente montado ao lado.",
            )}
            caption={tr(
              "Product Container, documented in parts and then assembled. The header, the gallery and the product info are each their own component. It was published to Figma and to Zeroheight.",
              "O Product Container, documentado em partes e depois montado. O header, a galeria e as informações do produto são cada um um componente. Ele foi publicado no Figma e no Zeroheight.",
            )}
          />
        ),
      },
      {
        anchor: tr(
          "as the app needed them, while keeping the eventual migration path to the global foundation in view.",
          "conforme o app precisava, sem perder de vista o caminho de migração para a base global.",
        ),
        node: <CaseGallery items={polarisComponents(tr)} />,
      },
      // Section 6, what was left defined but unbuilt.
      {
        anchor: tr(
          "with pages standing ready for the components that had not been built yet.",
          "com páginas prontas esperando os componentes que ainda não tinham sido construídos.",
        ),
        node: (
          <CaseFigure
            src={atomicDesignImg}
            alt={tr(
              "The web library's page structure in Figma: Base Components marked internal only, Simple components as Atoms listing Breadcrumbs through Toggle Icon, Compositions as Molecules listing Footer through Product Container, and Complex Components as Organisms.",
              "A estrutura de páginas da biblioteca web no Figma: Base Components marcados como só para uso interno, Simple components como Atoms, de Breadcrumbs a Toggle Icon, Compositions como Molecules, de Footer a Product Container, e Complex Components como Organisms.",
            )}
            caption={tr(
              "The library's structure, atoms through organisms. The Organisms section is the honest part: defined, named, and waiting for the components that came after I left.",
              "A estrutura da biblioteca, de átomos a organismos. A seção de Organisms é a parte honesta: definida, nomeada e esperando os componentes que vieram depois que saí.",
            )}
          />
        ),
      },
    ],
  }
}
