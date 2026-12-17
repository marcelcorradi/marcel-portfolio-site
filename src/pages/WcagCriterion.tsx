import type { ReactNode } from "react"
import { Link, useParams } from "react-router"
import { ArrowLeft, ArrowRight, Check, ExternalLink, X } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Badge } from "@/components/ui/badge"
import { CriterionBadges } from "@/components/wcag/criterion-card"
import { ContrastChecker } from "@/components/wcag/contrast-checker"
import { ReflowPreview } from "@/components/wcag/reflow-preview"
import { TargetSizePreview } from "@/components/wcag/target-size-preview"
import { TextSpacingDemo } from "@/components/wcag/text-spacing-demo"
import { WcagBreadcrumb } from "@/components/wcag/wcag-breadcrumb"
import { AxeRules, DesignAuditCallout } from "@/components/wcag/design-audit-callout"
import {
  ROLES,
  WCAG_UPDATED,
  criterionSeoTitle,
  designAuditChecks,
  getCriteria,
  getCriterionByUrlSlug,
  type Criterion,
} from "@/content/wcag"
import { useLocale } from "@/i18n/locale"
import { useLocalePath, wcagKeyFromParam } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"
import { usePageMeta } from "@/lib/use-page-meta"
import { wcagCriterionSchema } from "@/lib/structured-data"

/**
 * /tools/wcag/<n-n-n>-<slug>: one WCAG 2.2 criterion, in reading layout.
 *
 * Order follows how someone uses it: what it asks, who it is for, how to meet
 * it, try it, test it, what goes wrong, an example, then the tie-in to Design
 * Audit and the way out (related criteria, W3C, previous and next). Every word
 * renders in the server pass; only the tools' state
 * live in the browser.
 */
