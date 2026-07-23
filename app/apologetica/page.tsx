import type { Metadata } from 'next'
import { ApologeticsLibrary } from '@/components/ApologeticsLibrary'
import { DemoNotice } from '@/components/DemoNotice'
import { PageHero } from '@/components/PageHero'
import { SourcesCatalog } from '@/components/SourcesCatalog'

export const metadata: Metadata = { title: 'Apologética' }
export default function ApologeticsPage() { return <><PageHero eyebrow="BIBLIOTECA DE RESPOSTAS" title="Responda com firmeza e caridade." text="Filtre por tema, compreenda a objeção e construa uma resposta baseada na Escritura, na doutrina e na história."/><section className="content-section"><div className="container"><DemoNotice/><ApologeticsLibrary/><SourcesCatalog/></div></section></> }
