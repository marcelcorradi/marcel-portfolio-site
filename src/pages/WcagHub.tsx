import { useId, useMemo, useState, type ReactNode } from "react"
import { useSearchParams } from "react-router"
import { Copy, Download, ExternalLink, RotateCcw } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { CriterionCard } from "@/components/wcag/criterion-card"
import { WcagBreadcrumb } from "@/components/wcag/wcag-breadcrumb"
import { DesignAuditCallout } from "@/components/wcag/design-audit-callout"
import {
  DISABILITIES,
  GUIDELINES,
  PRINCIPLES,
  ROLES,
  WCAG_HUB_PATH,
  designAuditChecks,
  getCriteria,
  type Criterion,
  type Disability,
  type Principle,
  type Role,
} from "@/content/wcag"
import { useLocale } from "@/i18n/locale"
import { localizePath } from "@/i18n/paths"
import { useMessages } from "@/i18n/messages"
import { SITE_URL, usePageMeta } from "@/lib/use-page-meta"
import { wcagHubSchema } from "@/lib/structured-data"
import { download, toTestChecklist } from "@/lib/wcag-export"

/**
 * /tools/wcag: every WCAG 2.2 criterion as a card, with filters and an export
 * of the filtered criteria's test steps as a Markdown checklist.
 *
 * The prerender has no query string, so the static HTML carries all 87 cards
 * and a crawler reads every one. Filters live in the query (shareable, and the
 * canonical stays the bare hub) and only hide cards in the browser.
 *
 * The filter panel is not sticky on purpose: a sticky panel under the fixed
 * nav would cover focused cards as you tab down, failing 2.4.11 on the very
 * page that explains it.
 */

const LEVELS = ["A", "AA", "AAA"] as const

interface Filters {
  q: string
  level: string
  principle: string
  role: string
  helps: string
  isNew: boolean
  auto: boolean
}

function readFilters(params: URLSearchParams): Filters {
  return {
    q: params.get("q") ?? "",
    level: params.get("level") ?? "",
    principle: params.get("principle") ?? "",
    role: params.get("role") ?? "",
    helps: params.get("helps") ?? "",
    isNew: params.get("new") === "1",
    auto: params.get("auto") === "1",
  }
}

/** Lowercase, accents removed: "contraste mínimo" finds "Contraste (Mínimo)". */
const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

function matches(c: Criterion, f: Filters): boolean {
  if (f.level && (c.removed || c.level !== f.level)) return false
  if (f.principle && c.principle !== f.principle) return false
  if (f.role && !c.roles.includes(f.role as Role)) return false
  if (f.helps && !c.affects.includes(f.helps as Disability)) return false
  if (f.isNew && c.since !== "2.2") return false
  if (f.auto && !designAuditChecks(c)) return false
  if (f.q) {
    const haystack = normalize(
      [c.id, c.copy?.title, c.copy?.summary, c.slug.replace(/-/g, " ")].filter(Boolean).join(" "),
    )
    return normalize(f.q)
      .split(/\s+/)
      .filter(Boolean)
      .every((word) => haystack.includes(word))
  }
  return true
}

