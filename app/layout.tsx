import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: '#1e40af',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export const metadata: Metadata = {
  title: 'iris.edu - دراستك في مصر',
  description: 'منصة تعليمية متخصصة لطلاب السودان الراغبين في الالتحاق بالجامعات المصرية. تقدم iris.edu إرشادات شاملة، دليل التطبيقات، وخدمات الدعم الكامل.',
  generator: 'v0.app',
  icons: {
   icon: [
  {
    url: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQJFR_dtRLnCDCVtlvQ-RSUk2qTINX9C8SN1Re89WTvFrgcy3VV',
    media: '(prefers-color-scheme: light)',
  },
  {
    url: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQJFR_dtRLnCDCVtlvQ-RSUk2qTINX9C8SN1Re89WTvFrgcy3VV',
    media: '(prefers-color-scheme: dark)',
  },
],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
