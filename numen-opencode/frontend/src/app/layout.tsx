import type { Metadata } from 'next'
import { Inter, Cinzel } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NUMEN OpenCode — Зірки говорять. Ти — слухаєш.',
  description: 'Перша українська езотерична платформа нового покоління. Натальна карта, нумерологія, Таро та AI-консультант ARKANA.',
  keywords: ['астрологія', 'нумерологія', 'таро', 'гороскоп', 'езотерика', 'AI консультант'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="font-inter bg-deep-space text-star-white antialiased">
        {children}
      </body>
    </html>
  )
}