export default function WcagHub() {
  const locale = useLocale()
  const t = useMessages().wcag
  const all = useMemo(() => getCriteria(locale), [locale])
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const shown = all.filter((c) => matches(c, filters))
  const audited = all.filter(designAuditChecks).length
  // Remounts the search field on "Clear filters": it keeps its own text while
  // typing, so a URL update that lags a keystroke never moves the cursor.
  const [searchKey, setSearchKey] = useState(0)

  usePageMeta({
    title: t.seoTitle,
    description: t.seoDescription,
    path: WCAG_HUB_PATH,
    schema: wcagHubSchema(
      locale,
      all.filter((c) => c.path && c.copy).map((c) => ({ name: `${c.id} ${c.copy!.title}`, enPath: c.path! })),
    ),
  })

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const filtered = Object.values(filters).some(Boolean)

  return (
    <>
      <SiteNav />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-28 sm:pt-32">
        <header className="max-w-2xl">
          <WcagBreadcrumb />
          <p className="mt-6 font-mono text-xs uppercase tracking-wide text-primary">{t.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.title}
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t.intro}</p>
        </header>

        <DesignAuditCallout
          id="design-audit-heading"
          heading={t.hubAuditHeading}
          className="mt-10"
          extra={
            !filters.auto && (
              <button
                type="button"
                onClick={() => setFilter("auto", "1")}
                className="rounded-sm text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t.hubAuditFilter(audited)}
              </button>
            )
          }
        >
          <p>{t.hubAuditText(audited)}</p>
          <p>{t.hubAuditNote}</p>
        </DesignAuditCallout>

        <section
          aria-label={t.filters}
          className="mt-10 rounded-xl border border-border bg-card p-4 sm:p-5"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-4">
              <TextFilter
                key={searchKey}
                label={t.search}
                placeholder={t.searchPlaceholder}
                // After "Clear filters" the URL is still catching up on this render,
                // so the remounted field starts empty instead of reading it.
                value={searchKey === 0 ? filters.q : ""}
                onChange={(v) => setFilter("q", v)}
              />
            </div>
            <SelectFilter label={t.level} value={filters.level} anyLabel={t.any} onChange={(v) => setFilter("level", v)}>
              {LEVELS.map((level) => (
                <NativeSelectOption key={level} value={level}>
                  {level}
                </NativeSelectOption>
              ))}
            </SelectFilter>
            <SelectFilter label={t.principle} value={filters.principle} anyLabel={t.any} onChange={(v) => setFilter("principle", v)}>
              {PRINCIPLES.map((p, i) => (
                <NativeSelectOption key={p} value={p}>
                  {i + 1}. {t.principles[p]}
                </NativeSelectOption>
              ))}
            </SelectFilter>
            <SelectFilter label={t.role} value={filters.role} anyLabel={t.any} onChange={(v) => setFilter("role", v)}>
              {ROLES.map((r) => (
                <NativeSelectOption key={r} value={r}>
                  {t.roles[r]}
                </NativeSelectOption>
              ))}
            </SelectFilter>
            <SelectFilter label={t.affects} value={filters.helps} anyLabel={t.any} onChange={(v) => setFilter("helps", v)}>
              {DISABILITIES.map((d) => (
                <NativeSelectOption key={d} value={d}>
                  {t.disabilities[d]}
                </NativeSelectOption>
              ))}
            </SelectFilter>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CheckFilter label={t.newIn22} checked={filters.isNew} onChange={(v) => setFilter("new", v ? "1" : "")} />
            <CheckFilter label={t.automatable} checked={filters.auto} onChange={(v) => setFilter("auto", v ? "1" : "")} />
            <p aria-live="polite" className="text-sm font-medium text-foreground sm:ml-auto">
              {t.results(shown.length, all.length)}
            </p>
            {filtered && (
              <Button type="button" variant="ghost" size="sm" onClick={() => {
                  setParams({}, { replace: true, preventScrollReset: true })
                  setSearchKey((k) => k + 1)
                }}>
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                {t.clearFilters}
              </Button>
            )}
          </div>
        </section>

        <ExportPanel shown={shown} filters={filters} />

        {shown.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">{t.noResults}</p>
        ) : (
          PRINCIPLES.map((principle, index) => (
            <PrincipleSection
              key={principle}
              principle={principle}
              number={index + 1}
              criteria={shown.filter((c) => c.principle === principle)}
            >
              {(group) =>
                group.map((c) => (
                  <CriterionCard key={c.id} criterion={c} />
                ))
              }
            </PrincipleSection>
          ))
        )}

        <p className="mt-20 max-w-2xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          {t.credit}{" "}
          <a
            href="https://www.w3.org/TR/WCAG22/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t.readSpec}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </p>
      </main>

      <SiteFooter />
    </>
  )
}

