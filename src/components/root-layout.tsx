import { useEffect } from "react"
import { Outlet, useLocation } from "react-router"
import { ScrollToTop } from "@/components/scroll-to-top"
import { HTML_LANG, LocaleContext, localeOfPath } from "@/i18n/locale"

/**
 * Wraps every route: navigation always lands at the top of the page, and the
 * page's language comes from its URL (/pt/... is Portuguese).
 */
export function RootLayout() {
  const { pathname } = useLocation()
  const locale = localeOfPath(pathname)

  // The prerender writes the right lang into each file; this keeps it right
  // across client-side navigation between the two languages.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale]
  }, [locale])

  return (
    <LocaleContext value={locale}>
      <ScrollToTop />
      <Outlet />
    </LocaleContext>
  )
}
