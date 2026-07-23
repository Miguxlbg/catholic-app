#!/usr/bin/env node
/* Import a Portuguese Bible JSON into Supabase.
 * Works with fidalgobr/bibliaAveMariaJSON and thiagobodruk/biblia ACF JSON.
 * Examples:
 *   npm run import:acf
 *   npm run import:ave-maria
 *   node scripts/import-bible.js --url=https://example.org/file.json --code=acf --name="Almeida Corrigida Fiel" --tradition=protestant
 */
const fs = require('node:fs')
const path = require('node:path')
const args = Object.fromEntries(process.argv.slice(2).map((arg) => { const [key, ...rest] = arg.replace(/^--/, '').split('='); return [key, rest.join('=') || true] }))
for (const key of ['code', 'name', 'tradition']) if (!args[key]) throw new Error(`Missing --${key}`)
if (!args.input && !args.url) throw new Error('Provide --input=/path/file.json or --url=https://...')
if (!['catholic', 'protestant'].includes(args.tradition)) throw new Error('--tradition must be catholic or protestant')
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY; never expose the service role key to the browser.')

const names = { gn:'Gênesis', ex:'Êxodo', lv:'Levítico', nm:'Números', dt:'Deuteronômio', js:'Josué', jz:'Juízes', rt:'Rute', '1sm':'1 Samuel', '2sm':'2 Samuel', '1rs':'1 Reis', '2rs':'2 Reis', '1cr':'1 Crônicas', '2cr':'2 Crônicas', ed:'Esdras', ne:'Neemias', et:'Ester', job:'Jó', sl:'Salmos', pv:'Provérbios', ec:'Eclesiastes', ct:'Cântico dos Cânticos', is:'Isaías', jr:'Jeremias', lm:'Lamentações', ez:'Ezequiel', dn:'Daniel', os:'Oseias', jl:'Joel', am:'Amós', ob:'Obadias', jn:'Jonas', mq:'Miqueias', na:'Naum', hc:'Habacuque', sf:'Sofonias', ag:'Ageu', zc:'Zacarias', ml:'Malaquias', mt:'Mateus', mc:'Marcos', lc:'Lucas', jo:'João', atos:'Atos', rm:'Romanos', '1co':'1 Coríntios', '2co':'2 Coríntios', gl:'Gálatas', ef:'Efésios', fp:'Filipenses', cl:'Colossenses', '1ts':'1 Tessalonicenses', '2ts':'2 Tessalonicenses', '1tm':'1 Timóteo', '2tm':'2 Timóteo', tt:'Tito', fm:'Filemom', hb:'Hebreus', tg:'Tiago', '1pe':'1 Pedro', '2pe':'2 Pedro', '1jo':'1 João', '2jo':'2 João', '3jo':'3 João', jd:'Judas', ap:'Apocalipse' }
const deuterocanonical = new Set(['tobias','judite','1-macabeus','2-macabeus','sabedoria','eclesiastico','siracida','baruc'])
const slugify = (value) => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const bookName = (book) => book.name || book.nome || book.book || book.title || names[book.abbrev] || names[book.abbrev?.pt] || book.abbrev?.pt || book.abbrev
const chaptersOf = (book) => book.chapters || book.capitulos || book.chapter || book.verses || []
const verseText = (verse) => typeof verse === 'string' ? verse : verse.text || verse.texto || verse.verse || verse.content
const verseNumber = (verse, fallback) => typeof verse === 'string' ? fallback : Number(verse.number || verse.numero || verse.verse || fallback)
const booksFrom = (raw) => Array.isArray(raw) ? raw : raw.books || raw.livros || raw.data || raw.bible || [...(raw.antigoTestamento || []), ...(raw.novoTestamento || [])]
async function request(route, method, body) {
  const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${route}`, { method, headers: { apikey:process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization:`Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type':'application/json', Prefer:'resolution=merge-duplicates,return=representation' }, body:body ? JSON.stringify(body) : undefined })
  if (!response.ok) throw new Error(`${method} ${route}: ${response.status} ${await response.text()}`)
  const text = await response.text(); return text ? JSON.parse(text) : []
}
async function load() { if (args.url) { const response = await fetch(args.url); if (!response.ok) throw new Error(`Download failed: ${response.status}`); return response.json() } return JSON.parse(fs.readFileSync(path.resolve(args.input), 'utf8')) }
async function main() {
  const raw = await load(), books = booksFrom(raw)
  if (!Array.isArray(books) || !books.length) throw new Error('No books found. Check the input JSON shape.')
  const [version] = await request('bible_versions?on_conflict=code', 'POST', [{ code:args.code, name:args.name, tradition:args.tradition, includes_deuterocanonicals:args.tradition === 'catholic' }])
  let count = 0
  for (const rawBook of books) {
    const name = bookName(rawBook), slug = slugify(name), chapters = chaptersOf(rawBook)
    if (!name || !Array.isArray(chapters) || !chapters.length) { console.warn('Skipping unrecognized book', rawBook.abbrev || rawBook.nome); continue }
    const testament = /^(mateus|marcos|lucas|joao|atos|romanos|1-corintios|2-corintios|galatas|efesios|filipenses|colossenses|1-tessalonicenses|2-tessalonicenses|1-timoteo|2-timoteo|tito|filemom|hebreus|tiago|1-pedro|2-pedro|1-joao|2-joao|3-joao|judas|apocalipse)$/.test(slug) ? 'NT' : 'AT'
    const [book] = await request('bible_books?on_conflict=slug', 'POST', [{ name, slug, testament, chapters:chapters.length, is_deuterocanonical:deuterocanonical.has(slug) }])
    const rows = []; chapters.forEach((chapter, chapterIndex) => { const verses = Array.isArray(chapter) ? chapter : chapter.verses || chapter.versiculos || []; verses.forEach((verse, index) => { const text = verseText(verse); if (text) rows.push({ version_id:version.id, book_id:book.id, chapter:chapterIndex + 1, verse:verseNumber(verse, index + 1), text:String(text).trim() }) }) })
    for (let index = 0; index < rows.length; index += 500) await request('bible_verses?on_conflict=version_id,book_id,chapter,verse', 'POST', rows.slice(index, index + 500))
    count += rows.length; console.log(`${name}: ${rows.length} verses`)
  }
  console.log(`Imported ${count} verses into ${args.code}.`)
}
main().catch((error) => { console.error(error.message); process.exit(1) })
