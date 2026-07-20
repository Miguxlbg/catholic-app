'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { LoaderCircle, RefreshCw, Send } from 'lucide-react'
import { objections } from '@/lib/mock-data'
import type { DebateResult } from '@/lib/types'

export function DebateTrainer() {
  const searchParams = useSearchParams()
  const requested = searchParams.get('objecao')
  const initial = Math.max(0, objections.findIndex((item) => item.slug === requested))
  const [selected, setSelected] = useState(initial)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<DebateResult | null>(null)
  const [loading, setLoading] = useState(false)
  const item = objections[selected]
  const challenges = useMemo(() => [item.question_text, `Sem recorrer apenas à autoridade da Igreja, como você explicaria: ${item.title.toLowerCase()}?`, `Dê uma resposta de um minuto para alguém que afirma: “${item.question_text}”`], [item])
  const [challengeIndex, setChallengeIndex] = useState(0)
  useEffect(() => { setAnswer(''); setResult(null); setChallengeIndex(0) }, [selected])
  async function submit() {
    if (!answer.trim()) return
    setLoading(true); setResult(null)
    try { const response = await fetch('/api/debate', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ slug:item.slug, answer }) }); setResult(await response.json()) } finally { setLoading(false) }
  }
  return <div className="training-shell"><aside className="training-sidebar"><p className="eyebrow">ESCOLHA UMA OBJEÇÃO</p>{objections.map((objection, index) => <button key={objection.id} className={selected === index ? 'active' : ''} onClick={() => setSelected(index)}>{objection.title}</button>)}</aside><section className="training-main"><p className="eyebrow">SEU DESAFIO</p><h2 style={{fontFamily:'var(--font-fraunces)',fontSize:'30px',margin:'0'}}>Responda como em uma conversa real.</h2><blockquote className="challenge">“{challenges[challengeIndex]}”</blockquote><button className="text-link" onClick={() => setChallengeIndex((challengeIndex + 1) % challenges.length)}><RefreshCw size={14}/> Reformular desafio</button><label style={{display:'block',fontSize:'12px',fontWeight:700,margin:'25px 0 8px'}}>Sua resposta</label><textarea className="form-control" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Construa seu argumento com caridade, uma distinção clara e base bíblica..."/><div className="training-actions"><button className="button" disabled={loading || !answer.trim()} onClick={submit}>{loading ? <LoaderCircle className="spin" size={17}/> : <Send size={17}/>} Avaliar resposta</button></div>{result && <div className="score-result"><div className="score-circle">{result.score}</div><div><p className="eyebrow">AVALIAÇÃO {result.model === 'local' ? 'LOCAL' : 'GEMINI'}</p><h3>{result.score >= 75 ? 'Argumento muito bem encaminhado.' : result.score >= 50 ? 'Boa base — refine a precisão.' : 'Revise os eixos centrais.'}</h3><strong>Pontos fortes</strong><ul>{result.strengths.map((text) => <li key={text}>{text}</li>)}</ul><strong>Próximos ajustes</strong><ul>{result.improvements.map((text) => <li key={text}>{text}</li>)}</ul></div></div>}</section></div>
}
