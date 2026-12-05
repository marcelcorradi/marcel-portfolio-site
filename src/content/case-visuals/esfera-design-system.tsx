import { CaseFigure } from "@/components/case-figure"
import { CaseGallery, type GalleryItem } from "@/components/case-gallery"
import { CaseImageSwitch } from "@/components/case-image-switch"
import { EsferaLogo } from "@/components/brand-logos"
import type { Locale } from "@/i18n/locale"
import { translator, type CaseVisuals } from "./types"
import colorsLightImg from "@/assets/cases/esfera-design-system/tokens-semantic-colors-light.webp"
import colorsDarkImg from "@/assets/cases/esfera-design-system/tokens-semantic-colors-dark.webp"
import typographyImg from "@/assets/cases/esfera-design-system/tokens-typography-guidelines.webp"
import buttonImg from "@/assets/cases/esfera-design-system/component-button-variants.webp"
import textFieldImg from "@/assets/cases/esfera-design-system/component-text-field.webp"
import checkboxImg from "@/assets/cases/esfera-design-system/component-checkbox.webp"
import switchImg from "@/assets/cases/esfera-design-system/component-switch.webp"
import orderSummaryImg from "@/assets/cases/esfera-design-system/component-order-summary.webp"
import progressStepsImg from "@/assets/cases/esfera-design-system/component-progress-steps.webp"
// Imported rather than referenced by path, so Vite fingerprints them and the
// build fails loudly on a typo instead of shipping a broken <img>.
import d01 from "@/assets/cases/esfera-design-system/onboarding-desktop-01-sign-in.webp"
import d02 from "@/assets/cases/esfera-design-system/onboarding-desktop-02-sign-up.webp"
import d03 from "@/assets/cases/esfera-design-system/onboarding-desktop-03-email.webp"
import d04 from "@/assets/cases/esfera-design-system/onboarding-desktop-04-cpf.webp"
import d05 from "@/assets/cases/esfera-design-system/onboarding-desktop-05-phone.webp"
import d06 from "@/assets/cases/esfera-design-system/onboarding-desktop-06-get-code.webp"
import d07 from "@/assets/cases/esfera-design-system/onboarding-desktop-07-code.webp"
import d08 from "@/assets/cases/esfera-design-system/onboarding-desktop-08-password.webp"
import d09 from "@/assets/cases/esfera-design-system/onboarding-desktop-09-terms.webp"
import d10 from "@/assets/cases/esfera-design-system/onboarding-desktop-10-done.webp"
import m01 from "@/assets/cases/esfera-design-system/onboarding-mobile-01-sign-in.webp"
import m02 from "@/assets/cases/esfera-design-system/onboarding-mobile-02-sign-up.webp"
import m03 from "@/assets/cases/esfera-design-system/onboarding-mobile-03-email.webp"
import m04 from "@/assets/cases/esfera-design-system/onboarding-mobile-04-cpf.webp"
import m05 from "@/assets/cases/esfera-design-system/onboarding-mobile-05-phone.webp"
import m06 from "@/assets/cases/esfera-design-system/onboarding-mobile-06-get-code.webp"
import m07 from "@/assets/cases/esfera-design-system/onboarding-mobile-07-code.webp"
import m08 from "@/assets/cases/esfera-design-system/onboarding-mobile-08-password.webp"
import m09 from "@/assets/cases/esfera-design-system/onboarding-mobile-09-terms.webp"
import m10 from "@/assets/cases/esfera-design-system/onboarding-mobile-10-done.webp"


/**
 * The onboarding pilot, at both breakpoints.
 *
 * Desktop and mobile carry the same ten steps in the same order, so the two
 * lists are built from one description of the flow. Switching viewport keeps
 * the reader on the step they were looking at, which is the whole point: the
 * comparison is per step, not per gallery.
 */
type Words = { en: string; pt: string }

