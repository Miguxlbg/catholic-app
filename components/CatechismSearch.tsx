'use client'

import Link from 'next/link'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { catechismParagraphs } from '@/lib/mock-data'

export function CatechismSearch() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => { const q = query.trim().toLowerCase(); return q ? catechismParagraphs.filter((item) => String(item.number).includes(q) || item.text.toLowerCase().includes(q) || item.section.toLowerCase().includes(q)) : catechismParagraphs }, [query])
  return <><div className="search-box"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Busque por número ou palavra-chave..." aria-label="Buscar no Catecismo"/><button aria-label="Buscar"><Search size={19}/></button></div><div className="catechism-list" style={{marginTop:'35px'}}>{results.map((item) => <Link className="catechism-item" href={`/catecismo/${item.number}`} key={item.number}><span className="catechism-number">§ {item.number}</span><span><small>{item.part} · {item.section}</small><h2>{item.text}</h2><p>Texto autoral de demonstração — abrir parágrafo</p></span></Link>)}{!results.length && <div className="panel">Nenhum parágrafo demonstrativo encontrado.</div>}</div></>
}
