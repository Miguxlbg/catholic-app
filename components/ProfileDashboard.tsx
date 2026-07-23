'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Bookmark, History, UserRound } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export function ProfileDashboard() {
  const [state, setState] = useState<{ name: string; favorites: number; sessions: number; progress: number } | null>(null)
  useEffect(() => { const client = supabase; if (!client) return; client.auth.getUser().then(async ({ data }) => { const user = data.user; if (!user) return; const [profile, favorites, sessions, progress] = await Promise.all([client.from('profiles').select('display_name').eq('id', user.id).maybeSingle(), client.from('favorites').select('*', { count:'exact', head:true }).eq('user_id', user.id), client.from('debate_sessions').select('*', { count:'exact', head:true }).eq('user_id', user.id), client.from('reading_progress').select('*', { count:'exact', head:true }).eq('user_id', user.id)]); setState({ name: profile.data?.display_name || user.email?.split('@')[0] || 'Estudante', favorites:favorites.count || 0, sessions:sessions.count || 0, progress:progress.count || 0 }) }) }, [])
  if (!supabase || !state) return <div className="library-grid"><article className="panel"><UserRound/><h2>Visitante demonstrativo</h2><p>Entre para sincronizar favoritos, leituras e treinos. Sem sessão, a navegação continua disponível.</p></article><article className="panel"><Bookmark/><h2>0 favoritos</h2><p>Salve respostas apologéticas para revisar mais tarde.</p></article><article className="panel"><History/><h2>0 treinos</h2><p>O histórico aparecerá aqui após entrar.</p></article><article className="panel"><h2>Pronto para avançar?</h2><Link className="button" href="/login">Ir para login</Link></article></div>
  return <div className="library-grid"><article className="panel"><UserRound/><h2>{state.name}</h2><p>Sua conta está conectada ao Supabase.</p></article><article className="panel"><Bookmark/><h2>{state.favorites} favoritos</h2><p>Respostas salvas para revisar depois.</p></article><article className="panel"><History/><h2>{state.sessions} treinos</h2><p>Práticas avaliadas no simulador.</p></article><article className="panel"><h2>{state.progress} leituras</h2><p>Livros com progresso salvo.</p></article></div>
}