/** A principle (h2) and its guidelines (h3), each with its cards. */
function PrincipleSection({
  principle,
  number,
  criteria,
  children,
}: {
  principle: Principle
  number: number
  criteria: Criterion[]
  children: (group: Criterion[]) => ReactNode
}) {
  const t = useMessages().wcag
  if (criteria.length === 0) return null
  const headingId = `principle-${principle}`

  return (
    <section aria-labelledby={headingId} className="mt-16 scroll-mt-24">
      <h2 id={headingId} className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight text-foreground">
        <span className="font-mono text-primary">{number}</span>
        {t.principles[principle]}
      </h2>
      {GUIDELINES.filter((g) => g.startsWith(`${number}.`)).map((guideline) => {
        const group = criteria.filter((c) => c.guideline === guideline)
        if (group.length === 0) return null
        return (
          <div key={guideline} className="mt-8">
            <h3 className="flex items-baseline gap-2 text-base font-semibold text-foreground">
              <span className="font-mono text-sm text-muted-foreground">{guideline}</span>
              {t.guidelines[guideline]}
            </h3>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">{children(group)}</ul>
          </div>
        )
      })}
    </section>
  )
}

/**
 * The test steps of the criteria on screen, as a Markdown checklist to paste
 * into a ticket. The scope line names the active filters, so the pasted list
 * says what it covers.
 */
function ExportPanel({ shown, filters }: { shown: Criterion[]; filters: Filters }) {
  const t = useMessages().wcag
  const locale = useLocale()
  const [notice, setNotice] = useState("")
  const items = shown.filter((c) => !c.removed && c.copy)

  function scope(): string {
    const parts = [
      filters.level && t.levelName(filters.level),
      filters.principle && t.principles[filters.principle as Principle],
      filters.role && `${t.role}: ${t.roles[filters.role as Role]}`,
      filters.helps && `${t.affects}: ${t.disabilities[filters.helps as Disability]}`,
      filters.isNew && t.newIn22,
      filters.auto && t.automatable,
      filters.q && `${t.search}: "${filters.q}"`,
    ].filter(Boolean)
    return [parts.length ? parts.join(" · ") : t.exportAll, t.results(items.length, items.length)].join(" · ")
  }

  function markdown(): string {
    const date = new Date().toISOString().slice(0, 10)
    const hub = SITE_URL + localizePath(WCAG_HUB_PATH, locale)
    return toTestChecklist(
      t.exportTitle,
      t.exportNote(scope(), hub, date),
      items.map((c) => ({
        id: c.id,
        title: c.copy!.title,
        level: c.level,
        url: c.path ? SITE_URL + localizePath(c.path, locale) : c.w3cUrl,
        steps: c.copy!.test,
      })),
    )
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown())
      setNotice(t.copied)
    } catch {
      setNotice(t.copyFailed)
    }
  }

  return (
    <section aria-labelledby="export-heading" className="mt-4 rounded-xl border border-border p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="max-w-xl">
          <h2 id="export-heading" className="text-sm font-semibold text-foreground">
            {t.exportHeading}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.exportText(items.length)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" disabled={items.length === 0} onClick={copy}>
            <Copy data-icon="inline-start" aria-hidden="true" />
            {t.copyMarkdown}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={items.length === 0}
            onClick={() => download(`${t.exportFile}.md`, markdown(), "text/markdown;charset=utf-8")}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {t.downloadMarkdown}
          </Button>
        </div>
      </div>
      <p aria-live="polite" className={notice ? "mt-3 text-sm text-foreground" : "text-sm"}>
        {notice}
      </p>
    </section>
  )
}

const fieldClass =
  "mt-1.5 h-9 w-full rounded-lg border border-muted-foreground bg-background px-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function TextFilter({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}) {
  const id = useId()
  const [text, setText] = useState(value)
  return (
    <>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={text}
        placeholder={placeholder}
        onChange={(e) => {
          setText(e.target.value)
          onChange(e.target.value)
        }}
        className={`${fieldClass} placeholder:text-muted-foreground`}
      />
    </>
  )
}

function SelectFilter({
  label,
  value,
  anyLabel,
  onChange,
  children,
}: {
  label: string
  value: string
  anyLabel: string
  onChange: (value: string) => void
  children: ReactNode
}) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1.5 w-full">
        <NativeSelectOption value="">{anyLabel}</NativeSelectOption>
        {children}
      </NativeSelect>
    </div>
  )
}

function CheckFilter({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  const id = useId()
  return (
    <div className="flex items-center gap-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-5 cursor-pointer accent-primary"
      />
      <label htmlFor={id} className="cursor-pointer text-sm text-foreground">
        {label}
      </label>
    </div>
  )
}
