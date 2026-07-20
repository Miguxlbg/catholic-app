import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/lib/mock-data'
import type { Objection } from '@/lib/types'

export function ObjectionCard({ objection, featured = false }: { objection: Objection; featured?: boolean }) {
  const category = categories.find((item) => item.id === objection.category_id)
  return <article className={featured ? 'objection-card featured' : 'objection-card'}>
    <p className="eyebrow">{category?.name}</p><h3>{objection.title}</h3><p>{objection.summary}</p>
    <Link href={`/apologetica/${objection.slug}`}>Ver resposta <ArrowUpRight size={16}/></Link>
  </article>
}
