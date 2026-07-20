export type BibleVersion = { id: number; code: string; name: string; tradition: 'catholic' | 'protestant'; includes_deuterocanonicals: boolean }
export type BibleBook = { id: number; name: string; slug: string; testament: 'AT' | 'NT'; is_deuterocanonical: boolean; chapters: number }
export type BibleVerse = { version_id: number; book_id: number; chapter: number; verse: number; text: string }
export type CatechismParagraph = { number: number; part: string; section: string; text: string }
export type Category = { id: number; name: string; slug: string }
export type BibleRef = { reference: string; note: string }
export type CatechismRef = { number: number; note: string }
export type Objection = {
  id: number
  category_id: number
  title: string
  source: string
  question_text: string
  slug: string
  summary: string
  full_answer: string[]
  bible_refs: BibleRef[]
  catechism_refs: CatechismRef[]
  historical_note?: string
  keywords: string[]
}
export type DebateResult = { score: number; strengths: string[]; improvements: string[]; model: 'local' | 'gemini' }
