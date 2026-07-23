import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DemoNotice } from '@/components/DemoNotice'
import { SaveReadingProgress } from '@/components/SaveReadingProgress'
import { getChapter } from '@/lib/data-source'

export const metadata: Metadata = { title: 'Leitor bíblico comparado' }
export default async function ReaderPage({ params }: { params: Promise<{ versao: string; livro: string; capitulo: string }> }) {
  const { versao, livro, capitulo } = await params; const chapter = Number(capitulo); const source = await getChapter(livro, chapter)
  if (!source || !Number.isInteger(chapter) || chapter < 1 || chapter > source.book.chapters) notFound()
  const catholicVersion = source.versions.find((version) => version.tradition === 'catholic')
  const protestantVersion = source.versions.find((version) => version.tradition === 'protestant')
  if (!catholicVersion || !protestantVersion) notFound()
  const byVersion = (versionId: number) => source.verses.filter((verse) => verse.version_id === versionId).sort((a, b) => a.verse - b.verse)
  const catholicVerses = byVersion(catholicVersion.id), protestantVerses = byVersion(protestantVersion.id)
  const previous = Math.max(1, chapter - 1), next = Math.min(source.book.chapters, chapter + 1)
  const readerVersion = source.versions.some((version) => version.code === versao) ? versao : catholicVersion.code
  return <section className="content-section"><div className="container"><p className="eyebrow">LEITOR COMPARADO</p><div className="reader-toolbar"><h1 style={{fontFamily:'var(--font-fraunces)',fontSize:'42px',margin:0}}>{source.book.name} {chapter}</h1><div className="filter-bar" style={{margin:0}}><Link href={`/biblia/${readerVersion}/${source.book.slug}/${previous}`}><ChevronLeft size={15}/> Anterior</Link><Link href="/biblia">Livros</Link><Link href={`/biblia/${readerVersion}/${source.book.slug}/${next}`}>Próximo <ChevronRight size={15}/></Link></div></div>{source.isDemo && <DemoNotice/>}{!source.isDemo && <div className="demo-notice">Ave Maria é exibida somente para uso demonstrativo/pessoal; obtenha autorização antes de qualquer publicação comercial.</div>}<SaveReadingProgress versionId={catholicVersion.id} bookId={source.book.id} chapter={chapter} lastVerse={catholicVerses.at(-1)?.verse}/><div className="reader-grid"><section className="reader-column"><p className="eyebrow">TRADIÇÃO CATÓLICA</p><h2>{catholicVersion.name}</h2>{catholicVerses.map((verse) => <p className="verse" key={verse.verse}><sup>{verse.verse}</sup><span>{verse.text}</span></p>)}{!catholicVerses.length && <div className="empty-canon"><p>Este capítulo ainda não foi importado.</p></div>}</section><section className="reader-column"><p className="eyebrow">TRADIÇÃO PROTESTANTE</p><h2>{protestantVersion.name}</h2>{source.book.is_deuterocanonical ? <div className="empty-canon"><h3>Livro ausente neste cânon</h3><p>{source.book.name} é deuterocanônico e não integra o cânon protestante apresentado nesta comparação.</p></div> : protestantVerses.map((verse) => <p className="verse" key={verse.verse}><sup>{verse.verse}</sup><span>{verse.text}</span></p>)}{!source.book.is_deuterocanonical && !protestantVerses.length && <div className="empty-canon"><p>Este capítulo ainda não foi importado nesta versão.</p></div>}</section></div></div></section>
}
