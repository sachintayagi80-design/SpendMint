// @ts-ignore - Suppresses VS Code's local asset-module parsing glitch
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SpendMint | Clean Mint App for AI Tool Spend Profiles',
  description: 'Instantly uncover hidden pricing leaks, track redundant developer seats, and switch to alternative wholesale credits.',
  openGraph: {
    title: 'SpendMint | AI Spend Audit Platform',
    description: 'Instantly check your operational stack for monthly subscription leaks.',
    url: 'https://spendmint.rocks',
    siteName: 'SpendMint',
    images: [{ url: 'https://spendmint.rocks/og-preview.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpendMint | AI Spend Audit Platform',
    description: 'Instantly check your operational stack for monthly subscription leaks.',
    images: ['https://spendmint.rocks/og-preview.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#09090b] text-zinc-100 min-h-screen antialiased selection:bg-emerald-500/30">
        <header className="border-b border-zinc-800 bg-[#09090b]/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              SpendMint
            </span>
            <div className="text-xs text-zinc-500 border border-zinc-800 rounded-full px-3 py-1 font-mono">
              LeadGen Engine by Credex
            </div>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}