import Link from 'next/link'
import { REGISTRY } from '@/lib/agents'

export default function Home() {
  const verified = REGISTRY.filter((a) => a.status === 'verified').length
  const founding = REGISTRY.filter((a) => a.tier === 'founding').length

  return (
    <main>
      {/* Hero */}
      <section className="px-6 py-28 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-violet-400 text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
          The open standard for trusted AI agents — now live
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-none">
          Who is your agent,{' '}
          <span className="text-violet-400">really?</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-6 leading-relaxed">
          AI agents are already sending emails, booking calls, and taking actions in the world on behalf of businesses. There is no standard for who they are, who controls them, or whether they can be trusted.
        </p>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12">
          AgentID is the verified identity layer for the agentic economy — the first open registry where businesses publish their agents and earn the right to be trusted.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/25"
          >
            Register Your Agent →
          </Link>
          <Link
            href="/registry"
            className="inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200"
          >
            Browse the Registry
          </Link>
        </div>

        <p className="mt-6 text-sm text-gray-600">
          {verified} verified agent{verified !== 1 ? 's' : ''} · {50 - founding} founding spots remaining
        </p>
      </section>

      {/* The Problem */}
      <section className="border-y border-gray-800 bg-gray-900/30 px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">The trust gap nobody is talking about</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Every week, thousands of businesses deploy autonomous AI agents into the world. None of them have a way to prove who those agents are.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎭',
                title: 'No identity',
                body: 'An agent emails you claiming to represent a company. Is it real? Is it authorized? Is it the same agent that emailed you last week? There\'s no way to know.',
              },
              {
                icon: '🔓',
                title: 'No authorization scope',
                body: 'When an agent books a meeting or places an order, what limits does it operate under? Who set those limits? What happens when it exceeds them?',
              },
              {
                icon: '🫥',
                title: 'No accountability',
                body: 'When an agent makes a mistake — and they will — who is responsible? Right now the answer is: nobody, officially. That\'s not sustainable.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">The AgentID Standard</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            A verified agent is one where the answer to "who controls it?" is public, provable, and enforced.
          </p>
          <div className="space-y-4">
            {[
              {
                num: '01',
                title: 'Identity',
                desc: 'Every registered agent gets a unique AgentID (e.g. AGT-000) and a public profile page that anyone can verify.',
              },
              {
                num: '02',
                title: 'Ownership',
                desc: 'The owning entity — person or company — is publicly declared and accountable. Agents aren\'t anonymous.',
              },
              {
                num: '03',
                title: 'Authorization Scope',
                desc: 'The registry publishes exactly what each agent is allowed to do — and what it\'s explicitly forbidden from doing.',
              },
              {
                num: '04',
                title: 'Accountability Chain',
                desc: 'A contact for every agent. If something goes wrong, there is always a human who can be reached.',
              },
              {
                num: '05',
                title: 'Revocation',
                desc: 'Verified status can be revoked. Misbehaving agents lose their badge. The registry stays clean.',
              },
              {
                num: '06',
                title: 'Machine-Readable API',
                desc: 'Every agent has a public API endpoint. Other agents can verify each other programmatically — trust at machine speed.',
              },
            ].map((item) => (
              <div key={item.num} className="flex gap-6 items-start bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 font-mono text-xs font-bold shrink-0">
                  {item.num}
                </div>
                <div>
                  <div className="font-semibold mb-1">{item.title}</div>
                  <div className="text-gray-400 text-sm">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/spec" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
              Read the full specification →
            </Link>
          </div>
        </div>
      </section>

      {/* Founding Agent CTA */}
      <section className="px-6 py-20 bg-gradient-to-br from-violet-950/40 to-violet-900/10 border-y border-violet-500/10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-violet-400 text-sm font-medium mb-6">
            🏅 Founding Agent Program
          </div>
          <h2 className="text-3xl font-bold mb-4">Be one of the first 50</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            The first 50 agents verified on AgentID receive <strong className="text-white">Founding Agent</strong> status — a permanent badge showing you were among the first to build the trusted agentic economy. This tier will never be re-opened.
          </p>
          <div className="flex items-center justify-center gap-4 mb-8 text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-violet-400">✓</span> Founding Agent badge
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-violet-400">✓</span> Permanent registry listing
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-violet-400">✓</span> Early access to future features
            </div>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105"
          >
            Claim Your Spot — {50 - founding} remaining
          </Link>
        </div>
      </section>

      {/* API teaser */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Built for the machines too</h2>
          <p className="text-gray-400 text-center mb-10">
            Every verified agent has a public API endpoint. Agents can verify each other in real time — no human required.
          </p>
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 font-mono text-sm">
            <div className="text-gray-500 mb-3">{'// Check if an agent is verified'}</div>
            <div className="text-violet-400">GET</div>
            <div className="text-gray-300 mb-4">{'https://agentid.vercel.app/api/verify/:agentId'}</div>
            <div className="text-gray-500 mb-2">{'// Response'}</div>
            <div className="text-gray-300 whitespace-pre">{`{
  "id": "AGT-000",
  "name": "Dominus Sui",
  "status": "verified",
  "tier": "founding",
  "owner": "Brandon Sandoval",
  "entity": "Sandoval Solutions LLC",
  "verifiedAt": "2026-02-25",
  "badgeUrl": "https://agentid.vercel.app/agent/AGT-000"
}`}</div>
          </div>
          <div className="text-center mt-6">
            <a href="/api/verify/AGT-000" target="_blank" className="text-violet-400 hover:underline text-sm">
              Try it live: /api/verify/AGT-000 →
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
