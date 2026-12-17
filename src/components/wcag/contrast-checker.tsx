import { useId, useState } from "react"
import { ArrowLeftRight, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/i18n/locale"
import { useMessages } from "@/i18n/messages"
import { cn } from "@/lib/utils"

/** "#abc" or "#aabbcc" → [r, g, b], or null. */
function parseHex(value: string): [number, number, number] | null {
  const hex = value.trim().replace(/^#/, "")
  const full = /^[0-9a-f]{3}$/i.test(hex)
    ? hex.split("").map((c) => c + c).join("")
    : /^[0-9a-f]{6}$/i.test(hex)
      ? hex
      : null
  if (!full) return null
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [number, number, number]
}

const toHex = (rgb: [number, number, number]) =>
  `#${rgb.map((c) => c.toString(16).padStart(2, "0")).join("")}`

/** WCAG 2.x relative luminance. */
function luminance([r, g, b]: [number, number, number]): number {
  const channel = (v: number) => {
    const s = v / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** The WCAG contrast ratio, from 1 to 21. */
function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/**
 * WCAG compares the ratio itself with the threshold, so 4.499 fails 4.5. Shown
 * rounded down to two decimals, so the number never looks like a pass it is not.
 */
const floor2 = (n: number) => Math.floor(n * 100) / 100

function ColorField({
  label,
  value,
  onChange,
  invalid,
  invalidText,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  invalid: boolean
  invalidText: string
}) {
  const id = useId()
  const errorId = `${id}-error`
  const parsed = parseHex(value)
  const swatch = parsed ? toHex(parsed) : "#000000"

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-2">
        {/* The picker is a shortcut: the text field is the labelled control. */}
        <input
          type="color"
          value={swatch}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="size-9 shrink-0 cursor-pointer rounded-md border border-muted-foreground bg-background p-0.5"
        />
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          className="h-9 w-full min-w-0 rounded-lg border border-muted-foreground bg-background px-2.5 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      {invalid && (
        <p id={errorId} className="mt-1.5 text-xs text-destructive">
          {invalidText}
        </p>
      )}
    </div>
  )
}

export function ContrastChecker({ initial = ["#767676", "#ffffff"] }: { initial?: [string, string] }) {
  const t = useMessages().wcag.contrast
  const locale = useLocale()
  const [fg, setFg] = useState(initial[0])
  const [bg, setBg] = useState(initial[1])

  const fgRgb = parseHex(fg)
  const bgRgb = parseHex(bg)
  const ratio = fgRgb && bgRgb ? contrastRatio(fgRgb, bgRgb) : null
  const format = new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h3 className="text-base font-semibold text-foreground">{t.heading}</h3>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <ColorField label={t.foreground} value={fg} onChange={setFg} invalid={!fgRgb} invalidText={t.invalid} />
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={() => {
            setFg(bg)
            setBg(fg)
          }}
          aria-label={t.swap}
          title={t.swap}
          className="justify-self-start"
        >
          <ArrowLeftRight aria-hidden="true" />
        </Button>
        <ColorField label={t.background} value={bg} onChange={setBg} invalid={!bgRgb} invalidText={t.invalid} />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {/* The chosen colours as large text and as a field outline. Large on
            purpose: the default pairs are meant to sit near a threshold, and
            small text in them would make this page fail its own audit. */}
        <figure>
          <figcaption className="mb-2 text-sm text-muted-foreground">{t.sample}</figcaption>
          <div
            aria-hidden="true"
            className="flex items-center gap-4 rounded-lg border border-border p-4"
            style={fgRgb && bgRgb ? { color: toHex(fgRgb), background: toHex(bgRgb) } : undefined}
          >
            <span className="text-3xl font-semibold">Aa 123</span>
            <span className="h-9 flex-1 rounded-md border-2" style={{ borderColor: "currentColor" }} />
          </div>
        </figure>

        <div>
          <p className="text-sm text-muted-foreground">{t.ratio}</p>
          <output aria-live="polite" className="block font-mono text-3xl font-semibold tracking-tight text-foreground">
            {ratio ? `${format.format(floor2(ratio))}:1` : "…"}
          </output>
        </div>
      </div>

      <ul className="mt-5 divide-y divide-border border-y border-border">
        {t.checks.map((check) => {
          const passes = ratio !== null && ratio >= check.min
          return (
            <li key={check.label} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="text-foreground">
                {check.label}{" "}
                <span className="font-mono text-muted-foreground">{format.format(check.min)}:1</span>
              </span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 font-medium",
                  passes ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {passes ? <Check className="size-4 text-primary" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}
                {passes ? t.passes : t.failsLabel}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
