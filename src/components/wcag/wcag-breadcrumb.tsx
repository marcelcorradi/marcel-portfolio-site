import { Link } from "react-router"
import { ChevronRight } from "lucide-react"
import { useLocalePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"

/**
 * Tools › WCAG 2.2 › current. Visible on purpose: the BreadcrumbList in the
 * page's JSON-LD may only claim what the page shows.
 */
export function WcagBreadcrumb({ current }: { current?: string }) {
  const t = useMessages().wcag
  const path = useLocalePath()
  const crumbs = [
    { label: t.tools, to: path("/tools") },
    { label: t.hubCrumb, to: current ? path("/tools/wcag") : undefined },
    ...(current ? [{ label: current, to: undefined }] : []),
  ]

  return (
    <nav aria-label={t.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-1 font-mono text-xs uppercase tracking-wide text-muted-foreground">
        {crumbs.map((crumb, i) => (
          <li key={crumb.label} className="inline-flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {crumb.to ? (
              <Link
                to={crumb.to}
                className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
