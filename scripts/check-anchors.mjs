/**
 * Verify a case's visual anchors still match its Markdown, in both languages.
 *
 *   node scripts/check-anchors.mjs <slug>
 *   node scripts/check-anchors.mjs            # every registered case
 *
 * Visuals attach to sentences via `splitByAnchors` in CasePage. When an anchor
 * no longer appears in the prose verbatim, the figure is dropped with no error
 * and no build failure, so a typo or a reworded sentence silently ships a case
 * with missing images. This is the check that turns that into a loud one.
 *
 * Anchors are written `anchor: tr("English sentence", "Frase em português")`
 * (src/content/case-visuals/types.ts): the first is checked against
 * src/content/cases/<slug>.md, the second against cases/pt/<slug>.md. A plain
 * `anchor: "..."` is checked against both.
 *
 * Exits non-zero when any anchor misses, so it can gate a commit. The build
 * runs it too (package.json).
 */
import { readFileSync, readdirSync, existsSync } from "fs"
import path from "path"

const root = path.resolve(import.meta.dirname, "..")
const casesDir = path.join(root, "src/content/cases")
const ptDir = path.join(casesDir, "pt")
const visualsDir = path.join(root, "src/content/case-visuals")

const STRING = String.raw`"((?:[^"\\]|\\.)+)"`
const unescape = (s) => s.replace(/\\"/g, '"').replace(/\\\\/g, "\\")

/** Anchors are string literals, and some carry escaped quotes or Markdown. */
function readAnchors(tsx) {
  const pairs = [
    ...tsx.matchAll(new RegExp(String.raw`anchor:\s*tr\(\s*${STRING}\s*,\s*${STRING}\s*,?\s*\)`, "g")),
  ].map((m) => ({ en: unescape(m[1]), pt: unescape(m[2]) }))
  const plain = [...tsx.matchAll(new RegExp(String.raw`anchor:\s*\n?\s*${STRING}`, "g"))].map(
    (m) => ({ en: unescape(m[1]), pt: unescape(m[1]) }),
  )
  return [...pairs, ...plain]
}

function checkCase(slug) {
  const mdPath = path.join(casesDir, `${slug}.md`)
  const ptPath = path.join(ptDir, `${slug}.md`)
  const tsxPath = path.join(visualsDir, `${slug}.tsx`)

  // A case with no visuals file renders as prose, which is a valid state.
  if (!existsSync(tsxPath)) return { slug, skipped: true, missing: [] }
  if (!existsSync(mdPath)) return { slug, skipped: false, missing: ["en: <no markdown>"] }

  const md = readFileSync(mdPath, "utf8")
  const ptMd = existsSync(ptPath) ? readFileSync(ptPath, "utf8") : null
  const anchors = readAnchors(readFileSync(tsxPath, "utf8"))

  const missing = [
    ...anchors.filter((a) => !md.includes(a.en)).map((a) => `en: ${a.en}`),
    ...(ptMd === null
      ? anchors.length
        ? ["pt: <no cases/pt markdown>"]
        : []
      : anchors.filter((a) => !ptMd.includes(a.pt)).map((a) => `pt: ${a.pt}`)),
  ]
  return { slug, skipped: false, total: anchors.length, missing }
}

const arg = process.argv[2]
const slugs = arg
  ? [arg.replace(/\.(md|tsx)$/, "")]
  : readdirSync(casesDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.replace(/\.md$/, ""))

let failed = 0
for (const slug of slugs) {
  const r = checkCase(slug)
  if (r.skipped) {
    console.log(`  --    ${slug} (prose only)`)
    continue
  }
  if (r.missing.length === 0) {
    console.log(`  OK    ${slug} (${r.total} anchors, en + pt)`)
    continue
  }
  failed += r.missing.length
  console.log(`  FAIL  ${slug}`)
  for (const a of r.missing) console.log(`          ${JSON.stringify(a.slice(0, 76))}`)
}

console.log(
  failed === 0 ? "\nAll anchors match." : `\n${failed} anchor(s) no longer match the prose.`
)
process.exit(failed === 0 ? 0 : 1)
