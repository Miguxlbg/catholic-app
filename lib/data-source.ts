import { supabase } from './supabase'
import { bibleBooks, bibleVersions, bibleVerses, catechismParagraphs, categories, objections } from './mock-data'
import type { Objection } from './types'

export const demoMode = !supabase

function normalizeObjection(row: any): Objection {
  const response = Array.isArray(row.responses) ? row.responses[0] : row.responses
  return {
    id: row.id, category_id: row.category_id, title: row.title, source: row.source,
    question_text: row.question_text, slug: row.slug, keywords: row.keywords ?? [],
    summary: response?.summary ?? 'Resposta em revisão editorial.',
    full_answer: response?.full_answer ? String(response.full_answer).split(/\n{2,}/).filter(Boolean) : ['Esta resposta ainda está em revisão editorial.'],
    bible_refs: (response?.response_bible_refs ?? row.response_bible_refs ?? []).sort((a: any, b: any) => a.sort_order - b.sort_order).map((ref: any) => ({ reference: ref.reference, note: ref.note })),
    catechism_refs: (response?.response_catechism_refs ?? row.response_catechism_refs ?? []).sort((a: any, b: any) => a.sort_order - b.sort_order).map((ref: any) => ({ number: ref.paragraph_number, note: ref.note })),
    historical_note: response?.historical_note ?? undefined,
  }
}

export async function getBibleBooks() {
  if (!supabase) return bibleBooks
  const { data, error } = await supabase.from('bible_books').select('*').order('testament').order('name')
  return error || !data?.length ? bibleBooks : data
}

export async function getBibleVersions() {
  if (!supabase) return bibleVersions
  const { data, error } = await supabase.from('bible_versions').select('*').order('id')
  return error || !data?.length ? bibleVersions : data
}

export async function getChapter(bookSlug: string, chapter: number) {
  const books = await getBibleBooks(); const versions = await getBibleVersions()
  const book = books.find((item) => item.slug === bookSlug)
  if (!book) return null
  if (!supabase) return { book, versions, verses: bibleVerses.filter((verse) => verse.book_id === book.id && verse.chapter === chapter), isDemo: true }
  const { data, error } = await supabase.from('bible_verses').select('*').eq('book_id', book.id).eq('chapter', chapter).order('verse')
  return { book, versions, verses: error || !data?.length ? bibleVerses.filter((verse) => verse.book_id === book.id && verse.chapter === chapter) : data, isDemo: error || !data?.length }
}

export async function getObjections() {
  if (!supabase) return objections
  const { data, error } = await supabase.from('objections').select('*, responses(*, response_bible_refs(*), response_catechism_refs(*))').order('id')
  return error || !data?.length ? objections : data.map(normalizeObjection)
}

export async function getObjection(slug: string) {
  const items = await getObjections()
  return items.find((item) => item.slug === slug)
}

export async function getCatechismParagraphs() {
  if (!supabase) return catechismParagraphs
  const { data, error } = await supabase.from('catechism_paragraphs').select('*').order('number').limit(100)
  return error || !data?.length ? catechismParagraphs : data
}

export async function getCatechismParagraph(number: number) {
  if (!supabase) return catechismParagraphs.find((item) => item.number === number)
  const { data, error } = await supabase.from('catechism_paragraphs').select('*').eq('number', number).maybeSingle()
  return error || !data ? catechismParagraphs.find((item) => item.number === number) : data
}

export { bibleBooks, bibleVersions, bibleVerses, catechismParagraphs, categories, objections }
