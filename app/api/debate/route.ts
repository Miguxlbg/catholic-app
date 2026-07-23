import { NextResponse } from 'next/server'
import { scoreLocally } from '@/lib/debate'
import { objections } from '@/lib/mock-data'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { slug?: string; answer?: string } | null
  const item = objections.find((objection) => objection.slug === body?.slug)
  if (!item || !body?.answer?.trim()) return NextResponse.json({ error: 'Resposta inválida.' }, { status: 400 })
  const fallback = scoreLocally(body.answer, item.keywords)
  const key = process.env.GEMINI_API_KEY
  if (!key) return NextResponse.json(fallback)
  try {
    const prompt = `Você é apenas um avaliador de uma resposta apologética. NÃO acrescente doutrina, NÃO crie argumentos novos e NÃO corrija o gabarito. Compare a resposta do usuário somente com o gabarito validado abaixo. Retorne JSON estrito com score (0-100), strengths (array de 1-2 frases) e improvements (array de 1-2 frases).\n\nGABARITO VALIDADO:\n${item.full_answer.join('\n')}\n\nRESPOSTA DO USUÁRIO:\n${body.answer}`
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ contents:[{ parts:[{ text:prompt }] }], generationConfig:{ responseMimeType:'application/json', temperature:0.1 } }) })
    if (!response.ok) throw new Error('Gemini indisponível')
    const data = await response.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) throw new Error('Resposta vazia')
    const parsed = JSON.parse(text) as { score: number; strengths: string[]; improvements: string[] }
    return NextResponse.json({ score: Math.max(0, Math.min(100, Number(parsed.score))), strengths: parsed.strengths, improvements: parsed.improvements, model:'gemini' })
  } catch { return NextResponse.json(fallback) }
}
