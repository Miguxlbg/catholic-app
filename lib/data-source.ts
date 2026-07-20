import { supabase } from './supabase'
import { bibleBooks, bibleVersions, bibleVerses, catechismParagraphs, categories, objections } from './mock-data'

export const demoMode = !supabase

export async function getBibleBooks() {
  if (!supabase) return bibleBooks
  const { data, error } = await supabase.from('bible_books').select('*').order('testament').order('name')
  return error || !data?.length ? bibleBooks : data
}

export async function getObjections() {
  if (!supabase) return objections
  const { data, error } = await supabase.from('objections').select('*, responses(*), response_bible_refs(*), response_catechism_refs(*)')
  return error || !data?.length ? objections : objections // normalização de produção entra neste único adaptador
}

export async function getCatechismParagraphs() {
  if (!supabase) return catechismParagraphs
  const { data, error } = await supabase.from('catechism_paragraphs').select('*').order('number')
  return error || !data?.length ? catechismParagraphs : data
}

export { bibleBooks, bibleVersions, bibleVerses, catechismParagraphs, categories, objections }
