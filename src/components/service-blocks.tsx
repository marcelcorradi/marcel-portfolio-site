import type { ReactNode } from "react"
import { Link } from "react-router"
import { ArrowRight, Check } from "lucide-react"
import { ContactButtons } from "@/components/contact-buttons"
import { CaseCard } from "@/components/case-card"
import { getCaseCard } from "@/content/case-cards"
import { projectMailto } from "@/content/contact"
import { useLocale } from "@/i18n/locale"
import { localizePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"
import type {
  ServiceFaq as Faq,
  ServiceFormat,
  ServiceItem,
  ServiceProof,
} from "@/content/services"
import { cn } from "@/lib/utils"

/**
 * The building blocks of /services and /services/<slug>. Both pages are made
 * of the same sections in a different order, so each pattern lives here once.
 *
 * Everything renders in the server pass: no section hides its content behind
 * state or an effect, so the prerendered HTML carries every word (and the FAQ
 * schema only claims what is visible).
 */

/** A titled section. The h2 sits on the same scale as the Home's sections. */
export function ServiceSection({
  id,
  title,
  intro,
  children,
  className,
}: {
  id?: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}) {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("mt-20 scroll-mt-24 sm:mt-24", className)}
    >
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-tight text-foreground"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          {intro}
        </p>
      )}
      {children}
    </section>
  )
}

/**
 * What the client gets, as spec lines: title on the left, what it means on the
 * right. Not numbered, because it is not a sequence.
 */
export function ServiceDeliverables({ items }: { items: ServiceItem[] }) {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-2 py-6 sm:grid-cols-[16rem_1fr] sm:gap-x-8"
        >
          <h3 className="font-medium text-foreground">{item.title}</h3>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  )
}

/** The two ways to work, side by side so the difference reads at a glance. */
export function ServiceFormats({
  formats,
}: {
  formats: readonly [ServiceFormat, ServiceFormat]
}) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {formats.map((format) => (
        <div
          key={format.label}
          className="flex flex-col rounded-xl border border-border bg-card p-6"
        >
          <p className="font-mono text-xs uppercase tracking-wide text-primary">
            {format.label}
          </p>
          <p className="mt-3 font-medium leading-snug text-foreground">
            {format.summary}
          </p>
          <ul className="mt-5 space-y-2.5">
            {format.items.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** Published cases as proof, on the same card the Home uses. */
export function ServiceProofGrid({ items }: { items: ServiceProof[] }) {
  const locale = useLocale()
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ slug, fact }) => {
        const card = getCaseCard(slug, locale)
        if (!card) return null
        return <CaseCard key={slug} {...card} description={fact} tags={[]} />
      })}
    </div>
  )
}

/** How an engagement runs. A real sequence, so it is numbered. */
export function ServiceSteps({ steps }: { steps: ServiceItem[] }) {
  return (
    <ol className="mt-8 grid gap-x-6 gap-y-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title}>
          <span className="font-mono text-sm text-muted-foreground tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-medium text-foreground">{step.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  )
}

/** Questions and answers, always open: closed panels would hide the answers from crawlers. */
export function ServiceFaqList({ items }: { items: Faq[] }) {
  return (
    <dl className="mt-8 divide-y divide-border border-y border-border">
      {items.map((item) => (
        <div
          key={item.question}
          className="grid gap-2 py-6 sm:grid-cols-[16rem_1fr] sm:gap-x-8"
        >
          <dt className="font-medium text-foreground">{item.question}</dt>
          <dd className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            {item.answer}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * The close of every services page: one action, email, with the subject naming
 * the service and the brief already in the body. No phone number, on purpose
 * (see src/content/contact.ts).
 */
export function ServiceCta({ subject }: { subject: string }) {
  const locale = useLocale()
  const t = useMessages().services
  return (
    <section
      id="start"
      aria-labelledby="start-heading"
      className="mt-20 scroll-mt-24 rounded-xl border border-border bg-card p-6 sm:mt-24 sm:p-10"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h2
          id="start-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          {t.ctaHeading}
        </h2>
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {t.ctaBadge}
        </span>
      </div>
      <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
        {t.ctaText}
      </p>

      <ContactButtons
        emailHref={projectMailto(subject, locale)}
        emailLabel={t.ctaEmail}
      />
    </section>
  )
}

/**
 * A quiet text link with the arrow the rest of the site uses. `to` is an
 * English path: it is localized here, for the page's language.
 */
export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  const locale = useLocale()
  return (
    <Link
      to={localizePath(to, locale)}
      className="group inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </Link>
  )
}
