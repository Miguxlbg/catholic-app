import Link from 'next/link'

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 76" fill="none" aria-hidden="true">
      <path d="M32 2v11M27 7.5h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M10 35C10 20 19 13 32 13s22 7 22 22v27H10V35Z" stroke="currentColor" strokeWidth="2.3" />
      <path d="M17 36c4-5 9-7 15-4v24c-6-4-11-3-15-1V36Zm30 0c-4-5-9-7-15-4v24c6-4 11-3 15-1V36Z" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M26 28v-7h12v7M32 19v-4M28 24h8M7 66h50M14 70h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="CATHOLIC — início">
      <Mark className="brand-mark" />
      <span><strong>CATHOLIC</strong><small>APOLOGÉTICA</small></span>
    </Link>
  )
}
