import { Link } from "react-router"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { OnflyLogo, WhirlpoolLogo, EsferaLogo } from "@/components/brand-logos"
import {
  ArrowLink,
  ServiceCta,
  ServiceFormats,
  ServiceSection,
  ServiceSteps,
} from "@/components/service-blocks"
import { engagementSteps, services, servicesHub } from "@/content/services"
import { usePageMeta } from "@/lib/use-page-meta"
import { servicesHubSchema } from "@/lib/structured-data"

/**
 * /services, "Services" in the nav: what Marcel can be hired to do, as a
 * project rather than a role. The Home stays the portfolio for recruiters;
 * this is the door for teams (decided 2026-12-05).
 */

// The three design systems behind the services, linked to their cases. Same
// monochrome marks and optical heights as the Home's cards.
const clients = [
  { name: "Whirlpool", logo: WhirlpoolLogo, className: "h-7", slug: "whirlpool-design-system" },
  { name: "Onfly", logo: OnflyLogo, className: "h-6", slug: "onfly-design-system" },
  { name: "Esfera (Santander)", logo: EsferaLogo, className: "h-6", slug: "esfera-design-system" },
]

export default function Services() {
  usePageMeta({
    title: servicesHub.seoTitle,
    description: servicesHub.seoDescription,
    path: "/services",
    schema: servicesHubSchema(),
  })

  return (
    <>
      <SiteNav />

      {/* pt clears the fixed nav pill */}
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-28 sm:pt-32">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            {servicesHub.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            {servicesHub.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {servicesHub.intro}
          </p>
        </header>

        {/* Credentials as evidence, not adjectives: the brands link to the cases. */}
        <div className="mt-10 flex flex-col gap-4 border-y border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {servicesHub.credentials}
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {clients.map(({ name, logo: Logo, className, slug }) => (
              <li key={slug}>
                <Link
                  to={`/cases/${slug}`}
                  className="flex h-10 items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Logo className={`w-auto max-w-[220px] ${className}`} aria-label={`${name} case`} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ServiceSection id="services" title="What I can do for your team">
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {services.map((service) => (
              <li
                key={service.slug}
                className="grid gap-3 py-8 sm:grid-cols-[16rem_1fr] sm:gap-x-8 lg:grid-cols-[16rem_1fr_auto] lg:items-start"
              >
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  <Link
                    to={`/services/${service.slug}`}
                    className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {service.name}
                  </Link>
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground lg:pt-1">
                  {service.summary}
                </p>
                <div className="sm:col-start-2 lg:col-start-auto lg:pt-1">
                  <ArrowLink to={`/services/${service.slug}`}>See the service</ArrowLink>
                </div>
              </li>
            ))}
          </ul>
        </ServiceSection>

        <ServiceSection id="formats" title="Two ways to work">
          <ServiceFormats formats={servicesHub.formats} />
        </ServiceSection>

        <ServiceSection id="how-it-works" title="How it works">
          <ServiceSteps steps={engagementSteps} />
        </ServiceSection>

        <ServiceCta subject="Project inquiry" />
      </main>

      <SiteFooter />
    </>
  )
}
