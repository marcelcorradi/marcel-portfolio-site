import { Link } from "react-router"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { usePageMeta } from "@/lib/use-page-meta"
import { useLocalePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"

/**
 * Catch-all for any URL the router doesn't own: a stale link, a typo, or a
 * deep link to something that no longer exists.
 *
 * It sends people to the work rather than to a bare "go home" link, because a
 * recruiter who mistypes a case URL is one click from the six cases, and that
 * is the page worth landing on. The route is deliberately not styled as an
 * apology: no oversized "404" hero, just the way out.
 *
 * noindex matters here: a static host cannot return a real 404 status, so
 * GitHub Pages serves this with a 200 and Google would otherwise treat it as a
 * soft 404 and could index it. public/404.html carries the same tag statically,
 * for the crawl that never runs the JS.
 */
export default function NotFound() {
  const { meta, notFound: t } = useMessages()
  const path = useLocalePath()
  usePageMeta({
    title: meta.pageNotFound,
    noIndex: true,
  })

  return (
    <>
      <SiteNav />
      <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center px-6 py-32">
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
          {t.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {t.text}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to={path("/#work")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-2.5"
          >
            {t.seeWork}
            <ArrowRight className="size-4" />
          </Link>
          <Link
            to={path("/")}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-2.5"
          >
            <ArrowLeft className="size-4" />
            {t.backHome}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
