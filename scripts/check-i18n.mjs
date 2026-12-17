/**
 * Keep the Portuguese site in step with the English one.
 *
 *   node scripts/check-i18n.mjs                 # check (the build runs this)
 *   node scripts/check-i18n.mjs --stamp         # record every source as translated
 *   node scripts/check-i18n.mjs --stamp <file>  # record one file (repeatable)
 *
 * English is the source (decided 2026-12-05). Every file that holds English
 * words the visitor reads is listed below, and scripts/i18n-sources.json keeps
 * the hash of each one as it was when its Portuguese was last brought up to
 * date. When an English file changes, its hash no longer matches, and this
 * fails until the Portuguese is updated and the file restamped. So a page can
 * never drift into one language saying something the other does not.
 *
 * Also fails when a case has no Portuguese twin (src/content/cases/pt/), when
 * a twin has no English case, and when two Portuguese slugs collide.
 *
 * The rule, in the skills: an English change ships with its Portuguese in the
 * same commit. Stamp only after the Portuguese really says the same thing.
 */
import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const manifestPath = path.join(root, "scripts/i18n-sources.json")
const rel = (p) => path.relative(root, p).split(path.sep).join("/")
const list = (dir, ext) =>
  readdirSync(path.join(root, dir))
    .filter((f) => f.endsWith(ext))
    .map((f) => `${dir}/${f}`)

/** Where the English lives, and where its Portuguese is. */
const SOURCES = [
  ...list("src/content/cases", ".md").map((f) => ({ file: f, pt: f.replace("/cases/", "/cases/pt/") })),
  { file: "src/content/services.ts", pt: "src/content/services.pt.ts" },
  { file: "src/content/case-cards.ts", pt: "src/content/case-cards.pt.ts" },
  { file: "src/content/tools.ts", pt: "src/content/tools.ts (toolsPt)" },
  { file: "src/i18n/messages/en.ts", pt: "src/i18n/messages/pt.ts" },
  // WCAG 2.2 reference (2026-12-17): one file per principle, same name in pt/.
  ...list("src/content/wcag/copy/en", ".ts").map((f) => ({ file: f, pt: f.replace("/en/", "/pt/") })),
  // Captions, alt text and anchors, both languages side by side.
  ...list("src/content/case-visuals", ".tsx").map((f) => ({ file: f, pt: `${f} (tr)` })),
]

const hash = (file) =>
  createHash("sha256")
    .update(readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n"))
    .digest("hex")
    .slice(0, 16)

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {}

// --stamp: record the current hashes, all of them or the files named.
const args = process.argv.slice(2)
if (args[0] === "--stamp") {
  const named = args.slice(1).map((f) => rel(path.resolve(root, f)))
  const targets = named.length ? SOURCES.filter((s) => named.includes(s.file)) : SOURCES
  if (named.length && targets.length !== named.length) {
    const known = new Set(SOURCES.map((s) => s.file))
    console.error(`Not a translated source: ${named.filter((f) => !known.has(f)).join(", ")}`)
    process.exit(1)
  }
  for (const { file } of targets) manifest[file] = hash(file)
  // Drop entries for sources that no longer exist.
  for (const file of Object.keys(manifest)) {
    if (!SOURCES.some((s) => s.file === file)) delete manifest[file]
  }
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(manifestPath, JSON.stringify(sorted, null, 2) + "\n")
  console.log(`check-i18n: stamped ${targets.length} source(s).`)
  process.exit(0)
}

const problems = []

// 1. Every source is translated as of its current version.
for (const { file, pt } of SOURCES) {
  if (!manifest[file]) problems.push(`${file}: never stamped. Translate it in ${pt}, then --stamp it.`)
  else if (manifest[file] !== hash(file))
    problems.push(`${file}: changed since its Portuguese was updated. Update ${pt}, then --stamp it.`)
}

// 2. Every case has a twin, and every twin has a case.
const enCases = list("src/content/cases", ".md").map((f) => path.basename(f))
const ptCases = existsSync(path.join(root, "src/content/cases/pt"))
  ? list("src/content/cases/pt", ".md").map((f) => path.basename(f))
  : []
for (const f of enCases) {
  if (!ptCases.includes(f)) problems.push(`src/content/cases/${f}: no Portuguese twin in cases/pt/${f}`)
}
for (const f of ptCases) {
  if (!enCases.includes(f)) problems.push(`src/content/cases/pt/${f}: no English case with that name`)
}

// 3. A twin carries its own title and summary: those are what the page shows.
for (const f of ptCases) {
  const raw = readFileSync(path.join(root, "src/content/cases/pt", f), "utf8")
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw)?.[1] ?? ""
  for (const field of ["title", "summary", "seoTitle", "seoDescription"]) {
    if (!new RegExp(`^${field}:`, "m").test(frontmatter))
      problems.push(`src/content/cases/pt/${f}: frontmatter has no ${field}`)
  }
}

// 4. Portuguese slugs are URLs: no two pages may share one.
const slugsTs = readFileSync(path.join(root, "src/i18n/slugs.ts"), "utf8")
for (const table of ["SERVICE_SLUG_PT", "CASE_SLUG_PT", "WCAG_SLUG_PT"]) {
  const body = new RegExp(`${table}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\}`).exec(slugsTs)?.[1] ?? ""
  const values = [...body.matchAll(/:\s*"([^"]+)"/g)].map((m) => m[1])
  const dupes = values.filter((v, i) => values.indexOf(v) !== i)
  if (dupes.length) problems.push(`src/i18n/slugs.ts: ${table} repeats ${dupes.join(", ")}`)
}

if (problems.length) {
  console.error(`check-i18n: the Portuguese site is out of step.\n  ${problems.join("\n  ")}`)
  process.exit(1)
}
console.log(`check-i18n: ${SOURCES.length} sources translated, ${ptCases.length} case twins.`)
