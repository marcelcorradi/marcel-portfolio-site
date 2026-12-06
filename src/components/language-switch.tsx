import { Link, useLocation } from "react-router"
import { useLocale } from "@/i18n/locale"
import { localizePath, toEnPath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"
import { cn } from "@/lib/utils"

/**
 * EN | PT: the same page in the other language. Clicking it stores the choice
 * as "lang", which turns off the redirect in index.html that sends a browser
 * set to Portuguese from an English page to its Portuguese twin.
 *
 * It shows the language you would switch to, written in that language, with
 * hreflang and lang on the link so a screen reader pronounces it right. A
 * page with no Portuguese twin (the Design Audit privacy policy) leads to the
 * other language's home instead.
 */
export function LanguageSwitch({
  onNavigate,
  showName = false,
}: {
  onNavigate?: () => void
  /** Mobile sheet: the full language name next to the code. */
  showName?: boolean
}) {
  const { pathname, hash } = useLocation()
  const locale = useLocale()
  const t = useMessages().nav
  const other = locale === "en" ? "pt" : "en"

  const enPath = toEnPath(pathname)
  const target = localizePath(enPath, other)
  // localizePath keeps a path with no twin as it is: send that to the other home.
  const to = other === "pt" && target === enPath ? localizePath("/", "pt") : target

  return (
    <Link
      to={to + hash}
      onClick={() => {
        try {
          localStorage.setItem("lang", other)
        } catch {
          // Storage blocked: the switch still works, the redirect just stays on.
        }
        onNavigate?.()
      }}
      hrefLang={other === "pt" ? "pt-BR" : "en"}
      lang={other === "pt" ? "pt-BR" : "en"}
      aria-label={t.otherLanguageLabel}
      title={t.otherLanguageLabel}
      className={cn(
        "flex h-8 items-center justify-center gap-2 rounded-full px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      )}
    >
      {showName && <span className="font-sans text-sm">{t.otherLanguageName}</span>}
      <span aria-hidden="true">{t.otherLanguageShort}</span>
    </Link>
  )
}
