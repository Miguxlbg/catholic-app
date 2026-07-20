'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { bibleBooks, bibleVerses, featuredComparisons } from '@/lib/mock-data'

export function BibleComparison() {
  const [index, setIndex] = useState(0)
  const current = featuredComparisons[index]
  const book = bibleBooks.find((item) => item.slug === current.book)!
  const catholic = bibleVerses.find((v) => v.book_id === book.id && v.chapter === current.chapter && v.verse === current.verse && v.version_id === 1)
  const protestant = bibleVerses.find((v) => v.book_id === book.id && v.chapter === current.chapter && v.verse === current.verse && v.version_id === 2)
  const move = (step: number) => setIndex((index + step + featuredComparisons.length) % featuredComparisons.length)
  return <article className="comparison-card reveal">
    <header className="comparison-head"><div><p className="eyebrow">Bíblia comparada</p><h3>{current.label}</h3></div><div className="comparison-nav"><button onClick={() => move(-1)} aria-label="Versículo anterior"><ChevronLeft/></button><span>{index + 1} / {featuredComparisons.length}</span><button onClick={() => move(1)} aria-label="Próximo versículo"><ChevronRight/></button></div></header>
    <div className="comparison-columns">
      <section><span className="tradition catholic">Cânon católico</span><p>{catholic?.text}</p></section>
      <section><span className="tradition protestant">Cânon protestante</span><p>{protestant?.text}</p></section>
    </div>
    <footer><span>Textos autorais de demonstração</span><Link href={`/biblia/cat-demo/${current.book}/${current.chapter}`}>Abrir leitor completo →</Link></footer>
  </article>
}
