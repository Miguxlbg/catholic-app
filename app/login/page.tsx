import type { Metadata } from 'next'
import { Mark } from '@/components/Logo'
import { PageHero } from '@/components/PageHero'
import { AuthForms } from '@/components/AuthForms'

export const metadata: Metadata = { title: 'Entrar' }
export default function LoginPage() { return <><PageHero eyebrow="CONTA" title="Entre no CATHOLIC" text="Entre para sincronizar seus estudos; sem credenciais, a navegação continua em modo demonstrativo."/><section className="content-section"><div className="container"><div className="auth-card"><Mark className="brand-mark"/><h2>Bem-vindo.</h2><AuthForms/></div></div></section></> }
