import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DESIGN_AUDIT_URL } from "@/content/tools"
import { useMessages } from "@/i18n/messages"
import { cn } from "@/lib/utils"

/**
 * The Design Audit box: on the hub it introduces the extension for the whole
 * list, on a criterion page it names the axe rules that check that criterion.
 * Only claims what the extension does: axe-core with the A / AA tags of WCAG
 * 2.0 and 2.1 (see project-decisions.md).
 */
export function DesignAuditCallout({
  id,
  heading,
  className,
  children,
  extra,
}: {
  id: string
  heading: string
  className?: string
  children: ReactNode
  /** A second action next to the store link. */
  extra?: ReactNode
}) {
  const t = useMessages().wcag
  return (
    <section
      aria-labelledby={id}
      className={cn("rounded-xl border border-primary/40 bg-card p-6", className)}
    >
      <h2 id={id} className="text-lg font-semibold tracking-tight text-foreground">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button asChild size="sm">
          <a href={DESIGN_AUDIT_URL} target="_blank" rel="noopener noreferrer">
            {t.designAuditCta}
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </a>
        </Button>
        {extra}
      </div>
    </section>
  )
}

/** The axe rule ids, as code chips. */
export function AxeRules({ rules }: { rules: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {rules.map((rule) => (
        <li key={rule}>
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">{rule}</code>
        </li>
      ))}
    </ul>
  )
}
