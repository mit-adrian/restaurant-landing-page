import type { Metadata } from 'next'
import { Inter, David_Libre } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

const davidLibre = David_Libre({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-david',
})

export const metadata: Metadata = {
  title: 'Restoran — We Provide the Best Food For You',
  description: 'A restaurant landing page built with Next.js and Tailwind CSS.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className} ${davidLibre.variable}`}>
      <body className="antialiased text-dark bg-white">{children}</body>
    </html>
  )
}
