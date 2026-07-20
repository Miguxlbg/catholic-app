import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DemoNotice } from '@/components/DemoNotice'
import { bibleBooks, bibleVerses } from '@/lib/mock-data'

export const metadata: Metadata = { title: 'Leitor bíblico comparado' }
export default async function ReaderPage({ params }: { params: Promise<{ versao: string; livro: string; capitulo: string }> }) {
  const { livro, capitulo } = await params
  const book = bibleBooks.find((item) => item.slug === livro)
  const chapter = Number(capitulo)
  if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) notFound()
  const catholic = bibleVerses.filter((v) => v.book_id === book.id && v.chapter === chapter && v.version_id === 1)
  const protestant = bibleVerses.filter((v) => v.book_id === book.id && v.chapter === chapter && v.version_id === 2)
  const placeholder = (versionId: number) => Array.from({ length: 4 }, (_, i) => ({ version_id: versionId, book_id: book.id, chapter, verse: i + 1, text: `[Paráfrase demonstrativa ${i + 1}] Conteúdo autoral reservado para exercitar a leitura comparada deste capítulo.` }))
  const catholicVerses = catholic.length ? catholic : placeholder(1)
  const protestantVerses = protestant.length ? protestant : placeholder(2)
  const previous = Math.max(1, chapter - 1), next = Math.min(book.chapters, chapter + 1)
  return <section className="content-section"><div className="container"><p className="eyebrow">LEITOR COMPARADO</p><div className="reader-toolbar"><h1 style={{fontFamily:'var(--font-fraunces)',fontSize:'42px',margin:0}}>{book.name} {chapter}</h1><div className="filter-bar" style={{margin:0}}><Link href={`/biblia/cat-demo/${book.slug}/${previous}`}><ChevronLeft size={15}/> Anterior</Link><Link href="/biblia">Livros</Link><Link href={`/biblia/cat-demo/${book.slug}/${next}`}>Próximo <ChevronRight size={15}/></Link></div></div><DemoNotice/><div className="reader-grid"><section className="reader-column"><p className="eyebrow">TRADIÇÃO CATÓLICA</p><h2>Tradução Católica — Demo</h2>{catholicVerses.map((v) => <p className="verse" key={v.verse}><sup>{v.verse}</sup><span>{v.text}</span></p>)}</section><section className="reader-column"><p className="eyebrow">TRADIÇÃO PROTESTANTE</p><h2>Tradução Protestante — Demo</h2>{book.is_deuterocanonical ? <div className="empty-canon"><h3>Livro ausente neste cânon</h3><p>{book.name} é deuterocanônico e não integra o cânon protestante apresentado nesta comparação.</p></div> : protestantVerses.map((v) => <p className="verse" key={v.verse}><sup>{v.verse}</sup><span>{v.text}</span></p>)}</section></div></div></section>
}
