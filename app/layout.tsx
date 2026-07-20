import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'CATHOLIC — Apologética Católica', template: '%s | CATHOLIC' },
  description: 'Bíblia comparada, respostas apologéticas, Catecismo e treino de debate católico.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" suppressHydrationWarning><body className={`${fraunces.variable} ${inter.variable}`}><Header/><main>{children}</main><Footer/></body></html>
}