const steps: {
  desktop: string
  mobile: string
  title: Words
  caption: Words
}[] = [
  {
    desktop: d01,
    mobile: m01,
    title: { en: "Sign in.", pt: "Login." },
    caption: {
      en: "Santander SSO sits above the credential fields, so an existing bank customer never types an ID at all.",
      pt: "O SSO do Santander fica acima dos campos de credencial, então quem já é cliente do banco nem chega a digitar um documento.",
    },
  },
  {
    desktop: d02,
    mobile: m02,
    title: { en: "Sign up.", pt: "Cadastro." },
    caption: {
      en: "The entry point to the flow, offered to anyone without an Esfera account.",
      pt: "A porta de entrada do fluxo, oferecida a quem ainda não tem conta na Esfera.",
    },
  },
  {
    desktop: d03,
    mobile: m03,
    title: { en: "Email.", pt: "Email." },
    caption: {
      en: "One decision per screen. The progress bar tracks how much of the flow is left.",
      pt: "Uma decisão por tela. A barra de progresso mostra quanto do fluxo ainda falta.",
    },
  },
  {
    desktop: d04,
    mobile: m04,
    title: { en: "CPF or CNPJ.", pt: "CPF ou CNPJ." },
    caption: {
      en: "One field serving both an individual and a company tax ID, which the marketplace needs to tell the two account types apart.",
      pt: "Um único campo para CPF e CNPJ, que o marketplace precisa para diferenciar os dois tipos de conta.",
    },
  },
  {
    desktop: d05,
    mobile: m05,
    title: { en: "Phone.", pt: "Telefone." },
    caption: {
      en: "Collected before the verification step that depends on it.",
      pt: "Coletado antes da etapa de verificação que depende dele.",
    },
  },
  {
    desktop: d06,
    mobile: m06,
    title: { en: "Get code.", pt: "Receber código." },
    caption: {
      en: "The choice of where to receive the code, kept separate from entering it.",
      pt: "A escolha de onde receber o código, separada do momento de digitá-lo.",
    },
  },
  {
    desktop: d07,
    mobile: m07,
    title: { en: "Code.", pt: "Código." },
    caption: {
      en: "Verification, with the timer and resend state the OTP Timer component was built for.",
      pt: "A verificação, com o timer e o estado de reenvio para os quais o componente OTP Timer foi criado.",
    },
  },
  {
    desktop: d08,
    mobile: m08,
    title: { en: "Password.", pt: "Senha." },
    caption: {
      en: "Requirements are listed as they are met rather than reported as an error afterwards.",
      pt: "Os requisitos são marcados conforme são atendidos, em vez de aparecerem como erro depois.",
    },
  },
  {
    desktop: d09,
    mobile: m09,
    title: { en: "Terms.", pt: "Termos." },
    caption: {
      en: "Acceptance and the marketing opt-in are separate checkboxes, so consent to one is not consent to the other.",
      pt: "O aceite e o opt-in de marketing são caixas de seleção separadas, então consentir com um não é consentir com o outro.",
    },
  },
  {
    desktop: d10,
    mobile: m10,
    title: { en: "Done.", pt: "Pronto." },
    caption: {
      en: "The account exists, and the flow says so before handing the reader to the product.",
      pt: "A conta existe, e o fluxo avisa isso antes de entregar a pessoa ao produto.",
    },
  },
]

function build(viewport: "desktop" | "mobile", locale: Locale): GalleryItem[] {
  return steps.map((step) => {
    const title = step.title[locale]
    return {
      src: step[viewport],
      title,
      caption: step.caption[locale],
      alt:
        locale === "pt"
          ? `Onboarding da Esfera, ${title.replace(/\.$/, "")}, em ${viewport}`
          : `Esfera onboarding, ${title.replace(/\.$/, "")}, at ${viewport} width`,
    }
  })
}

