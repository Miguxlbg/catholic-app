import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Quote } from 'lucide-react'
import { categories, objections } from '@/lib/mock-data'

export async function generateStaticParams() { return objections.map((item) => ({ slug: item.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const item = objections.find((o) => o.slug === slug); return { title: item?.title ?? 'Resposta apologética' } }
export default async function ObjectionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, item = objections.find((o) => o.slug === slug)
  if (!item) notFound()
  const category = categories.find((c) => c.id === item.category_id)
  return <><section className="page-hero"><div className="container"><p className="eyebrow">{category?.name}</p><h1>{item.title}</h1><p className="page-lead">{item.summary}</p></div></section><section className="content-section"><div className="container detail-layout"><article className="prose"><p className="eyebrow">A OBJEÇÃO, COMO VOCÊ A OUVIRIA</p><blockquote className="detail-question"><Quote size={22}/> “{item.question_text}”</blockquote><h2>Resposta curta</h2><p>{item.summary}</p><h2>Resposta completa</h2>{item.full_answer.map((paragraph, i) => <p key={i}>{paragraph}</p>)}<h2>Base bíblica</h2><div className="reference-list">{item.bible_refs.map((ref) => <article key={ref.reference}><strong>{ref.reference}</strong><span>{ref.note}</span></article>)}</div><h2>Catecismo</h2><div className="reference-list">{item.catechism_refs.map((ref) => <article key={ref.number}><strong>§ {ref.number}</strong><span>{ref.note}</span></article>)}</div>{item.historical_note && <><h2>Reforço histórico</h2><p>{item.historical_note}</p></>}</article><aside className="side-panel"><p className="eyebrow light">PRATIQUE ESTA RESPOSTA</p><h3>Consegue explicar sem consultar?</h3><p>Leve esta objeção ao simulador e receba um diagnóstico da sua argumentação.</p><Link href={`/treino?objecao=${item.slug}`} className="button light-button">Treinar agora <ArrowRight size={16}/></Link></aside></div></section></>
}
