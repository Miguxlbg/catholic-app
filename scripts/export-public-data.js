#!/usr/bin/env node
/* Create a static download package from the public Supabase tables.
 * Metadata-only: npm run export:data
 * Include Bible/Catechism text only if you hold distribution rights:
 *   npm run export:data -- --include-text --confirm-rights
 */
const fs = require('node:fs')
const path = require('node:path')
const args = new Set(process.argv.slice(2)), includeText = args.has('--include-text')
if (includeText && !args.has('--confirm-rights')) throw new Error('Pass --confirm-rights only when you have rights to redistribute all included texts.')
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.')
async function all(table, columns = '*') {
  const rows = []; for (let start = 0; ; start += 1000) { const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${table}?select=${encodeURIComponent(columns)}&order=id.asc`, { headers:{ apikey:process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, Range:`${start}-${start + 999}` } }); if (!response.ok) throw new Error(`${table}: ${response.status} ${await response.text()}`); const page = await response.json(); rows.push(...page); if (page.length < 1000) return rows } }
async function main() {
  const [versions, books, categories, objections, responses, bibleRefs, catechismRefs] = await Promise.all([all('bible_versions'), all('bible_books'), all('categories'), all('objections'), all('responses'), all('response_bible_refs'), all('response_catechism_refs')])
  const bundle = { generated_at:new Date().toISOString(), license_notice:'This bundle may contain licensed material. Redistribute text only with rights from each rights holder.', versions, books, categories, objections, responses, response_bible_refs:bibleRefs, response_catechism_refs:catechismRefs }
  if (includeText) { bundle.bible_verses = await all('bible_verses'); bundle.catechism_paragraphs = await all('catechism_paragraphs') }
  const output = path.resolve('public/downloads/catholic-data-export.json'); fs.mkdirSync(path.dirname(output), { recursive:true }); fs.writeFileSync(output, JSON.stringify(bundle)); console.log(`Exported ${includeText ? 'metadata and texts' : 'metadata'} to ${output}`)
}
main().catch((error) => { console.error(error.message); process.exit(1) })