export function esferaVisuals(locale: Locale): CaseVisuals {
  const tr = translator(locale)
  return {
    logo: EsferaLogo,
    logoClassName: "h-6",
    metrics: [
      { value: "224", label: tr("design tokens", "design tokens") },
      { value: "59", label: tr("components", "componentes") },
      { value: "443", label: tr("variants", "variantes") },
      { value: "12", label: tr("months", "meses") },
    ],
    inserts: [
      {
        // Lands right before the paragraph that reads the flow step by step, so
        // the reader sees the screens before the prose names what is in them.
        anchor: tr(
          "There is no argument about what to build first, because the flow answers it.",
          "Não há discussão sobre o que construir primeiro, porque o fluxo responde.",
        ),
        node: (
          <CaseGallery
            variants={[
              { label: "Desktop", items: build("desktop", locale) },
              {
                label: "Mobile",
                // A 375px frame stretched to the full column reads as broken.
                items: build("mobile", locale),
                className: "mx-auto max-w-[360px]",
              },
            ]}
          />
        ),
      },
      {
        // The claim is that both themes carry the same names. A toggle proves it
        // in place, where two stacked figures would make the reader hold one in
        // memory while scrolling to the other.
        anchor: tr(
          "A theme is a set of values, not a second system, and the same is true of a viewport.",
          "Um tema é um conjunto de valores, não um segundo sistema, e o mesmo vale para um viewport.",
        ),
        node: (
          <CaseImageSwitch
            scroll="y"
            options={[
              {
                label: tr("Light", "Claro"),
                src: colorsLightImg,
                alt: tr(
                  "Esfera semantic colour tokens in light mode, each card showing the semantic name, the token and the primitive it resolves to",
                  "Tokens semânticos de cor da Esfera no modo claro, cada card mostrando o nome semântico, o token e o primitivo para o qual ele resolve",
                ),
                caption: tr(
                  "Every card carries the semantic name, the token, and the primitive it resolves to. Switch the theme and the names hold still: Content Primary is gray 900 here and neutral white in dark, one token with two values.",
                  "Cada card traz o nome semântico, o token e o primitivo para o qual ele resolve. Troque o tema e os nomes não se mexem: Content Primary é gray 900 aqui e neutral white no escuro, um token com dois valores.",
                ),
              },
              {
                label: tr("Dark", "Escuro"),
                src: colorsDarkImg,
                alt: tr(
                  "Esfera semantic colour tokens in dark mode, carrying the same names in the same order as the light mode set",
                  "Tokens semânticos de cor da Esfera no modo escuro, com os mesmos nomes e na mesma ordem do conjunto do modo claro",
                ),
                caption: tr(
                  "The same names, the same groups, the same order. Only the values behind them change.",
                  "Os mesmos nomes, os mesmos grupos, a mesma ordem. Só os valores por trás deles mudam.",
                ),
              },
            ]}
          />
        ),
      },
      {
        anchor: tr(
          "It is the same ten screens reading the same tokens at a different scale.",
          "São as mesmas dez telas lendo os mesmos tokens numa escala diferente.",
        ),
        node: (
          <CaseFigure
            src={typographyImg}
            alt={tr(
              "Esfera typography documentation showing correct and incorrect usage examples",
              "Documentação de tipografia da Esfera com exemplos de uso correto e incorreto",
            )}
            caption={tr(
              "Typography did not ship as a scale alone. The foundations file documents how it should be used, and what not to do with it. Scroll the figure, or click to open it full size.",
              "A tipografia não foi entregue só como uma escala. O arquivo de fundamentos documenta como ela deve ser usada, e o que não fazer com ela. Role a figura, ou clique para abrir em tamanho real.",
            )}
            scroll="y"
          />
        ),
      },
      {
        anchor: tr(
          "Progress Steps is one public set over a private desktop step and a private mobile step.",
          "Progress Steps é um conjunto público sobre uma etapa privada de desktop e uma etapa privada de mobile.",
        ),
        node: (
          <CaseFigure
            src={progressStepsImg}
            alt={tr(
              "The Esfera Progress Steps anatomy: step states pending, current and completed on the left, and the assembled component at three, four and five steps for desktop and mobile on the right",
              "A anatomia do Progress Steps da Esfera: os estados da etapa, pendente, atual e concluída, à esquerda, e o componente montado com três, quatro e cinco etapas para desktop e mobile à direita",
            )}
            caption={tr(
              "The step itself first, in its pending, current and completed states, with and without a label. Then the assembled component at three, four and five steps, desktop and mobile, each reading from its own private step.",
              "Primeiro a etapa em si, nos estados pendente, atual e concluída, com e sem label. Depois o componente montado com três, quatro e cinco etapas, em desktop e mobile, cada um lendo da sua própria etapa privada.",
            )}
            scroll="x"
            scale={2.5}
          />
        ),
      },
      {
        anchor: tr(
          "The consumer picks Order Summary; the pieces it is made of stay out of the way.",
          "Quem consome escolhe o Order Summary; as peças de que ele é feito ficam fora do caminho.",
        ),
        node: (
          <CaseFigure
            src={orderSummaryImg}
            alt={tr(
              "The Esfera Order Summary anatomy: a private discount accordion, a base accordion in default, hover and focus, a product accordion at desktop and mobile, and the assembled Order Summary on the right",
              "A anatomia do Order Summary da Esfera: um acordeão privado de desconto, um acordeão base em default, hover e foco, um acordeão de produto em desktop e mobile, e o Order Summary montado à direita",
            )}
            caption={tr(
              "The whole composition, left to right: the private discount accordion, the base accordion in its three states, the product accordion at both breakpoints, and on the right the Order Summary the consumer actually picks. Scroll to follow it across.",
              "A composição inteira, da esquerda para a direita: o acordeão privado de desconto, o acordeão base nos três estados, o acordeão de produto nos dois breakpoints e, à direita, o Order Summary que quem consome de fato escolhe. Role para acompanhar.",
            )}
            scroll="both"
            scale={2.5}
          />
        ),
      },
      {
        anchor: tr(
          "Button carries 72 variants, Icon Button 60, Checkbox 32, Switch 30.",
          "O Button tem 72 variantes, o Icon Button 60, o Checkbox 32, o Switch 30.",
        ),
        node: (
          <CaseGallery
            items={[
              {
                src: buttonImg,
                title: tr("Button, 72 variants.", "Button, 72 variantes."),
                caption: tr(
                  "Four hierarchies across the top, each split into default, hover, focus, pressed, loading and disabled, against three sizes down the side. Focus is a column of its own in every hierarchy, not an afterthought. Click to read the labels.",
                  "Quatro hierarquias no topo, cada uma dividida em default, hover, foco, pressionado, carregando e desabilitado, contra três tamanhos na lateral. O foco é uma coluna própria em toda hierarquia, e não algo lembrado depois. Clique para ler os labels.",
                ),
                alt: tr(
                  "The Esfera Button component set laid out as a matrix: primary, secondary, tertiary and danger hierarchies, each in six states, across small, medium and large sizes",
                  "O conjunto de componentes Button da Esfera organizado como uma matriz: hierarquias primária, secundária, terciária e de perigo, cada uma em seis estados, nos tamanhos pequeno, médio e grande",
                ),
                // 2800x357: a long, short matrix. At a smaller scale the rows are
                // only ~130px tall and the buttons are unreadable, so it runs at
                // roughly its own pixel size and scrolls sideways.
                scroll: "x",
                scale: 4,
                // Fitted to a phone this matrix is a 44px strip. Cropped at 3x it
                // reads as a matrix again, and the tap shows the rest.
                mobileScale: 3,
              },
              {
                src: textFieldImg,
                title: "Text Field.",
                caption: tr(
                  "Error off against error on, across default, hover, filled, focus, read only and disabled. The label, the supporting text and the error message are part of the component, so a form never has to assemble them by hand.",
                  "Sem erro contra com erro, em default, hover, preenchido, foco, somente leitura e desabilitado. O label, o texto de apoio e a mensagem de erro fazem parte do componente, então um formulário nunca precisa montá-los à mão.",
                ),
                alt: tr(
                  "The Esfera Text Field component set: error off and error on, across default, hover, filled, focus, read only and disabled states",
                  "O conjunto de componentes Text Field da Esfera: sem erro e com erro, nos estados default, hover, preenchido, foco, somente leitura e desabilitado",
                ),
                className: "mx-auto max-w-lg",
              },
              {
                src: checkboxImg,
                title: tr("Checkbox, 32 variants.", "Checkbox, 32 variantes."),
                caption: tr(
                  "Three dimensions at once: checked, indeterminate, and error, against five states. Each combination is drawn rather than left for a developer to infer.",
                  "Três dimensões ao mesmo tempo: marcado, indeterminado e erro, contra cinco estados. Cada combinação está desenhada, em vez de ficar para um desenvolvedor deduzir.",
                ),
                alt: tr(
                  "The Esfera Checkbox component set: checked and indeterminate against error off and on, across default, hover, focus, pressed and disabled",
                  "O conjunto de componentes Checkbox da Esfera: marcado e indeterminado contra sem erro e com erro, em default, hover, foco, pressionado e desabilitado",
                ),
                className: "mx-auto max-w-lg",
              },
              {
                src: switchImg,
                title: tr("Switch, 30 variants.", "Switch, 30 variantes."),
                caption: tr(
                  "Checked against full width, across the same five states, with the focus ring present in both layouts.",
                  "Marcado contra largura total, nos mesmos cinco estados, com o anel de foco presente nos dois layouts.",
                ),
                alt: tr(
                  "The Esfera Switch component set: checked false and true against full width false and true, across five states",
                  "O conjunto de componentes Switch da Esfera: marcado falso e verdadeiro contra largura total falsa e verdadeira, em cinco estados",
                ),
                className: "mx-auto max-w-md",
              },
            ]}
          />
        ),
      },
    ],
  }
}
