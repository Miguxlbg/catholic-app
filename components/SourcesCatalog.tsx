'use client'

import { Download, ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { apologeticsSources } from '@/lib/apologetics-sources'

export function SourcesCatalog() {
  const [query, setQuery] = useState('')
  const items = useMemo(() => { const term = query.trim().toLocaleLowerCase(); return term ? apologeticsSources.filter((source) => [source.name, source.publisher, ...source.topics].join(' ').toLocaleLowerCase().includes(term)) : apologeticsSources }, [query])
  return <section style={{marginTop:'64px'}}><div className="section-heading split"><div><p className="eyebrow">FONTES PARA PESQUISA</p><h2>Estude com contexto e atribuição.</h2></div><a className="button" href="/downloads/catalogo-fontes-apologetica.json" download><Download size={16}/> Baixar catálogo</a></div><p>O catálogo reúne links de pesquisa, não cópias de textos de terceiros. Confirme licença, autoria e contexto antes de publicar uma resposta.</p><div className="search-box" style={{marginTop:'24px'}}><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filtre por tema, fonte ou idioma..." aria-label="Filtrar fontes de pesquisa"/></div><div className="library-grid" style={{marginTop:'24px'}}>{items.map((source) => <article className="panel" key={source.id}><p className="eyebrow">{source.language} · {source.kind.replaceAll('-', ' ')}</p><h2>{source.name}</h2><p>{source.use}</p><p><strong>Temas:</strong> {source.topics.join(', ')}</p><a className="text-link" href={source.url} target="_blank" rel="noreferrer">Abrir fonte <ExternalLink size={15}/></a></article>)}</div>{!items.length && <div className="panel" style={{marginTop:'24px'}}>Nenhuma fonte corresponde ao filtro.</div>}</section>
}
