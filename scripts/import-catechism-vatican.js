#!/usr/bin/env node
/* Import the Portuguese Catechism from the official Holy See website.
 * Source index: https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html
 * Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run import:catechism:vatican -- --accept-vatican-terms
 * Test parsing only: npm run import:catechism:vatican -- --dry-run
 * An incomplete extraction is never uploaded unless an editor explicitly adds --allow-incomplete.
 *
 * The script stores source text in Supabase only; it never commits a copy to this repository.
 * Review current Vatican terms and local publication rights before use.
 */
const args = new Set(process.argv.slice(2))
const indexUrl = 'https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html'
const base = 'https://www.vatican.va/archive/cathechism_po/index_new/'
const decode = (value) => value.replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&laquo;/gi, '«').replace(/&raquo;/gi, '»').replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal))).replace(/&([a-z]+);/gi, (_, name) => ({ aacute:'á', agrave:'à', acirc:'â', atilde:'ã', auml:'ä', ccedil:'ç', eacute:'é', ecirc:'ê', iacute:'í', oacute:'ó', ocirc:'ô', otilde:'õ', uacute:'ú', uuml:'ü', nbsp:' ' }[name.toLowerCase()] || ' '))
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<br\s*\/?\s*>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
const partFor = (html) => { const plain = text(html); const match = plain.match(/(PRIMEIRA|SEGUNDA|TERCEIRA|QUARTA) PARTE[^\d]{0,140}/i); return match ? match[0].replace(/\s+/g, ' ').trim() : 'Catecismo da Igreja Católica' }
const sectionFor = (html) => { const plain = text(html); const match = plain.match(/(PRIMEIRA|SEGUNDA) SEC[ÇC][AÃ]O[^\d]{0,140}/i); return match ? match[0].replace(/\s+/g, ' ').trim() : 'Texto oficial da Santa Sé' }
async function fetchHtml(url) { const response = await fetch(url); if (!response.ok) throw new Error(`Failed ${response.status}: ${url}`); return response.text() }
function pagesFrom(html) { const links = [...html.matchAll(/href=["']([^"']+)["']/gi)].map((match) => match[1]); return [...new Set(links.filter((href) => /(?:prologo|p\d)[^"'#]*_po\.html/i.test(href)).map((href) => new URL(href, base).toString()))] }
function paragraphsFrom(html) {
  const part = partFor(html), section = sectionFor(html), rows = [], add = (number, value) => { const textValue = text(value).replace(/^\.\s*/, ''); if (number >= 1 && number <= 2865 && textValue.length > 20) rows.push({ number, part, section, text:textValue }) }
  for (const match of html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) { const value = text(match[1]); const paragraph = value.match(/^(\d{1,4})(?:\s*\.\s*|\s+)(.+)/); if (paragraph) add(Number(paragraph[1]), paragraph[2]) }
  // Some Vatican pages place numbered paragraphs directly after a closing </p>, with mixed inline tags.
  const seen = new Set(rows.map((row) => row.number))
  for (const match of html.matchAll(/<b[^>]*>(?:\s|&nbsp;|<[^>]+>)*(\d{1,4})(?:\s|&nbsp;|<[^>]+>)*\.?(?:\s|&nbsp;|<[^>]+>)*<\/b>([\s\S]*?)(?=<p\b[^>]*>\s*<b|<b[^>]*>(?:\s|&nbsp;|<[^>]+>)*\d{1,4}|<\/font>)/gi)) { const number = Number(match[1]); if (!seen.has(number)) add(number, match[2]) }
  return rows
}
async function upload(rows) { for (let index = 0; index < rows.length; index += 250) { const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/catechism_paragraphs?on_conflict=number`, { method:'POST', headers:{ apikey:process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type':'application/json', Prefer:'resolution=merge-duplicates,return=minimal' }, body:JSON.stringify(rows.slice(index, index + 250)) }); if (!response.ok) throw new Error(`Supabase upload failed: ${response.status} ${await response.text()}`) } }
async function main() {
  if (!args.has('--dry-run') && !args.has('--accept-vatican-terms')) throw new Error('Pass --accept-vatican-terms after reviewing the source, or use --dry-run.')
  if (!args.has('--dry-run') && (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.')
  const index = await fetchHtml(indexUrl), pages = pagesFrom(index); if (pages.length < 15) throw new Error(`Only ${pages.length} content pages found; stop and inspect the Vatican index.`)
  const rows = new Map(); for (const page of pages) { const html = await fetchHtml(page); for (const row of paragraphsFrom(html)) rows.set(row.number, row); console.log(`Parsed ${rows.size} paragraphs`) }
  const values = [...rows.values()].sort((a, b) => a.number - b.number), missing = Array.from({ length:2865 }, (_, index) => index + 1).filter((number) => !rows.has(number)); if (values.length < 2800 || !rows.has(1) || !rows.has(2865)) throw new Error(`Parsed ${values.length} paragraphs; missing ${missing.length} (${missing.slice(0, 80).join(', ')}). Nothing uploaded.`)
  if (args.has('--dry-run')) return console.log(`Dry run successful: ${values.length} paragraphs from ${pages.length} Vatican pages; ${missing.length} numbers not represented as body paragraphs (${missing.join(', ') || 'none'}).`)
  if (missing.length && !args.has('--allow-incomplete')) {
    throw new Error(`Refusing to upload incomplete Catechism extraction. Missing: ${missing.join(', ')}. Review the official source or pass --allow-incomplete only after editorial approval.`)
  }
  await upload(values); console.log(`Imported ${values.length} official Portuguese Catechism paragraphs from Vatican pages.${missing.length ? ` Missing approved exceptions: ${missing.join(', ')}.` : ''}`)
}
main().catch((error) => { console.error(error.message); process.exit(1) })
