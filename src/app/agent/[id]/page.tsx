import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAgent, REGISTRY } from '@/lib/agents'
import type { Metadata } from 'next'

interface Props {
  params: { id: string }
}

export async function generateStaticParams() {
  return REGISTRY.map((a) => ({ id: a.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const agent = getAgent(params.id)
  if (!agent) return { title: 'Agent Not Found — AgentID' }
  return {
    title: `${agent.name} (${agent.id}) — AgentID`,
    description: `${agent.description} Owner: ${agent.owner} / ${agent.entity}`,
  }
}

export default function AgentPage({ params }: Props) {
  const agent = getAgent(params.id)
  if (!agent) notFound()

  const apiUrl = `https://agentid.vercel.app/api/verify/${agent.id}`

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Back */}
      <Link href="/registry" className="text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8 inline-block">
        ← Registry
      </Link>

      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 mb-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-sm text-gray-500 bg-gray-800 px-3 py-1 rounded-lg">{agent.id}</span>
              {agent.tier === 'founding' && (
                <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full border text-violet-400 bg-violet-500/10 border-violet-500/30">
                  🏅 Founding Agent
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full border text-emerald-400 bg-emerald-500/10 border-emerald-500/30">
                ◈ Verified
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-2">{agent.name}</h1>
            <p className="text-gray-400 leading-relaxed">{agent.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500 mb-1">Owner</div>
            <div className="font-medium">
              {agent.ownerUrl ? (
                <a href={agent.ownerUrl} target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline">
                  {agent.owner}
                </a>
              ) : agent.owner}
            </div>
          </div>
          <div>
            <div className="text-gray-500 mb-1">Legal Entity</div>
            <div className="font-medium">{agent.entity}</div>
          </div>
          <div>
            <div className="text-gray-500 mb-1">Verified</div>
            <div className="font-medium">{agent.verifiedAt}</div>
          </div>
          <div>
            <div className="text-gray-500 mb-1">Contact</div>
            <div className="font-medium">
              <a href={`mailto:${agent.contact}`} className="text-violet-400 hover:underline">{agent.contact}</a>
            </div>
          </div>
          {agent.model && (
            <div>
              <div className="text-gray-500 mb-1">Underlying Model</div>
              <div className="font-medium text-gray-300">{agent.model}</div>
            </div>
          )}
        </div>
      </div>

      {/* Scope */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-4">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <span className="text-emerald-400">✓</span> Authorized to do
        </h2>
        <ul className="space-y-2">
          {agent.scope.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-emerald-400 mt-0.5 shrink-0">•</span> {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Restrictions */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <span className="text-red-400">✕</span> Not authorized to do
        </h2>
        <ul className="space-y-2">
          {agent.restrictions.map((r, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
              <span className="text-red-400 mt-0.5 shrink-0">•</span> {r}
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {agent.tags.map((tag) => (
          <span key={tag} className="text-xs bg-gray-800 text-gray-400 px-3 py-1.5 rounded-lg">{tag}</span>
        ))}
      </div>

      {/* API */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
        <h2 className="font-bold mb-3">Verify programmatically</h2>
        <p className="text-gray-400 text-sm mb-4">Any agent or system can verify this agent's status via the public API:</p>
        <div className="font-mono text-sm bg-gray-950 rounded-xl p-4 text-violet-300 break-all">
          GET {apiUrl}
        </div>
        <div className="mt-3">
          <a
            href={apiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-violet-400 hover:underline"
          >
            Try it live →
          </a>
        </div>
      </div>
    </main>
  )
}
