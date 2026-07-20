import type { Metadata } from 'next'
import { CatechismSearch } from '@/components/CatechismSearch'
import { DemoNotice } from '@/components/DemoNotice'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Catecismo' }
export default function CatechismPage() { return <><PageHero eyebrow="DOUTRINA EM CONTEXTO" title="Consulte o Catecismo." text="Encontre rapidamente o tema ou número que fundamenta uma resposta. Nesta demonstração, todos os textos são resumos autorais."/><section className="content-section"><div className="container"><DemoNotice/><CatechismSearch/></div></section></> }
