'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export function AuthForms() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  if (!supabase) return <p className="demo-notice">Modo demonstração: conecte o Supabase para entrar e sincronizar seus estudos.</p>
  async function submit(event: React.FormEvent) {
    event.preventDefault(); if (!supabase) return; setPending(true); setMessage('')
    const result = mode === 'login' ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password })
    setPending(false)
    if (result.error) return setMessage(result.error.message)
    if (mode === 'signup' && !result.data.session) return setMessage('Confira seu e-mail para confirmar a conta.')
    router.push('/perfil'); router.refresh()
  }
  return <form onSubmit={submit}><label>E-mail<input className="form-control" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" /></label><label>Senha<input className="form-control" type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>{message && <p role="status">{message}</p>}<button className="button" type="submit" disabled={pending}>{pending ? 'Aguarde…' : mode === 'login' ? 'Entrar' : 'Criar conta'}</button><button className="text-link" type="button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage('') }}>{mode === 'login' ? 'Ainda não tenho conta' : 'Já tenho conta'}</button></form>
}
