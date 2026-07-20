import Link from 'next/link'
import Image from 'next/image'
import { Logo } from './Logo'

export function Footer() {
  return <footer className="site-footer">
    <div className="container footer-grid">
      <section className="footer-brand"><Logo /><p>A verdade é a nossa força.<br/>A fé é a nossa missão.</p></section>
      <section><h3>Navegação</h3><Link href="/biblia">Bíblia</Link><Link href="/apologetica">Apologética</Link><Link href="/catecismo">Catecismo</Link><Link href="/treino">Treino de debate</Link></section>
      <section><h3>Projeto</h3><Link href="/perfil">Perfil</Link><Link href="/login">Entrar</Link><span>Modo demonstrativo</span><span>Conteúdo autoral</span></section>
      <section className="papal-seal"><Image src="/images/brasao-papal.png" width={130} height={130} alt="Brasão papal com chaves cruzadas e tiara" /><small>Una, santa, católica e apostólica</small></section>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} CATHOLIC</span><span>Scaffold demonstrativo • Next.js + Supabase</span></div>
  </footer>
}
