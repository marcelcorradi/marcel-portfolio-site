import { useId, useState } from "react"
import { Check, X } from "lucide-react"
import { useMessages } from "@/i18n/messages"

/**
 * 2.5.8 and 2.5.5 made visible: three targets in a row, each with the 24 px
 * circle WCAG uses for the spacing exception. Two sliders set the size and the
 * gap, and the verdicts follow the criterion's own arithmetic: the circles
 * clear each other when the distance between centres (size + gap) is 24 or more.
 */
export function TargetSizePreview({ initialSize = 16, initialGap = 4 }: { initialSize?: number; initialGap?: number }) {
  const t = useMessages().wcag.target
  const [size, setSize] = useState(initialSize)
  const [gap, setGap] = useState(initialGap)
  const sizeId = useId()
  const gapId = useId()

  const minimum = size >= 24 || size + gap >= 24
  const enhanced = size >= 44

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h3 className="text-base font-semibold text-foreground">{t.heading}</h3>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Slider id={sizeId} label={t.size} value={size} min={12} max={48} onChange={setSize} />
        <Slider id={gapId} label={t.gap} value={gap} min={0} max={24} onChange={setGap} />
      </div>

      <div
        role="img"
        aria-label={t.figure(size, gap)}
        className="mt-5 flex h-24 items-center justify-center overflow-hidden rounded-lg border border-border bg-background"
      >
        <div className="flex items-center" style={{ gap }}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative" style={{ width: size, height: size }}>
              <div className="absolute inset-0 rounded-md bg-primary" />
              {/* The 24 px circle, centred on the target. */}
              <div
                className="absolute rounded-full border border-dashed border-foreground/70"
                style={{ width: 24, height: 24, left: size / 2 - 12, top: size / 2 - 12 }}
              />
            </div>
          ))}
        </div>
      </div>

      <ul aria-live="polite" className="mt-5 divide-y divide-border border-y border-border text-sm">
        <Verdict label={t.minimum} passes={minimum} passText={t.passes} failText={t.failsLabel} />
        <Verdict label={t.enhanced} passes={enhanced} passText={t.passes} failText={t.failsLabel} />
      </ul>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.explain}</p>
    </div>
  )
}

function Slider({
  id,
  label,
  value,
  min,
  max,
  onChange,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        <span className="font-mono text-sm text-muted-foreground" aria-hidden="true">
          {value} px
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={2}
        value={value}
        aria-valuetext={`${value} px`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-6 w-full cursor-pointer accent-primary"
      />
    </div>
  )
}

function Verdict({
  label,
  passes,
  passText,
  failText,
}: {
  label: string
  passes: boolean
  passText: string
  failText: string
}) {
  return (
    <li className="flex items-center justify-between gap-4 py-2.5">
      <span className="text-foreground">{label}</span>
      <span className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground">
        {passes ? (
          <Check className="size-4 text-primary" aria-hidden="true" />
        ) : (
          <X className="size-4 text-muted-foreground" aria-hidden="true" />
        )}
        {passes ? passText : failText}
      </span>
    </li>
  )
}
