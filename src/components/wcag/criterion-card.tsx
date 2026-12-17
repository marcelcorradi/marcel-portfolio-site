import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Criterion } from "@/content/wcag"
import { useLocalePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"

/** Level, and the version that added it when that is news (2.1, 2.2). */
export function CriterionBadges({ criterion }: { criterion: Criterion }) {
  const t = useMessages().wcag
  if (criterion.removed) return <Badge variant="secondary">{t.removed}</Badge>
  return (
    <>
      <Badge variant="outline" className="font-mono">
        <span className="sr-only">{t.levelName(criterion.level)}</span>
        <span aria-hidden="true">{criterion.level}</span>
      </Badge>
      {criterion.since !== "2.0" && (
        <Badge variant="secondary">{t.newBadge(criterion.since)}</Badge>
      )}
    </>
  )
}

/**
 * One criterion on the hub. The title links to its page (or to W3C while its
 * page is unwritten), and its ::after stretches over the card, so the whole
 * card is the target while the link text stays just the title.
 */
export function CriterionCard({ criterion }: { criterion: Criterion }) {
  const t = useMessages().wcag
  const path = useLocalePath()
  const { copy } = criterion
  const title = copy?.title ?? criterion.slug

  return (
    <li className="relative flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm font-medium text-primary">{criterion.id}</span>
        <CriterionBadges criterion={criterion} />
      </div>

      <h4 className="mt-2 text-base font-semibold leading-snug tracking-tight text-foreground">
        {criterion.path ? (
          <Link
            to={path(criterion.path)}
            className="after:absolute after:inset-0 after:rounded-xl hover:text-primary focus-visible:outline-none"
          >
            {title}
          </Link>
        ) : (
          <a
            href={criterion.w3cUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 after:absolute after:inset-0 after:rounded-xl hover:text-primary focus-visible:outline-none"
          >
            {title}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">({t.readAtW3c})</span>
          </a>
        )}
      </h4>

      {copy && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.summary}</p>
      )}

      {criterion.affects.length > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">{t.affects}:</span>{" "}
          {criterion.affects.map((d) => t.disabilities[d]).join(", ")}
        </p>
      )}
    </li>
  )
}
