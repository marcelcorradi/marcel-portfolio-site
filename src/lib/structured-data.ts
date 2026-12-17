import type { CaseStudy } from "@/lib/cases"
import { SITE_NAME, SITE_URL } from "@/lib/use-page-meta"
import { getTools, type Tool } from "@/content/tools"
import { getServices, type Service } from "@/content/services"
import { HTML_LANG, type Locale } from "@/i18n/locale"
import { localizePath } from "@/i18n/paths"
import { messages } from "@/i18n/messages"

/**
 * JSON-LD for search engines and AI systems. It says what each page is (a
 * person, an article about a client's design system, a free tool), so an
 * ambiguous name like "Onfly" resolves to this work.
 *
 * Only describe what the page visibly shows: a claim here that the page does
 * not make is a spam signal. The rules and the reasoning are in the
 * portfolio-seo skill, references/structured-data.md.
 *
 * Every node is in the page's language, with page URLs in that language too:
 * the Portuguese page describes itself in Portuguese. The Person and the
 * WebSite keep one @id across both, since they are the same entities.
 */

export const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * Profiles verified to be Marcel's. Add Upwork, Contra or Dribbble only once
 * he confirms the URL.
 */
const SAME_AS = [
  "https://www.linkedin.com/in/marcel-c-84b26931/",
  "https://github.com/marcelcorradi",
  "https://medium.com/@marcelestevescorradi",
]

/** An absolute URL for an English path, in the page's language. */
const urlFor = (enPath: string, locale: Locale) => SITE_URL + localizePath(enPath, locale)

/** On every page, so each one carries the entity the others point at. */
export function siteSchema(locale: Locale = "en"): object[] {
  const t = messages[locale].schema
  return [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      jobTitle: t.jobTitle,
      description: t.personDescription,
      // Mirrors the Home's "What I do" (src/i18n/messages). Keep the two in step.
      knowsAbout: t.knowsAbout,
      sameAs: SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      // Both languages are one site.
      inLanguage: [HTML_LANG.en, HTML_LANG.pt],
      publisher: { "@id": PERSON_ID },
    },
  ]
}

/** Where each tool runs, as schema.org's `operatingSystem` expects it. */
const TOOL_PLATFORM: Record<string, { os: string; category: string; license?: string }> = {
  "design-audit": { os: "Chrome", category: "DesignApplication" },
  // Free, but not open source: no license field.
  "atomic-colors": { os: "Web", category: "DesignApplication" },
  "spec-forge": { os: "Figma", category: "DesignApplication" },
  "portfolio-kit": {
    os: "Any",
    category: "DeveloperApplication",
    license: "https://opensource.org/licenses/MIT",
  },
}

function softwareFor(tool: Tool, locale: Locale): object {
  const platform = TOOL_PLATFORM[tool.slug]
  return {
    "@type": "SoftwareApplication",
    "@id": `${urlFor(`/cases/${tool.slug}`, locale)}#software`,
    name: tool.name,
    description: tool.description,
    url: tool.action.href,
    applicationCategory: platform?.category,
    operatingSystem: platform?.os,
    ...(platform?.license && { license: platform.license }),
    // Every tool on the site is free.
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@id": PERSON_ID },
  }
}

/** A case is an article by Marcel; a design-system case is also about its client. */
export function caseSchema(study: CaseStudy, image?: string, locale: Locale = "en"): object[] {
  const url = urlFor(`/cases/${study.slug}`, locale)
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: study.title,
    inLanguage: HTML_LANG[locale],
    description: study.seoDescription ?? study.summary,
    datePublished: study.date,
    ...(image && { image }),
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    mainEntityOfPage: url,
    ...(study.type === "design-system" &&
      study.company && {
        about: { "@type": "Organization", name: study.company },
      }),
  }

  const tool = getTools(locale).find((t) => t.slug === study.slug)
  return tool ? [article, softwareFor(tool, locale)] : [article]
}

/** /tools lists the same software entities the case pages describe. */
export function toolsSchema(locale: Locale = "en"): object[] {
  return [
    {
      "@type": "ItemList",
      itemListElement: getTools(locale).map((tool, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: softwareFor(tool, locale),
      })),
    },
  ]
}

/** `description` must be text the page shows: the intro on a service page, the summary on the hub. */
function serviceNode(service: Service, description: string, locale: Locale): object {
  const url = urlFor(`/services/${service.slug}`, locale)
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description,
    url,
    inLanguage: HTML_LANG[locale],
    provider: { "@id": PERSON_ID },
  }
}

/**
 * A service page: the service Marcel provides, and its FAQ. The FAQ is always
 * open on the page (service-blocks.tsx), which is what lets the schema claim it.
 * No price and no area served: the page states neither.
 */
export function serviceSchema(service: Service, locale: Locale = "en"): object[] {
  return [
    serviceNode(service, service.intro, locale),
    {
      "@type": "FAQPage",
      "@id": `${urlFor(`/services/${service.slug}`, locale)}#faq`,
      inLanguage: HTML_LANG[locale],
      mainEntity: service.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ]
}

/** /services lists the same service entities the service pages describe. */
export function servicesHubSchema(locale: Locale = "en"): object[] {
  return [
    {
      "@type": "ItemList",
      itemListElement: getServices(locale).map((service, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: serviceNode(service, service.summary, locale),
      })),
    },
  ]
}

/**
 * WCAG 2.2 reference (2026-12-17). Both pages show a breadcrumb, which is what
 * lets them carry a BreadcrumbList. `isBasedOn` points at WCAG 2.2, named in
 * the visible credit line.
 */
const WCAG_SPEC = "https://www.w3.org/TR/WCAG22/"

function wcagBreadcrumb(locale: Locale, current?: { name: string; enPath: string }): object {
  const t = messages[locale].wcag
  const items = [
    { name: t.tools, enPath: "/tools" },
    { name: t.hubCrumb, enPath: "/tools/wcag" },
    ...(current ? [current] : []),
  ]
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: urlFor(item.enPath, locale),
    })),
  }
}

/** The hub: a collection of the criterion pages that exist. */
export function wcagHubSchema(
  locale: Locale,
  items: { name: string; enPath: string }[],
): object[] {
  const t = messages[locale].wcag
  const url = urlFor("/tools/wcag", locale)
  return [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      name: t.title,
      description: t.seoDescription,
      url,
      inLanguage: HTML_LANG[locale],
      isPartOf: { "@id": WEBSITE_ID },
      isBasedOn: WCAG_SPEC,
      author: { "@id": PERSON_ID },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          url: urlFor(item.enPath, locale),
        })),
      },
    },
    wcagBreadcrumb(locale),
  ]
}

/** One criterion page: a technical article by Marcel, based on WCAG 2.2. */
export function wcagCriterionSchema(
  locale: Locale,
  page: { headline: string; description: string; enPath: string; dateModified: string },
): object[] {
  const url = urlFor(page.enPath, locale)
  return [
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: page.headline,
      description: page.description,
      inLanguage: HTML_LANG[locale],
      dateModified: page.dateModified,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      mainEntityOfPage: url,
      isPartOf: { "@id": `${urlFor("/tools/wcag", locale)}#page` },
      isBasedOn: WCAG_SPEC,
    },
    wcagBreadcrumb(locale, { name: page.headline, enPath: page.enPath }),
  ]
}
