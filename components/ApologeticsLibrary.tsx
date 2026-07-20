'use client'

import { useState } from 'react'
import { categories, objections } from '@/lib/mock-data'
import { ObjectionCard } from './ObjectionCard'

export function ApologeticsLibrary() {
  const [category, setCategory] = useState<number | null>(null)
  const items = category ? objections.filter((item) => item.category_id === category) : objections
  return <><div className="filter-bar"><button className={category === null ? 'active' : ''} onClick={() => setCategory(null)}>Todas</button>{categories.map((item) => <button className={category === item.id ? 'active' : ''} key={item.id} onClick={() => setCategory(item.id)}>{item.name}</button>)}</div><div className="library-grid">{items.map((item) => <ObjectionCard key={item.id} objection={item}/>)}</div></>
}
