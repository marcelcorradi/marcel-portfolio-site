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
