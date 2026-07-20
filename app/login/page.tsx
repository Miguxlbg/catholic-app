import type { Metadata } from 'next'
import { DemoNotice } from '@/components/DemoNotice'
import { Mark } from '@/components/Logo'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Entrar' }
export default function LoginPage() { return <><PageHero eyebrow="CONTA" title="Entre no CATHOLIC" text="A interface está pronta para Supabase Auth e funciona em modo demonstrativo sem credenciais."/><section className="content-section"><div className="container"><div className="auth-card"><Mark className="brand-mark"/><h2>Bem-vindo de volta.</h2><DemoNotice/><form><label>E-mail<input className="form-control" type="email" placeholder="voce@exemplo.com" disabled/></label><label>Senha<input className="form-control" type="password" placeholder="••••••••" disabled/></label><button className="button" type="button" disabled>Entrar — disponível ao conectar Supabase</button></form></div></div></section></> }
