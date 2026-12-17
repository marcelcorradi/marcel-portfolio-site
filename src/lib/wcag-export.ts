/**
 * The hub's export: the test steps of the criteria on screen, as a Markdown
 * checklist to paste into a ticket or a review doc. Nothing is stored on the
 * site; the checking happens where the work is tracked (decided 2026-12-17,
 * after a pass / fail mark per criterion proved meaningless: one criterion
 * covers many elements across an interface).
 */

export interface TestChecklistItem {
  id: string
  title: string
  level: string
  url: string
  steps: string[]
}

export function toTestChecklist(title: string, note: string, items: TestChecklistItem[]): string {
  const out = [`# ${title}`, "", note, ""]
  for (const item of items) {
    out.push(`## ${item.id} ${item.title} (${item.level})`, "", item.url, "")
    for (const step of item.steps) out.push(`- [ ] ${step}`)
    out.push("")
  }
  return out.join("\n")
}

/** Saves text as a file through a temporary link. Browser only. */
export function download(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.append(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
