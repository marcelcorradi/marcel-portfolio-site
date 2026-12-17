import { CASE_SLUG_PT, PAGE_PT, SERVICE_SLUG_PT, WCAG_SLUG_PT } from "./slugs"
import { localeOfPath, PT_PREFIX, useLocale, type Locale } from "./locale"

/**
 * The one map between English and Portuguese URLs.
 *
 * The code always writes English paths ("/services/ai-ready-design-systems",
 * "/#work"), and links pass them through localizePath on the way out. So data
 * stays keyed by the English slug, and a new link needs no second copy.
 */

function invert(table: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(table).map(([en, pt]) => [pt, en]))
}

const PAGE_EN = invert(PAGE_PT)
const SERVICE_SLUG_EN = invert(SERVICE_SLUG_PT)
const CASE_SLUG_EN = invert(CASE_SLUG_PT)
const WCAG_SLUG_EN = invert(WCAG_SLUG_PT)

/** "/#work" → ["/", "#work"]; "/tools?x=1" → ["/tools", "?x=1"]. */
function splitSuffix(path: string): [string, string] {
  const index = path.search(/[?#]/)
  return index === -1 ? [path, ""] : [path.slice(0, index), path.slice(index)]
}

/** The Portuguese pathname for an English one, or null when there is none. */
function ptPathname(pathname: string): string | null {
  if (PAGE_PT[pathname]) return PAGE_PT[pathname]

  const service = /^\/services\/([^/]+)$/.exec(pathname)
  if (service) return `${PT_PREFIX}/servicos/${SERVICE_SLUG_PT[service[1]] ?? service[1]}`

  const study = /^\/cases\/([^/]+)$/.exec(pathname)
  if (study) return `${PT_PREFIX}/cases/${CASE_SLUG_PT[study[1]] ?? study[1]}`

  const criterion = /^\/tools\/wcag\/([^/]+)$/.exec(pathname)
  if (criterion) return `${PT_PREFIX}/ferramentas/wcag/${WCAG_SLUG_PT[criterion[1]] ?? criterion[1]}`

  return null
}

/**
 * An English path in the given language. A page with no Portuguese version
 * (the Design Audit privacy policy) keeps its English path.
 */
export function localizePath(enPath: string, locale: Locale): string {
  if (locale === "en") return enPath
  const [pathname, suffix] = splitSuffix(enPath)
  return (ptPathname(pathname) ?? pathname) + suffix
}

/** Whether an English pathname has a Portuguese twin. */
export function hasPtVersion(enPathname: string): boolean {
  return ptPathname(enPathname) !== null
}

/** The English pathname behind any pathname of the site. */
export function toEnPath(pathname: string): string {
  if (localeOfPath(pathname) === "en") return pathname
  if (PAGE_EN[pathname]) return PAGE_EN[pathname]

  const service = /^\/pt\/servicos\/([^/]+)$/.exec(pathname)
  if (service) return `/services/${SERVICE_SLUG_EN[service[1]] ?? service[1]}`

  const study = /^\/pt\/cases\/([^/]+)$/.exec(pathname)
  if (study) return `/cases/${CASE_SLUG_EN[study[1]] ?? study[1]}`

  const criterion = /^\/pt\/ferramentas\/wcag\/([^/]+)$/.exec(pathname)
  if (criterion) return `/tools/wcag/${WCAG_SLUG_EN[criterion[1]] ?? criterion[1]}`

  return pathname.slice(PT_PREFIX.length) || "/"
}

/**
 * The English key for a slug read from the URL. In Portuguese, the English slug
 * of a renamed page is not accepted, so a page never answers at two URLs.
 */
function keyFromParam(
  param: string,
  locale: Locale,
  toPt: Record<string, string>,
  toEn: Record<string, string>,
): string | undefined {
  if (locale === "en") return param
  if (toEn[param]) return toEn[param]
  if (toPt[param] && toPt[param] !== param) return undefined
  return param
}

export function serviceKeyFromParam(param: string, locale: Locale) {
  return keyFromParam(param, locale, SERVICE_SLUG_PT, SERVICE_SLUG_EN)
}

export function caseKeyFromParam(param: string, locale: Locale) {
  return keyFromParam(param, locale, CASE_SLUG_PT, CASE_SLUG_EN)
}

/** "1-4-3-contraste-minimo" on a Portuguese page → "1-4-3-contrast-minimum". */
export function wcagKeyFromParam(param: string, locale: Locale) {
  return keyFromParam(param, locale, WCAG_SLUG_PT, WCAG_SLUG_EN)
}

/** The Home's path in the current language: "/" or "/pt". */
export function homePath(locale: Locale): string {
  return localizePath("/", locale)
}

/** Localize English paths for the language of the page being rendered. */
export function useLocalePath(): (enPath: string) => string {
  const locale = useLocale()
  return (enPath) => localizePath(enPath, locale)
}
