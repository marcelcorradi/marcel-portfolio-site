import { CaseCard, type CaseCardData } from "@/components/case-card"
import { getCaseCards } from "@/content/case-cards"
import { useLocale } from "@/i18n/locale"
import { useMessages } from "@/i18n/messages"

function Group({ label, cases }: { label: string; cases: CaseCardData[] }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c) => (
          <CaseCard key={c.slug} {...c} />
        ))}
      </div>
    </div>
  )
}

export function FeaturedWork() {
  const { designSystems, builtWithAI } = getCaseCards(useLocale())
  const t = useMessages().work
  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-24 px-6 pt-12 sm:pt-20">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {t.heading}
      </h2>

      <div className="mt-10 space-y-12">
        <Group label={t.designSystems} cases={designSystems} />
        <Group label={t.builtWithAI} cases={builtWithAI} />
      </div>
    </section>
  )
}