export default function WcagCriterion() {
  const { slug } = useParams<{ slug: string }>()
  const locale = useLocale()
  const t = useMessages().wcag
  const path = useLocalePath()
  const key = slug ? wcagKeyFromParam(slug, locale) : undefined
  const found = key ? getCriterionByUrlSlug(key, locale) : undefined
  // A criterion without copy has no page yet: it answers as not found.
  const criterion = found?.copy && found.path ? found : undefined

  const headline = criterion && `${criterion.id} ${criterion.copy!.title}`
  usePageMeta({
    title: criterion ? criterionSeoTitle(criterion, locale) : t.notFound,
    description: criterion?.copy!.summary,
    path: criterion?.path,
    type: "article",
    noIndex: !criterion,
    schema:
      criterion &&
      wcagCriterionSchema(locale, {
        headline: headline!,
        description: criterion.copy!.summary,
        enPath: criterion.path!,
        dateModified: WCAG_UPDATED,
      }),
  })

  if (!criterion) {
    return (
      <>
        <SiteNav />
        <main className="mx-auto max-w-2xl px-6 py-32 text-center">
          <h1 className="text-2xl font-semibold text-foreground">{t.notFound}</h1>
          <p className="mt-4">
            <Link to={path("/tools/wcag")} className="text-primary hover:underline">
              {t.allCriteria}
            </Link>
          </p>
        </main>
        <SiteFooter />
      </>
    )
  }

  const copy = criterion.copy!
  const all = getCriteria(locale)
  const index = all.findIndex((c) => c.id === criterion.id)
  const previous = all[index - 1]
  const next = all[index + 1]
  const related = (criterion.related ?? [])
    .map((id) => all.find((c) => c.id === id))
    .filter((c): c is Criterion => Boolean(c))
  const roles = ROLES.filter((role) => copy.meet[role]?.length)

  return (
    <>
      <SiteNav />

      <main className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32">
        <article>
          <header>
            <WcagBreadcrumb current={criterion.id} />
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-muted-foreground">
              {t.principles[criterion.principle]} · {criterion.guideline} {t.guidelines[criterion.guideline]}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              <span className="font-mono text-primary">{criterion.id}</span> {copy.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <CriterionBadges criterion={criterion} />
              {criterion.since === "2.0" && !criterion.removed && (
                <span className="text-xs text-muted-foreground">{t.since("2.0")}</span>
              )}
              {criterion.roles.map((role) => (
                <Badge key={role} variant="secondary">
                  {t.roles[role]}
                </Badge>
              ))}
            </div>
            <p className="mt-6 text-lg leading-relaxed text-foreground">{copy.summary}</p>
          </header>

          <Section id="plain" title={t.plain}>
            {copy.plain.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Section>

          <Section id="helps" title={t.helps}>
            <p>{copy.helps}</p>
            {criterion.affects.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label={t.affects}>
                {criterion.affects.map((d) => (
                  <li key={d}>
                    <Badge variant="outline">{t.disabilities[d]}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          {roles.length > 0 && (
            <Section id="meet" title={t.meet}>
              {roles.map((role) => (
                <div key={role}>
                  <h3 className="text-base font-semibold text-foreground">{t.roles[role]}</h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-muted-foreground">
                    {copy.meet[role]!.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Section>
          )}

          {criterion.tool && (
            <Section id="try" title={t.tryIt}>
              <Tool criterion={criterion} />
            </Section>
          )}

          <Section id="test" title={t.test}>
            <ol className="list-decimal space-y-2 pl-5 marker:font-mono marker:text-muted-foreground">
              {copy.test.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Section>

          <Section id="fails" title={t.fails}>
            <ul className="list-disc space-y-2 pl-5 marker:text-muted-foreground">
              {copy.fails.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          {criterion.example && (
            <Section id="example" title={t.example}>
              <div className="grid gap-4">
                <CodeBlock label={t.failsCode} code={criterion.example.fail} passes={false} />
                <CodeBlock label={t.passesCode} code={criterion.example.pass} passes />
              </div>
            </Section>
          )}

          {designAuditChecks(criterion) && (
            <DesignAuditCallout id="design-audit-heading" heading={t.designAuditHeading} className="mt-14">
              <p>{t.designAuditText}</p>
              <AxeRules rules={criterion.axe!} />
              <p>{t.designAuditNote}</p>
            </DesignAuditCallout>
          )}

          {related.length > 0 && (
            <Section id="related" title={t.related}>
              <ul className="space-y-2">
                {related.map((c) => (
                  <li key={c.id}>
                    <CriterionLink criterion={c} />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="source" title={t.source}>
            <p>{t.sourceText(criterion.id)}</p>
            <p>
              <a
                href={criterion.w3cUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t.sourceLink(criterion.id)}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </p>
          </Section>
        </article>

        <nav aria-label={t.pageNav} className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
          {previous ? <PageLink criterion={previous} direction="previous" /> : <span />}
          {next && <PageLink criterion={next} direction="next" />}
        </nav>
        <p className="mt-8">
          <Link
            to={path("/tools/wcag")}
            className="group inline-flex items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wide text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            {t.allCriteria}
          </Link>
        </p>
      </main>

      <SiteFooter />
    </>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-14 scroll-mt-24">
      <h2 id={`${id}-heading`} className="text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground [&_li]:text-foreground/90">
        {children}
      </div>
    </section>
  )
}

function Tool({ criterion }: { criterion: Criterion }) {
  switch (criterion.tool) {
    case "contrast":
      // 1.4.11 starts on a border colour that just passes 3:1, the others on #767676.
      return <ContrastChecker initial={criterion.id === "1.4.11" ? ["#8a8a8a", "#ffffff"] : ["#767676", "#ffffff"]} />
    case "target-size":
      return <TargetSizePreview initialSize={criterion.id === "2.5.5" ? 32 : 16} />
    case "text-spacing":
      return <TextSpacingDemo />
    case "reflow":
      return <ReflowPreview />
    default:
      return null
  }
}

function CodeBlock({ label, code, passes }: { label: string; code: string; passes: boolean }) {
  const Icon = passes ? Check : X
  return (
    <figure className="overflow-hidden rounded-lg border border-border">
      <figcaption className="flex items-center gap-1.5 border-b border-border bg-card px-4 py-2 text-sm font-medium text-foreground">
        <Icon className={passes ? "size-4 text-primary" : "size-4 text-muted-foreground"} aria-hidden="true" />
        {label}
      </figcaption>
      {/* Focusable, so a code line wider than the screen can be scrolled by keyboard (2.1.1). */}
      <pre tabIndex={0} aria-label={label} className="overflow-x-auto bg-muted/40 p-4 text-sm leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
        <code className="font-mono text-foreground">{code}</code>
      </pre>
    </figure>
  )
}

/** A criterion's own page, or W3C while its page is unwritten. */
function CriterionLink({ criterion }: { criterion: Criterion }) {
  const path = useLocalePath()
  const t = useMessages().wcag
  const label = (
    <>
      <span className="font-mono text-primary">{criterion.id}</span> {criterion.copy?.title ?? criterion.slug}
    </>
  )
  const className =
    "rounded-sm font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  return criterion.path ? (
    <Link to={path(criterion.path)} className={className}>
      {label}
    </Link>
  ) : (
    <a href={criterion.w3cUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {label} <span className="sr-only">({t.readAtW3c})</span>
    </a>
  )
}

function PageLink({ criterion, direction }: { criterion: Criterion; direction: "previous" | "next" }) {
  const t = useMessages().wcag
  const path = useLocalePath()
  const isNext = direction === "next"
  const to = criterion.path ? path(criterion.path) : undefined
  if (!to) return <span />

  return (
    <Link
      to={to}
      className={`group rounded-xl border border-border p-4 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isNext ? "sm:text-right" : ""}`}
    >
      <span className={`flex items-center gap-1 text-xs text-muted-foreground ${isNext ? "sm:justify-end" : ""}`}>
        {!isNext && <ArrowLeft className="size-3.5" aria-hidden="true" />}
        {isNext ? t.next : t.previous}
        {isNext && <ArrowRight className="size-3.5" aria-hidden="true" />}
      </span>
      <span className="mt-1 block text-sm font-medium text-foreground">
        <span className="font-mono text-primary">{criterion.id}</span> {criterion.copy?.title}
      </span>
    </Link>
  )
}
