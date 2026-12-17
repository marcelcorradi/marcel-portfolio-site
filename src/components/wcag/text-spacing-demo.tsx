import { useState, type CSSProperties } from "react"
import { useMessages } from "@/i18n/messages"
import { cn } from "@/lib/utils"

/** The four 1.4.12 values, as a user's spacing extension would apply them. */
const SPACED: CSSProperties = {
  lineHeight: 1.5,
  letterSpacing: "0.12em",
  wordSpacing: "0.16em",
}

/**
 * Two copies of the same card, one with a fixed height and one that grows.
 * Turning the 1.4.12 values on shows the first one clipping, which is the
 * failure the criterion is about. The clipped copy is a deliberate example.
 */
export function TextSpacingDemo() {
  const t = useMessages().wcag.spacing
  const [on, setOn] = useState(false)

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h3 className="text-base font-semibold text-foreground">{t.heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.values}</p>

      <button
        type="button"
        aria-pressed={on}
        onClick={() => setOn((v) => !v)}
        className={cn(
          "mt-4 inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          on
            ? "border-foreground bg-foreground text-background"
            : "border-muted-foreground text-foreground hover:border-foreground",
        )}
      >
        {t.apply}
      </button>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <SampleCard label={t.fixedLabel} fixed spaced={on} />
        <SampleCard label={t.flexibleLabel} spaced={on} />
      </div>
    </div>
  )
}

function SampleCard({ label, fixed = false, spaced }: { label: string; fixed?: boolean; spaced: boolean }) {
  const t = useMessages().wcag.spacing
  return (
    <figure>
      <figcaption className="mb-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </figcaption>
      <div
        className={cn(
          "rounded-lg border border-border bg-background p-4",
          fixed && "h-36 overflow-hidden",
        )}
        style={spaced ? SPACED : undefined}
      >
        <p className="text-sm font-semibold text-foreground">{t.cardTitle}</p>
        <p className="text-sm text-muted-foreground" style={spaced ? { marginTop: "2em" } : { marginTop: "0.25rem" }}>
          {t.cardText}
        </p>
        <span className="mt-3 inline-block rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">
          {t.button}
        </span>
      </div>
    </figure>
  )
}
