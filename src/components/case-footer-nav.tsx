import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { ArrowLink } from "@/components/service-blocks"
import type { Service } from "@/content/services"
import { useLocalePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"

/**
 * The end of a case. A reader who finished 2,000 words should not hit a wall,
 * so this points back at the rest of the work.
 */
export function CaseFooterNav({ service }: { service?: Service }) {
  const t = useMessages().case
  const path = useLocalePath()
  return (
    <div className="mt-20">
      {/* A reader who finished the case is the best lead the site gets: point
          them at the service this case proves. */}
      {service && (
        <div className="mb-10 rounded-xl border border-border bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            {t.needThis}
          </p>
          <p className="mt-2 font-medium text-foreground">{service.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {service.summary}
          </p>
          <p className="mt-4">
            <ArrowLink to={`/services/${service.slug}`}>{t.seeService}</ArrowLink>
          </p>
        </div>
      )}
      <Separator />
      <Link
        to={path("/")}
        className="group mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none" />
        {t.backHome}
      </Link>
    </div>
  )
}
