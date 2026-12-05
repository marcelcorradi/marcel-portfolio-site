import { Link, useParams } from "react-router"
import { ArrowLeft } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import {
  ArrowLink,
  ServiceCta,
  ServiceDeliverables,
  ServiceFaqList,
  ServiceFormats,
  ServiceProofGrid,
  ServiceSection,
  ServiceSteps,
} from "@/components/service-blocks"
import { getEngagementSteps, getService } from "@/content/services"
import { useLocale } from "@/i18n/locale"
import { serviceKeyFromParam, useLocalePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"
import { usePageMeta } from "@/lib/use-page-meta"
import { serviceSchema } from "@/lib/structured-data"
import { scrollToSection } from "@/lib/scroll-to-section"

/**
 * /services/<slug>: one service, sold with evidence.
 *
 * Order follows how a buyer reads: what you get, why it is a problem, what I
 * deliver, the two ways to work, the proof, how it runs, the questions, and
 * the one action. The copy is in src/content/services.ts.
 */
export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const locale = useLocale()
  const t = useMessages().services
  const path = useLocalePath()
  // The URL may carry the Portuguese slug: the English one is the key.
  const key = slug ? serviceKeyFromParam(slug, locale) : undefined
  const service = key ? getService(key, locale) : undefined

  // Before the not-found return: hooks cannot sit behind a branch. An unknown
  // slug gets noindex, so a bad URL is never indexed as a real page.
  usePageMeta({
    title: service ? service.seoTitle : t.notFound,
    description: service?.seoDescription,
    path: service && `/services/${service.slug}`,
    noIndex: !service,
    schema: service && serviceSchema(service, locale),
  })

  if (!service) {
    return (
      <>
        <SiteNav />
        <main className="mx-auto max-w-2xl px-6 py-32 text-center">
          <h1 className="text-2xl font-semibold text-foreground">
            {t.notFound}
          </h1>
          <p className="mt-4">
            <Link to={path("/services")} className="text-primary hover:underline">
              {t.seeAll}
            </Link>
          </p>
        </main>
        <SiteFooter />
      </>
    )
  }

  return (
    <>
      <SiteNav />

      {/* pt clears the fixed nav pill */}
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-28 sm:pt-32">
        <header className="max-w-2xl">
          <Link
            to={path("/services")}
            className="group inline-flex items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-wide text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft
              className="size-3.5 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            {t.back}
          </Link>
          <p className="mt-4 font-mono text-xs uppercase tracking-wide text-primary">
            {service.name}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            {service.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {service.intro}
          </p>
          <p className="mt-6">
            <Link
              to="#start"
              onClick={scrollToSection("#start")}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {t.startProject}
            </Link>
          </p>
        </header>

        <ServiceSection id="problem" title={service.problem.heading}>
          <div className="mt-4 max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
            {service.problem.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </ServiceSection>

        <ServiceSection id="deliverables" title={t.whatIDeliver}>
          <ServiceDeliverables items={service.deliverables} />
        </ServiceSection>

        <ServiceSection
          id="formats"
          title={t.twoWays}
          intro={t.twoWaysIntro}
        >
          <ServiceFormats formats={service.formats} />
        </ServiceSection>

        <ServiceSection
          id="proof"
          title={t.whereDone}
          intro={service.proof.intro}
        >
          <ServiceProofGrid items={service.proof.items} />
        </ServiceSection>

        <ServiceSection id="how-it-works" title={t.howItWorks}>
          <ServiceSteps steps={getEngagementSteps(locale)} />
        </ServiceSection>

        <ServiceSection id="questions" title={t.questions}>
          <ServiceFaqList items={service.faq} />
        </ServiceSection>

        <ServiceCta subject={t.projectSubject(service.name)} />

        <nav
          aria-label={t.relatedLabel}
          className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            {t.related}
          </span>
          {service.related.map((relatedSlug) => {
            const related = getService(relatedSlug, locale)
            return (
              related && (
                <ArrowLink key={relatedSlug} to={`/services/${related.slug}`}>
                  {related.name}
                </ArrowLink>
              )
            )
          })}
          <ArrowLink to="/services">{t.allServices}</ArrowLink>
        </nav>
      </main>

      <SiteFooter />
    </>
  )
}
