import { Analytics } from '@vercel/analytics/next'
import { Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const notoSans = Noto_Sans_KR({
  subsets: ['latin', 'korean'],
  variable: '--font-noto-sans',
})

const notoSerif = Noto_Serif_KR({
  subsets: ['latin', 'korean'],
  variable: '--font-noto-serif',
})

export const metadata: Metadata = {
  title: '김주형 | Juhyeong Kim — Portfolio',
  description: '김주형의 수학, 데이터, AI 프로젝트와 경험을 소개하는 포트폴리오입니다.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f3f6f3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="bg-background">
      <body className={`${notoSans.variable} ${notoSerif.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
