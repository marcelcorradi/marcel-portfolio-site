import { useMessages } from "@/i18n/messages"
import { cn } from "@/lib/utils"

/**
 * 1.4.10 at actual size: two 320 px frames, the width of a 1280 px page zoomed
 * to 400%. The fixed layout scrolls sideways, the responsive one stacks. Each
 * frame is a focusable scroll region, so it can be scrolled by keyboard too.
 */
export function ReflowPreview() {
  const t = useMessages().wcag.reflow
  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h3 className="text-base font-semibold text-foreground">{t.heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.caption}</p>

      <div className="mt-5 flex flex-wrap gap-6">
        <Frame label={t.fixed} fixed />
        <Frame label={t.responsive} />
      </div>
    </div>
  )
}

function Frame({ label, fixed = false }: { label: string; fixed?: boolean }) {
  const t = useMessages().wcag.reflow
  return (
    <figure className="w-[320px] max-w-full">
      <figcaption className="mb-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </figcaption>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="h-56 overflow-auto rounded-lg border border-border bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className={cn("gap-3 p-3", fixed ? "flex w-[720px]" : "grid grid-cols-1")}>
          {[1, 2, 3].map((n) => (
            <div key={n} className={cn("rounded-md border border-border p-3", fixed && "w-[224px] shrink-0")}>
              <div className="aspect-[3/2] rounded bg-muted" />
              <p className="mt-2 text-sm font-semibold text-foreground">{t.itemTitle}</p>
              <p className="text-xs text-muted-foreground">{t.itemText}</p>
              <p className="mt-1 font-mono text-sm text-foreground">{t.itemPrice}</p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}
