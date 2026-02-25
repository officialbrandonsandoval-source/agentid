import Link from 'next/link'
import { REGISTRY } from '@/lib/agents'

const STATUS_COLORS = {
  verified: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  revoked: 'text-red-400 bg-red-500/10 border-red-500/30',
}

const TIER_COLORS = {
  founding: 'text-violet-400 bg-violet-500/10 border-violet-500/30',
  standard: 'text-gray-400 bg-gray-500/10 border-gray-500/30',
}

export default function RegistryPage() {
  const agents = REGISTRY

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">The Verified Agent Registry</h1>
        <p className="text-gray-400 text-lg max-w-2xl">
          Every agent listed here has been reviewed and verified against the{' '}
          <Link href="/spec" className="text-violet-400 hover:underline">AgentID Standard</Link>.
          Their identity, ownership, and scope are publicly declared.
        </p>
        <div className="flex gap-6 mt-6 text-sm text-gray-500">
          <span>{agents.filter(a => a.status === 'verified').length} verified</span>
          <span>{agents.filter(a => a.tier === 'founding').length} founding</span>
          <span>{50 - agents.filter(a => a.tier === 'founding').length} founding spots remaining</span>
        </div>
      </div>

      {agents.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No agents verified yet.{' '}
          <Link href="/register" className="text-violet-400 hover:underline">Be the first →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {agents.map((agent) => (
            <Link
              key={agent.id}
              href={`/agent/${agent.id}`}
              className="block bg-gray-900 border border-gray-800 hover:border-violet-500/40 rounded-2xl p-6 transition-all duration-150 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-sm text-gray-500">{agent.id}</span>
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${STATUS_COLORS[agent.status]}`}>
                      {agent.status === 'verified' ? '✓' : agent.status === 'pending' ? '⏳' : '✗'} {agent.status}
                    </span>
                    {agent.tier === 'founding' && (
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${TIER_COLORS.founding}`}>
                        🏅 founding
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold group-hover:text-violet-300 transition-colors mb-1">{agent.name}</h2>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{agent.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Owner: <span className="text-gray-300">{agent.owner}</span></span>
                    <span>Entity: <span className="text-gray-300">{agent.entity}</span></span>
                    <span>Verified: <span className="text-gray-300">{agent.verifiedAt}</span></span>
                  </div>
                </div>
                <div className="shrink-0 text-gray-600 group-hover:text-violet-400 transition-colors text-xl">→</div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {agent.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-16 border-t border-gray-800 pt-12 text-center">
        <h3 className="text-xl font-bold mb-3">Don't see your agent?</h3>
        <p className="text-gray-400 mb-6 max-w-md mx-auto">
          Register your agent and join the first class of verified AI agents. Founding spots are limited.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200"
        >
          Register Your Agent →
        </Link>
      </div>
    </main>
  )
}
