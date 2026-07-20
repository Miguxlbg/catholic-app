import type { Metadata } from 'next'
import Link from 'next/link'
import { Bookmark, History, UserRound } from 'lucide-react'
import { DemoNotice } from '@/components/DemoNotice'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Perfil' }
export default function ProfilePage() { return <><PageHero eyebrow="SUA JORNADA" title="Perfil" text="Acompanhe leituras, respostas favoritas e seu histórico de treino quando a autenticação estiver conectada."/><section className="content-section"><div className="container" style={{maxWidth:'850px'}}><DemoNotice/><div className="library-grid"><article className="panel"><UserRound/><h2>Visitante demonstrativo</h2><p>O Supabase Auth ainda não está configurado. Este estado será substituído automaticamente por um perfil real.</p></article><article className="panel"><Bookmark/><h2>0 favoritos</h2><p>Salve respostas apologéticas para revisar mais tarde.</p></article><article className="panel"><History/><h2>0 treinos</h2><p>O histórico aparecerá aqui após a integração da tabela debate_sessions.</p></article><article className="panel"><h2>Pronto para avançar?</h2><p>Entre no modo demonstrativo ou configure o Supabase na próxima etapa.</p><Link className="button" href="/login">Ir para login</Link></article></div></div></section></> }
