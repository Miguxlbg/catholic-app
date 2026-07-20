import type { Metadata } from 'next'
import Link from 'next/link'
import { DemoNotice } from '@/components/DemoNotice'
import { PageHero } from '@/components/PageHero'
import { getBibleBooks } from '@/lib/data-source'

export const metadata: Metadata = { title: 'Bíblia' }
export default async function BiblePage() {
  const books = await getBibleBooks()
  return <><PageHero eyebrow="ESCRITURA" title="Bíblia comparada" text="Navegue pelos livros e identifique com clareza os deuterocanônicos presentes no cânon católico."/><section className="content-section"><div className="container"><DemoNotice/><div className="book-groups">{(['AT','NT'] as const).map((testament) => <section className="panel" key={testament}><p className="eyebrow">{testament === 'AT' ? 'ANTIGA ALIANÇA' : 'NOVA ALIANÇA'}</p><h2>{testament === 'AT' ? 'Antigo Testamento' : 'Novo Testamento'}</h2><div className="book-list">{books.filter((book) => book.testament === testament).map((book) => <Link className="book-link" key={book.id} href={`/biblia/cat-demo/${book.slug}/1`}><span>{book.name}</span>{book.is_deuterocanonical && <span className="badge">Deuterocanônico</span>}</Link>)}</div></section>)}</div></div></section></>
}
