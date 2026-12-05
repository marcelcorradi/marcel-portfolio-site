import { createContext, useContext } from "react"

/**
 * The site's two languages. English is the source and the key of everything:
 * slugs, data and links are written in English, and the Portuguese version is
 * derived from it (see src/i18n/paths.ts). Decided 2026-12-05.
 */
export type Locale = "en" | "pt"

export const LOCALES: readonly Locale[] = ["en", "pt"]

/** The `lang` attribute and the hreflang value. */
export const HTML_LANG: Record<Locale, string> = { en: "en", pt: "pt-BR" }

/** Open Graph's og:locale. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", pt: "pt_BR" }

/** Every Portuguese URL lives under this prefix. */
export const PT_PREFIX = "/pt"

/** Which language a pathname is in. The URL is the only source of truth. */
export function localeOfPath(pathname: string): Locale {
  return pathname === PT_PREFIX || pathname.startsWith(`${PT_PREFIX}/`) ? "pt" : "en"
}

/**
 * Provided once by RootLayout, from the URL. "en" outside any provider, which
 * is the right default for the English site.
 */
export const LocaleContext = createContext<Locale>("en")

export function useLocale(): Locale {
  return useContext(LocaleContext)
}

/** Pick the value for the current language. */
export function pick<T>(locale: Locale, values: Record<Locale, T>): T {
  return values[locale]
}
