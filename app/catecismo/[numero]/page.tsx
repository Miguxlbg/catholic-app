import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { catechismParagraphs } from '@/lib/mock-data'

export async function generateStaticParams() { return catechismParagraphs.map((item) => ({ numero: String(item.number) })) }
export async function generateMetadata({ params }: { params: Promise<{ numero: string }> }): Promise<Metadata> { const { numero } = await params; return { title: `Catecismo § ${numero}` } }
export default async function CatechismDetail({ params }: { params: Promise<{ numero: string }> }) {
  const { numero } = await params, item = catechismParagraphs.find((p) => p.number === Number(numero)); if (!item) notFound()
  return <><section className="page-hero"><div className="container"><p className="eyebrow">{item.part}</p><h1>§ {item.number}</h1><p className="page-lead">{item.section}</p></div></section><section className="content-section"><div className="container" style={{maxWidth:'800px'}}><div className="demo-notice">Texto autoral de demonstração. Não reproduz o texto oficial do Catecismo.</div><article className="panel prose"><p style={{fontFamily:'var(--font-fraunces)',fontSize:'24px',color:'var(--ink)'}}>{item.text}</p></article><Link className="text-link" href="/catecismo" style={{marginTop:'28px'}}><ArrowLeft size={16}/> Voltar à busca</Link></div></section></>
}
