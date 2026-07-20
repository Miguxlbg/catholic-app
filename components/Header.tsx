'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

const links = [
  ['/biblia', 'Bíblia'], ['/apologetica', 'Apologética'], ['/catecismo', 'Catecismo'], ['/treino', 'Treino'], ['/perfil', 'Perfil'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="container header-inner">
      <Logo />
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="button button-small" href="/treino" onClick={() => setOpen(false)}>Começar agora <span>→</span></Link>
      </nav>
      <div className="header-actions"><ThemeToggle /><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <X /> : <Menu />}</button></div>
    </div>
  </header>
}
