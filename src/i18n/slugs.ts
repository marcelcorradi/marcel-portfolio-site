/**
 * Every Portuguese URL segment, in one table. The English slug is the key.
 *
 * These are URLs: frozen once live, like the English ones. Renaming one loses
 * what it has earned in search. Proposed 2026-12-05 by portfolio-seo, reasons in
 * content-drafts/pt-slugs.md.
 *
 * A case or service missing here keeps its English slug under /pt, which is a
 * valid state (most case slugs are brand and product names, and "design system"
 * is how Brazilian teams search too).
 */

/** Top-level pages. */
export const PAGE_PT: Record<string, string> = {
  // A trailing slash on purpose: the file is pt/index.html, next to the pt/
  // folder, which GitHub Pages serves at /pt/ (and redirects /pt to).
  "/": "/pt/",
  "/tools": "/pt/ferramentas",
  "/tools/wcag": "/pt/ferramentas/wcag",
  "/services": "/pt/servicos",
  "/cases": "/pt/cases",
}

/** /services/<en> → /pt/servicos/<pt> */
export const SERVICE_SLUG_PT: Record<string, string> = {
  "ai-ready-design-systems": "design-system-para-ia",
  "design-tokens-component-libraries": "design-tokens-e-bibliotecas-de-componentes",
  "design-system-consulting": "consultoria-de-design-system",
  "product-design-ai-prototyping": "product-design-e-prototipos-com-ia",
}

/** /cases/<en> → /pt/cases/<pt>. Same slug when it is a name. */
export const CASE_SLUG_PT: Record<string, string> = {}

/**
 * /tools/wcag/<en> → /pt/ferramentas/wcag/<pt>. Number first, then the criterion's name
 * in W3C's authorized pt-BR translation (approved 2026-12-17, content-drafts/wcag-seo.md).
 */
