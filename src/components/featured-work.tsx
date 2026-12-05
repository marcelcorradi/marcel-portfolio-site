import { CaseCard, type CaseCardData } from "@/components/case-card"
import { designSystems, builtWithAI } from "@/content/case-cards"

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
  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-24 px-6 pt-12 sm:pt-20">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        Selected work
      </h2>

      <div className="mt-10 space-y-12">
        <Group label="Design Systems" cases={designSystems} />
        <Group label="Built with AI" cases={builtWithAI} />
      </div>
    </section>
  )
}
