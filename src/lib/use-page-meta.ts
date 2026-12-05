import { createContext, useContext, useEffect } from "react"
import { HTML_LANG, OG_LOCALE, useLocale, type Locale } from "@/i18n/locale"
import { hasPtVersion, localizePath } from "@/i18n/paths"
import { messages } from "@/i18n/messages"

/** Canonical origin. Absolute URLs are required by Open Graph. */
export const SITE_URL = "https://marcelcorradi.com"
export const SITE_NAME = "Marcel Corradi"

/*
 * Titles end in "· Marcel Corradi". A middle dot, never a dash: dashes joining
 * text are banned in anything the site ships, and the prerender fails the build
 * if one appears in a title. The default title and description, in both
 * languages, are in src/i18n/messages.
 */
/** 1200×630 raster card. Unfurlers ignore SVG, so this is never the favicon. */
export const DEFAULT_IMAGE = `${SITE_URL}/og-default.png`

/**
 * Case cover images, resolved through the same glob Vite fingerprints, so a
 * frontmatter `cover:` maps to the hashed filename that actually ships. A path
 * that does not match returns undefined and the page falls back to the site
 * default, rather than emitting an og:image that 404s.
 */
const coverUrls = import.meta.glob("../assets/cases/**/*.{webp,png,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>

export function resolveCoverUrl(cover: string | undefined): string | undefined {
  if (!cover) return undefined
  const key = `../assets/cases/${cover}`
  const url = coverUrls[key]
  if (!url) return undefined
  return url.startsWith("http") ? url : SITE_URL + url
}

export interface PageMeta {
  /** The page's own title, without the site suffix. Omit for the Home. */
  title?: string
  description?: string
  /** Absolute URL, already resolved via resolveCoverUrl. */
  image?: string
  /**
   * The English path, e.g. "/cases/design-audit", whatever the page's language.
   * Localized here into the canonical and og:url, and used to find the page's
   * twin in the other language for hreflang.
   */
  path?: string
  /** Cases are articles; everything else is a website. */
  type?: "website" | "article"
  /** Keep the page out of search results. */
  noIndex?: boolean
  /**
   * JSON-LD nodes this page adds to the site-wide Person and WebSite (see
   * src/lib/structured-data.ts). Written into the static HTML by the
   * prerender, so crawlers that don't run JavaScript still read them.
   */
  schema?: object[]
}

/** Every tag value a page needs, computed once for the browser and the build. */
export interface Alternate {
  /** "en", "pt-BR" or "x-default". */
  hreflang: string
  href: string
}

export interface ResolvedMeta {
  title: string
  description: string
  url: string
  image: string
  type: "website" | "article"
  noIndex: boolean
  schema: object[]
  /** The html lang attribute. */
  lang: string
  ogLocale: string
  ogLocaleAlternate: string
  /** hreflang links, empty for a page with no twin or one kept out of search. */
  alternates: Alternate[]
}

export function resolveMeta(meta: PageMeta, locale: Locale = "en"): ResolvedMeta {
  const strings = messages[locale].meta
  const enPath = meta.path ?? "/"
  const noIndex = meta.noIndex ?? false
  const other: Locale = locale === "en" ? "pt" : "en"

  // Both versions point at each other and at the English as the default. Only
  // for indexable pages that exist in both languages.
  const alternates: Alternate[] =
    !noIndex && hasPtVersion(enPath)
      ? [
          { hreflang: HTML_LANG.en, href: SITE_URL + enPath },
          { hreflang: HTML_LANG.pt, href: SITE_URL + localizePath(enPath, "pt") },
          { hreflang: "x-default", href: SITE_URL + enPath },
        ]
      : []

  return {
    title: `${meta.title ?? strings.defaultTitle} · ${SITE_NAME}`,
    description: meta.description ?? strings.defaultDescription,
    url: SITE_URL + localizePath(enPath, locale),
    image: meta.image ?? DEFAULT_IMAGE,
    type: meta.type ?? "website",
    noIndex,
    schema: meta.schema ?? [],
    lang: HTML_LANG[locale],
    ogLocale: OG_LOCALE[locale],
    ogLocaleAlternate: OG_LOCALE[other],
    alternates,
  }
}

/**
 * Filled during the build's server render (src/entry-server.tsx), where
 * effects never run. That is how the prerender reads each page's meta from the
 * page itself instead of from a second copy. Null in the browser.
 */
export const MetaCollectorContext = createContext<{
  meta?: ResolvedMeta
} | null>(null)

/** Create the tag if missing, set its content, and report whether we made it. */
function setTag(
  attr: "name" | "property",
  key: string,
  content: string,
): () => void {
  const selector = `meta[${attr}="${key}"]`
  const existing = document.head.querySelector<HTMLMetaElement>(selector)

  if (existing) {
    const previous = existing.content
    existing.content = content
    return () => {
      existing.content = previous
    }
  }

  const created = document.createElement("meta")
  created.setAttribute(attr, key)
  created.content = content
  document.head.appendChild(created)
  return () => {
    created.remove()
  }
}

/** Replace the hreflang links, and put the old ones back on cleanup. */
function setAlternates(alternates: Alternate[]): () => void {
  const previous = [
    ...document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]'),
  ]
  previous.forEach((link) => link.remove())

  const created = alternates.map(({ hreflang, href }) => {
    const link = document.createElement("link")
    link.rel = "alternate"
    link.hreflang = hreflang
    link.href = href
    document.head.appendChild(link)
    return link
  })

  return () => {
    created.forEach((link) => link.remove())
    previous.forEach((link) => document.head.appendChild(link))
  }
}

