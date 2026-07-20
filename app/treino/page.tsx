import type { Metadata } from 'next'
import { Suspense } from 'react'
import { DebateTrainer } from '@/components/DebateTrainer'
import { DemoNotice } from '@/components/DemoNotice'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Treino de Debate' }
export default function TrainingPage() { return <><PageHero eyebrow="PRÁTICA GUIADA" title="Treino de Debate" text="Formule uma resposta livre e receba uma avaliação baseada exclusivamente no gabarito teológico já validado."/><section className="content-section"><div className="container"><DemoNotice/><Suspense fallback={<div className="panel">Carregando treino...</div>}><DebateTrainer/></Suspense></div></section></> }