export const WCAG_SLUG_PT: Record<string, string> = {
  "1-1-1-non-text-content": "1-1-1-conteudo-nao-textual",
  "1-2-1-audio-only-and-video-only-prerecorded": "1-2-1-apenas-audio-e-apenas-video-pre-gravado",
  "1-2-2-captions-prerecorded": "1-2-2-legendas-pre-gravadas",
  "1-2-3-audio-description-or-media-alternative-prerecorded": "1-2-3-audiodescricao-ou-midia-alternativa-pre-gravada",
  "1-2-4-captions-live": "1-2-4-legendas-ao-vivo",
  "1-2-5-audio-description-prerecorded": "1-2-5-audiodescricao-pre-gravada",
  "1-2-6-sign-language-prerecorded": "1-2-6-lingua-de-sinais-pre-gravada",
  "1-2-7-extended-audio-description-prerecorded": "1-2-7-audiodescricao-estendida-pre-gravada",
  "1-2-8-media-alternative-prerecorded": "1-2-8-midia-alternativa-pre-gravada",
  "1-2-9-audio-only-live": "1-2-9-apenas-audio-ao-vivo",
  "1-3-1-info-and-relationships": "1-3-1-informacoes-e-relacoes",
  "1-3-2-meaningful-sequence": "1-3-2-sequencia-com-significado",
  "1-3-3-sensory-characteristics": "1-3-3-caracteristicas-sensoriais",
  "1-3-4-orientation": "1-3-4-orientacao",
  "1-3-5-identify-input-purpose": "1-3-5-identificar-o-proposito-de-entrada",
  "1-3-6-identify-purpose": "1-3-6-identificar-o-proposito",
  "1-4-1-use-of-color": "1-4-1-uso-de-cores",
  "1-4-2-audio-control": "1-4-2-controle-de-audio",
  "1-4-3-contrast-minimum": "1-4-3-contraste-minimo",
  "1-4-4-resize-text": "1-4-4-redimensionar-texto",
  "1-4-5-images-of-text": "1-4-5-imagens-de-texto",
  "1-4-6-contrast-enhanced": "1-4-6-contraste-melhorado",
  "1-4-7-low-or-no-background-audio": "1-4-7-audio-de-fundo-baixo-ou-sem-audio-de-fundo",
  "1-4-8-visual-presentation": "1-4-8-apresentacao-visual",
  "1-4-9-images-of-text-no-exception": "1-4-9-imagens-de-texto-sem-excecao",
  "1-4-10-reflow": "1-4-10-realinhar",
  "1-4-11-non-text-contrast": "1-4-11-contraste-nao-textual",
  "1-4-12-text-spacing": "1-4-12-espacamento-de-texto",
  "1-4-13-content-on-hover-or-focus": "1-4-13-conteudo-em-foco-por-mouse-ou-teclado",
  "2-1-1-keyboard": "2-1-1-teclado",
  "2-1-2-no-keyboard-trap": "2-1-2-sem-bloqueio-do-teclado",
  "2-1-3-keyboard-no-exception": "2-1-3-teclado-sem-excecao",
  "2-1-4-character-key-shortcuts": "2-1-4-atalhos-de-teclado-por-caractere",
  "2-2-1-timing-adjustable": "2-2-1-tempo-ajustavel",
  "2-2-2-pause-stop-hide": "2-2-2-colocar-em-pausa-parar-ocultar",
  "2-2-3-no-timing": "2-2-3-sem-limite-de-tempo",
  "2-2-4-interruptions": "2-2-4-interrupcoes",
  "2-2-5-re-authenticating": "2-2-5-reautenticacao",
  "2-2-6-timeouts": "2-2-6-limites-de-tempo",
  "2-3-1-three-flashes-or-below-threshold": "2-3-1-tres-flashes-ou-abaixo-do-limite",
  "2-3-2-three-flashes": "2-3-2-tres-flashes",
  "2-3-3-animation-from-interactions": "2-3-3-animacao-de-interacoes",
  "2-4-1-bypass-blocks": "2-4-1-contornar-blocos",
  "2-4-2-page-titled": "2-4-2-pagina-com-titulo",
  "2-4-3-focus-order": "2-4-3-ordem-do-foco",
  "2-4-4-link-purpose-in-context": "2-4-4-finalidade-do-link-em-contexto",
  "2-4-5-multiple-ways": "2-4-5-varias-formas",
  "2-4-6-headings-and-labels": "2-4-6-cabecalhos-e-rotulos",
  "2-4-7-focus-visible": "2-4-7-foco-visivel",
  "2-4-8-location": "2-4-8-localizacao",
  "2-4-9-link-purpose-link-only": "2-4-9-finalidade-do-link-apenas-o-link",
  "2-4-10-section-headings": "2-4-10-cabecalhos-da-secao",
  "2-4-11-focus-not-obscured-minimum": "2-4-11-foco-nao-obscurecido-minimo",
  "2-4-12-focus-not-obscured-enhanced": "2-4-12-foco-nao-obscurecido-melhorado",
  "2-4-13-focus-appearance": "2-4-13-aparencia-do-foco",
  "2-5-1-pointer-gestures": "2-5-1-gestos-de-acionamento",
  "2-5-2-pointer-cancellation": "2-5-2-cancelamento-de-acionamento",
  "2-5-3-label-in-name": "2-5-3-rotulo-em-nome",
  "2-5-4-motion-actuation": "2-5-4-atuacao-por-movimento",
  "2-5-5-target-size-enhanced": "2-5-5-tamanho-do-alvo-melhorado",
  "2-5-6-concurrent-input-mechanisms": "2-5-6-mecanismos-de-entrada-simultaneos",
  "2-5-7-dragging-movements": "2-5-7-movimentos-de-arrastar",
  "2-5-8-target-size-minimum": "2-5-8-tamanho-do-alvo-minimo",
  "3-1-1-language-of-page": "3-1-1-idioma-da-pagina",
  "3-1-2-language-of-parts": "3-1-2-idioma-das-partes",
  "3-1-3-unusual-words": "3-1-3-palavras-incomuns",
  "3-1-4-abbreviations": "3-1-4-abreviaturas",
  "3-1-5-reading-level": "3-1-5-nivel-de-leitura",
  "3-1-6-pronunciation": "3-1-6-pronuncia",
  "3-2-1-on-focus": "3-2-1-em-foco",
  "3-2-2-on-input": "3-2-2-em-entrada",
  "3-2-3-consistent-navigation": "3-2-3-navegacao-consistente",
  "3-2-4-consistent-identification": "3-2-4-identificacao-consistente",
  "3-2-5-change-on-request": "3-2-5-mudanca-mediante-solicitacao",
  "3-2-6-consistent-help": "3-2-6-ajuda-consistente",
  "3-3-1-error-identification": "3-3-1-identificacao-do-erro",
  "3-3-2-labels-or-instructions": "3-3-2-rotulos-ou-instrucoes",
  "3-3-3-error-suggestion": "3-3-3-sugestao-de-erro",
  "3-3-4-error-prevention-legal-financial-data": "3-3-4-prevencao-de-erros-legais-financeiros-de-dados",
  "3-3-5-help": "3-3-5-ajuda",
  "3-3-6-error-prevention-all": "3-3-6-prevencao-de-erros-todos",
  "3-3-7-redundant-entry": "3-3-7-entrada-redundante",
  "3-3-8-accessible-authentication-minimum": "3-3-8-autenticacao-acessivel-minimo",
  "3-3-9-accessible-authentication-enhanced": "3-3-9-autenticacao-acessivel-melhorado",
  "4-1-1-parsing": "4-1-1-analise",
  "4-1-2-name-role-value": "4-1-2-nome-funcao-valor",
  "4-1-3-status-messages": "4-1-3-mensagens-de-status",
}
