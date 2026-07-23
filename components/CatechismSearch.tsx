'use client'

import Link from 'next/link'
import { Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { CatechismParagraph } from '@/lib/types'

export function CatechismSearch({ initialParagraphs, isDemo }: { initialParagraphs: CatechismParagraph[]; isDemo: boolean }) {
  const [query, setQuery] = useState('')
  const [remoteResults, setRemoteResults] = useState<CatechismParagraph[] | null>(null)
  const localResults = useMemo(() => { const q = query.trim().toLowerCase(); return q ? initialParagraphs.filter((item) => String(item.number).includes(q) || item.text.toLowerCase().includes(q) || item.section.toLowerCase().includes(q)) : initialParagraphs }, [initialParagraphs, query])
  useEffect(() => { const term = query.trim(); const client = supabase; if (!client || isDemo || !term || /^\d+$/.test(term)) { setRemoteResults(null); return }; const timer = setTimeout(async () => { const { data } = await client.from('catechism_paragraphs').select('number, part, section, text').textSearch('search_document', term, { type:'websearch' }).order('number').limit(30); setRemoteResults(data) }, 250); return () => clearTimeout(timer) }, [query, isDemo])
  const results = remoteResults ?? localResults
  return <><div className="search-box"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Busque por número ou palavra-chave..." aria-label="Buscar no Catecismo"/><button aria-label="Buscar"><Search size={19}/></button></div><div className="catechism-list" style={{marginTop:'35px'}}>{results.map((item) => <Link className="catechism-item" href={`/catecismo/${item.number}`} key={item.number}><span className="catechism-number">§ {item.number}</span><span><small>{item.part} · {item.section}</small><h2>{item.text}</h2><p>{isDemo ? 'Texto autoral de demonstração — abrir parágrafo' : 'Abrir parágrafo'}</p></span></Link>)}{!results.length && <div className="panel">Nenhum parágrafo encontrado.</div>}</div></>
}
