#!/usr/bin/env node
/* Import a licensed CIC PDF after local editorial review.
 * Requires pdftotext (Poppler) and SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY.
 * Usage: node scripts/import-catechism.js --input=/path/to/CIC.pdf
 */
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
const args = Object.fromEntries(process.argv.slice(2).map((arg) => { const [k,...v] = arg.replace(/^--/, '').split('='); return [k, v.join('=') || true] }))
if (!args.input) throw new Error('Missing --input=/path/to/CIC.pdf')
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.')
const input = path.resolve(args.input), output = `${input}.txt`
execFileSync('pdftotext', ['-layout', input, output], { stdio:'inherit' })
const raw = fs.readFileSync(output, 'utf8').replace(/\r/g, '')
const headings = raw.split('\n')
let part = 'Catecismo da Igreja Católica', section = 'Texto importado'
const rows = []
for (let index = 0; index < headings.length; index++) {
  const line = headings[index].trim()
  if (/^(PRIMEIRA|SEGUNDA|TERCEIRA|QUARTA) PARTE\b/i.test(line)) part = line
  else if (/^(SEÇÃO|CAPÍTULO|ARTIGO)\b/i.test(line)) section = line
  const match = line.match(/^(\d{1,4})\s+(.+)$/)
  if (!match) continue
  const number = Number(match[1])
  if (number < 1 || number > 2865) continue
  const text = [match[2]]
  while (++index < headings.length) {
    const next = headings[index].trim()
    if (/^\d{1,4}\s+/.test(next) || /^(PRIMEIRA|SEGUNDA|TERCEIRA|QUARTA) PARTE\b/i.test(next)) { index--; break }
    if (next && !/^\d+$/.test(next)) text.push(next)
  }
  rows.push({ number, part, section, text:text.join(' ').replace(/\s+/g, ' ').trim() })
}
const unique = [...new Map(rows.map((row) => [row.number, row])).values()]
if (unique.length < 2800) throw new Error(`Only ${unique.length} paragraphs parsed. Do not import; inspect the PDF layout/parser first.`)
async function upload(chunk) {
  const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/catechism_paragraphs?on_conflict=number`, { method:'POST', headers:{ apikey:process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type':'application/json', Prefer:'resolution=merge-duplicates,return=minimal' }, body:JSON.stringify(chunk) })
  if (!response.ok) throw new Error(`Supabase import failed: ${response.status} ${await response.text()}`)
}
;(async () => { for (let index=0; index<unique.length; index+=250) await upload(unique.slice(index,index+250)); console.log(`Imported ${unique.length} paragraphs. Sample 20 paragraph numbers for PDF review:`, unique.sort(() => Math.random() - .5).slice(0,20).map((row) => row.number).join(', ')) })().catch((error) => { console.error(error.message); process.exit(1) })
