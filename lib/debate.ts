import type { DebateResult } from './types'

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ')

export function scoreLocally(answer: string, keywords: string[]): DebateResult {
  const normalized = normalize(answer)
  const hits = keywords.filter((word) => normalized.includes(normalize(word)))
  const coverage = hits.length / Math.max(keywords.length, 1)
  const structure = Math.min(answer.trim().split(/\s+/).length / 90, 1)
  const score = Math.max(8, Math.min(100, Math.round(coverage * 78 + structure * 22)))
  return {
    score,
    strengths: hits.length ? [`Você articulou bem: ${hits.slice(0, 4).join(', ')}.`] : ['Você respondeu diretamente ao desafio.'],
    improvements: [
      hits.length < keywords.length ? `Aproxime sua resposta destes eixos: ${keywords.filter((k) => !hits.includes(k)).slice(0, 4).join(', ')}.` : 'Conecte os pontos com uma referência bíblica precisa.',
      answer.length < 180 ? 'Desenvolva a distinção central com um exemplo e uma conclusão curta.' : 'Torne a conclusão mais curta e memorável.',
    ],
    model: 'local',
  }
}
