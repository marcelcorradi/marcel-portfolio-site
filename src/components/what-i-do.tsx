import { Layers, PenTool, Code2, Sparkles, type LucideIcon } from "lucide-react"
import { ArrowLink } from "@/components/service-blocks"
import { useMessages } from "@/i18n/messages"

interface Area {
  icon: LucideIcon
  /** The services page that sells this area, when there is one. */
  service?: string
}

// The words are in src/i18n/messages (whatIDo.areas), in this same order.
const areas: Area[] = [
  { icon: Layers, service: "/services/design-tokens-component-libraries" },
  { icon: PenTool, service: "/services/product-design-ai-prototyping" },
  { icon: Code2 },
  { icon: Sparkles, service: "/services/ai-ready-design-systems" },
]

export function WhatIDo() {
  const t = useMessages().whatIDo
  return (
    <section id="what-i-do" className="mx-auto max-w-5xl scroll-mt-24 px-6 pt-12 sm:pt-20">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {t.heading}
      </h2>

      <ul className="mt-10 divide-y divide-border border-y border-border">
        {areas.map((area, i) => {
          const Icon = area.icon
          const { title, description } = t.areas[i]
          return (
            <li
              key={title}
              className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 py-6 sm:grid-cols-[3rem_15rem_1fr] sm:gap-x-6"
            >
              {/* Number */}
              <span className="font-mono text-sm text-muted-foreground tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon + title on the first content column */}
              <div className="flex items-center gap-2.5">
                <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <h3 className="font-medium text-foreground">{title}</h3>
              </div>

              {/* Description, and the service that sells it */}
              <div className="col-start-2 max-w-xl sm:col-start-3">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                {area.service && (
                  <p className="mt-2">
                    <ArrowLink to={area.service}>{t.seeService}</ArrowLink>
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
