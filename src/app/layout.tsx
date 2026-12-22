import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { brand } from '@/content/site'
import './globals.css'

const description = 'Produtora de eventos em São Paulo desde 2003. Conheça a trajetória e o portfólio da BM9 Eventos.'

export const metadata: Metadata = {
  title: `${brand.name} | Todo espetáculo começa nos bastidores`,
  description,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: brand.name,
    title: `${brand.name} | Produção de eventos`,
    description,
  },
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
