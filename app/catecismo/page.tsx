import type { Metadata } from 'next'
import { CatechismSearch } from '@/components/CatechismSearch'
import { DemoNotice } from '@/components/DemoNotice'
import { PageHero } from '@/components/PageHero'
import { demoMode, getCatechismParagraphs } from '@/lib/data-source'

export const metadata: Metadata = { title: 'Catecismo' }
export default async function CatechismPage() { const paragraphs = await getCatechismParagraphs(); return <><PageHero eyebrow="DOUTRINA EM CONTEXTO" title="Consulte o Catecismo." text="Encontre rapidamente o tema ou número que fundamenta uma resposta."/><section className="content-section"><div className="container">{demoMode && <DemoNotice/>}<CatechismSearch initialParagraphs={paragraphs} isDemo={demoMode}/></div></section></> }
