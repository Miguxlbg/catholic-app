import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpen, MessageSquareQuote, Search, ShieldCheck } from 'lucide-react'
import { BibleComparison } from '@/components/BibleComparison'
import { ObjectionCard } from '@/components/ObjectionCard'
import { objections } from '@/lib/mock-data'

export default function Home() {
  return <>
    <section id="hero-section" className="home-hero">
      <Image src="/images/hero-cristo.jpg" alt="Cristo ensinando a uma multidão" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow light">APOLOGÉTICA CATÓLICA</p>
        <h1>A melhor arma para debater com protestantes.</h1>
        <p>Respostas firmes, caridosas e fundamentadas para você compreender a fé, explicar o que a Igreja ensina e dialogar sem medo.</p>
        <div className="hero-actions"><Link className="button" href="/treino">Começar agora <ArrowRight size={17}/></Link><Link className="text-link light" href="/apologetica">Explorar respostas</Link></div>
      </div>
      <div className="hero-scroll">Role para descobrir <span>↓</span></div>
    </section>

    <section id="project-introduction" className="intro-band">
      <div className="container intro-grid"><p className="eyebrow">APRENDA. RESPONDA. DEFENDA.</p><h2>Conheça a fé que você professa.</h2><p>O CATHOLIC reúne estudo bíblico comparado, respostas apologéticas e treino prático em uma experiência editorial clara.</p></div>
    </section>

    <section id="where-in-the-bible" className="section pain-section"><div className="container two-col">
      <div className="section-copy"><p className="eyebrow">ONDE ESTÁ ISSO NA BÍBLIA?</p><h2>Você conhece a doutrina. Agora, aprenda a explicá-la.</h2><p>Uma pergunta inesperada não precisa encerrar a conversa. Encontre o argumento, veja a base bíblica e compreenda a distinção que muda o debate.</p><Link href="/apologetica" className="text-link">Ver todas as objeções <ArrowRight size={16}/></Link></div>
      <div className="question-stack"><article><MessageSquareQuote/><span>“Isso não é idolatria?”</span><small>Maria e os santos</small></article><article><Search/><span>“Onde está na Bíblia?”</span><small>Escritura e Tradição</small></article><article><ShieldCheck/><span>“Só a fé basta?”</span><small>Graça, fé e obras</small></article></div>
    </div></section>

    <section id="bible-comparison" className="section compare-section"><div className="container"><div className="section-heading centered"><p className="eyebrow">LEIA COM CONTEXTO</p><h2>Uma referência. Dois cânones.<br/>As diferenças diante dos seus olhos.</h2></div><BibleComparison/></div></section>

    <section id="featured-objections" className="section objections-section"><div className="container"><div className="section-heading split"><div><p className="eyebrow">RESPOSTAS DIRETAS</p><h2>As objeções que você mais escuta.</h2></div><Link className="text-link" href="/apologetica">Ver biblioteca completa <ArrowRight size={16}/></Link></div><div className="objection-grid">{objections.slice(0,4).map((item, i) => <ObjectionCard key={item.id} objection={item} featured={i === 0}/>)}</div></div></section>

    <section id="debate-training" className="cta-section"><div className="container cta-inner"><BookOpen/><p className="eyebrow light">TREINO DE DEBATE</p><h2>Não basta saber.<br/>É preciso saber responder.</h2><p>Pratique com desafios, receba uma avaliação e fortaleça sua argumentação sem improvisar teologia.</p><Link className="button light-button" href="/treino">Iniciar treino <ArrowRight size={17}/></Link></div></section>
  </>
}
