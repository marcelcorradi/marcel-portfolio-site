import { renderToString } from "react-dom/server"
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router"
import { routes } from "./routes"
import { getAllCases } from "./lib/cases"
import {
  MetaCollectorContext,
  SITE_URL,
  type ResolvedMeta,
} from "./lib/use-page-meta"
import { siteSchema } from "./lib/structured-data"
import { tools } from "./content/tools"
import { getServices, services } from "./content/services"
import { localeOfPath, type Locale } from "./i18n/locale"
import { hasPtVersion, localizePath } from "./i18n/paths"
import {
  WCAG_HUB_PATH,
  WCAG_UPDATED,
  criterionPaths,
  getCriteria,
  seoTitleOf,
} from "./content/wcag"
import { messages } from "./i18n/messages"

/**
 * Build-time server render. `vite build --ssr` bundles this file, and
 * scripts/prerender.mjs imports it to write one HTML file per route, with the
 * page's content and its own head. Never runs in the browser.
 */

export interface PrerenderRoute {
  /** The URL path, in its own language ("/pt/servicos/..."). */
  path: string
  /** Legal pages ship as HTML but stay out of the sitemap. */
  sitemap: boolean
  priority?: string
  lastmod?: string
}

/**
 * Every route that gets its own HTML file, and the only list of them: the
 * sitemap and llms.txt are built from it too. Cases register themselves from
 * src/content/cases. A new page is added here, once.
 */
/** When the services copy last changed. Bump it with any edit to services.ts. */
const SERVICES_UPDATED = "2026-12-05"

/**
 * Each English route, then its Portuguese twin (decided 2026-12-05). The twin
 * keeps the English route's sitemap flag, priority and lastmod, and gets the
 * Portuguese path from src/i18n/paths.ts. A route with no twin (the privacy
 * policy) stays English only.
 */
export function listRoutes(): PrerenderRoute[] {
  const en = listEnglishRoutes()
  const pt = en
    .filter((route) => hasPtVersion(route.path))
    .map((route) => ({ ...route, path: localizePath(route.path, "pt") }))
  return [...en, ...pt]
}

function listEnglishRoutes(): PrerenderRoute[] {
  const cases = getAllCases() // newest first
  const newest = cases[0]?.date
  return [
    { path: "/", sitemap: true, priority: "1.0", lastmod: newest },
    { path: "/tools", sitemap: true, priority: "0.9", lastmod: newest },
    // WCAG 2.2 reference: the hub, and a page per criterion once its copy
    // exists in both languages (src/content/wcag).
    { path: WCAG_HUB_PATH, sitemap: true, priority: "0.8", lastmod: WCAG_UPDATED },
    ...criterionPaths().map((path) => ({
      path,
      sitemap: true,
      priority: "0.6",
      lastmod: WCAG_UPDATED,
    })),
    // Services: the hub and one page per service, from src/content/services.ts.
    { path: "/services", sitemap: true, priority: "0.9", lastmod: SERVICES_UPDATED },
    ...services.map((s) => ({
      path: `/services/${s.slug}`,
      sitemap: true,
      priority: "0.9",
      lastmod: SERVICES_UPDATED,
    })),
    ...cases.map((c) => ({
      path: `/cases/${c.slug}`,
      sitemap: true,
      priority: "0.8",
      lastmod: c.date,
    })),
    // Linked from the Chrome Web Store listing; store review must reach it.
    { path: "/design-audit/privacy", sitemap: false },
  ]
}

export interface RenderedPage {
  html: string
  meta: ResolvedMeta
  /** The page's own nodes plus the site-wide Person and WebSite. */
  schema: object
}

const { query, dataRoutes } = createStaticHandler(routes)

export async function render(path: string): Promise<RenderedPage> {
  const locale: Locale = localeOfPath(path)
  const context = await query(new Request(SITE_URL + path))
  if (context instanceof Response) {
    throw new Error(`prerender: ${path} answered a redirect`)
  }

  const router = createStaticRouter(dataRoutes, context)
  const collector: { meta?: ResolvedMeta } = {}
  const html = renderToString(
    <MetaCollectorContext value={collector}>
      {/* hydrate={false}: the browser builds its own router, so no router
          state is embedded in the page. */}
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </MetaCollectorContext>,
  )

  if (!collector.meta) {
    throw new Error(`prerender: ${path} never called usePageMeta`)
  }

  return {
    html,
    meta: collector.meta,
    schema: {
      "@context": "https://schema.org",
      "@graph": [...siteSchema(locale), ...collector.meta.schema],
    },
  }
}

/**
 * llms.txt (llmstxt.org): a plain map of the site for AI assistants. Google
 * doesn't use it; ChatGPT, Claude and Perplexity can.
 */
export function llmsTxt(): string {
  const cases = getAllCases()
  const line = (title: string, path: string, note: string) =>
    `- [${title}](${SITE_URL}${path}): ${note}`

  const byType = (type: string) =>
    cases
      .filter((c) => c.type === type)
      .map((c) =>
        line(c.seoTitle ?? c.title, `/cases/${c.slug}`, c.outcome ?? c.summary),
      )

  return [
    "# Marcel Corradi",
    "",
    "> Product Designer specializing in Design Systems, with a Computer Science degree. He owns design systems end to end, from design tokens and component architecture to governance, and builds the tools that ship them, with code and AI.",
    "",
    "## Design system case studies",
    "",
    ...byType("design-system"),
    "",
    "## Products he designed and built",
    "",
    ...byType("product-ai"),
    "",
    "## Services",
    "",
    "He takes projects as an advisor or hands-on, alongside full-time roles.",
    "",
    line("Services", "/services", "how he works with teams, and the four services"),
    ...services.map((s) => line(s.seoTitle, `/services/${s.slug}`, s.summary)),
    "",
    "## Free tools",
    "",
    ...tools.map((t) => `- [${t.name}](${t.action.href}): ${t.kind}. ${t.description}`),
    "",
    "## WCAG 2.2 reference",
    "",
    "Every WCAG 2.2 success criterion in plain words, written by Marcel from W3C's text: who it helps, how to meet it by role, how to test it, common failures and code examples.",
    "",
    line(messages.en.wcag.seoTitle, WCAG_HUB_PATH, messages.en.wcag.toolDescription),
    ...getCriteria("en")
      .filter((c) => c.path && c.copy)
      .map((c) => line(seoTitleOf(c.id, c.copy!, "en"), c.path!, c.copy!.summary)),
    "",
    "## Contact",
    "",
    `- [Home and contact](${SITE_URL}/#contact)`,
    "- [LinkedIn](https://www.linkedin.com/in/marcel-c-84b26931/)",
    "- [GitHub](https://github.com/marcelcorradi)",
    "",
    "## Em português",
    "",
    "The whole site also exists in Brazilian Portuguese, under /pt.",
    "",
    line("Início", localizePath("/", "pt"), "a versão em português do portfólio"),
    line("Serviços", localizePath("/services", "pt"), "como ele trabalha com times"),
    ...getServices("pt").map((s) =>
      line(s.seoTitle, localizePath(`/services/${s.slug}`, "pt"), s.summary),
    ),
    line("Ferramentas", localizePath("/tools", "pt"), "as ferramentas gratuitas"),
    line(
      messages.pt.wcag.seoTitle,
      localizePath(WCAG_HUB_PATH, "pt"),
      "todos os critérios da WCAG 2.2 em português, com como testar e exemplos de código",
    ),
    "",
  ].join("\n")
}
