import type { Metadata } from 'next'
import { PageHero } from '@/components/PageHero'
import { ProfileDashboard } from '@/components/ProfileDashboard'

export const metadata: Metadata = { title: 'Perfil' }
export default function ProfilePage() { return <><PageHero eyebrow="SUA JORNADA" title="Perfil" text="Acompanhe leituras, respostas favoritas e seu histórico de treino. Sem sessão, o app continua navegável."/><section className="content-section"><div className="container" style={{maxWidth:'850px'}}><ProfileDashboard/></div></section></> }