function setCanonical(href: string): () => void {
  const existing = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )
  if (existing) {
    const previous = existing.href
    existing.href = href
    return () => {
      existing.href = previous
    }
  }
  const created = document.createElement("link")
  created.rel = "canonical"
  created.href = href
  document.head.appendChild(created)
  return () => {
    created.remove()
  }
}

/**
 * Per-route document head: title, description, canonical and Open Graph.
 *
 * The build prerenders every route (scripts/prerender.mjs), so the HTML that
 * leaves the server already carries these values for the page it serves. This
 * hook keeps them right during client-side navigation, when the static head
 * still belongs to the page the visitor landed on.
 *
 * Every change is reverted on unmount so a client-side navigation cannot leave
 * one page's title or noindex behind on the next.
 */
export function usePageMeta(meta: PageMeta) {
  const locale = useLocale()
  const resolved = resolveMeta(meta, locale)
  const collector = useContext(MetaCollectorContext)
  // Server render only: hand the values to the prerender.
  if (collector) collector.meta = resolved

  const { title, description, url, image, type, noIndex, ogLocale, ogLocaleAlternate } =
    resolved
  // A string, so the effect below only reruns when the links actually change.
  const alternatesKey = JSON.stringify(resolved.alternates)

  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const cleanups = [
      setTag("name", "description", description),
      setCanonical(url),
      setTag("property", "og:title", title),
      setTag("property", "og:description", description),
      setTag("property", "og:url", url),
      setTag("property", "og:type", type),
      setTag("property", "og:site_name", SITE_NAME),
      setTag("property", "og:image", image),
      setTag("property", "og:locale", ogLocale),
      setTag("property", "og:locale:alternate", ogLocaleAlternate),
      setAlternates(JSON.parse(alternatesKey) as Alternate[]),
      setTag("name", "twitter:card", "summary_large_image"),
      setTag("name", "twitter:title", title),
      setTag("name", "twitter:description", description),
      setTag("name", "twitter:image", image),
    ]

    if (noIndex) cleanups.push(setTag("name", "robots", "noindex, follow"))

    return () => {
      document.title = previousTitle
      for (const undo of cleanups) undo()
    }
  }, [title, description, url, image, type, noIndex, ogLocale, ogLocaleAlternate, alternatesKey])
}
