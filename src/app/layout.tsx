import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'AgentID — The Verified Agent Registry',
  description:
    'The open standard for trusted AI agents. Verify who your agent is, who owns it, and what it\'s authorized to do.',
  openGraph: {
    title: 'AgentID — The Verified Agent Registry',
    description: 'The open standard for trusted AI agents.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-950 text-gray-50">
        <nav className="border-b border-gray-800/60 px-6 py-4 flex items-center justify-between sticky top-0 bg-gray-950/90 backdrop-blur z-50">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight hover:opacity-80 transition-opacity">
            <span className="text-violet-400">◈</span> AgentID
          </Link>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="/registry" className="hover:text-white transition-colors">Registry</Link>
            <Link href="/spec" className="hover:text-white transition-colors">The Standard</Link>
            <Link href="/register" className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Register Agent
            </Link>
          </div>
        </nav>
        {children}
        <footer className="border-t border-gray-800 px-6 py-8 text-center text-gray-500 text-sm">
          <div className="flex items-center justify-center gap-6 mb-3">
            <Link href="/registry" className="hover:text-gray-300 transition-colors">Registry</Link>
            <Link href="/spec" className="hover:text-gray-300 transition-colors">The Standard</Link>
            <Link href="/register" className="hover:text-gray-300 transition-colors">Register</Link>
            <a href="/api/verify/AGT-000" target="_blank" className="hover:text-gray-300 transition-colors">API</a>
          </div>
          <p>AgentID — The open standard for verified AI agents.</p>
          <p className="mt-1">Built by <a href="https://operaxon.com" className="text-violet-400 hover:underline">Operaxon</a> · Brandon Sandoval</p>
        </footer>
      </body>
    </html>
  )
}
