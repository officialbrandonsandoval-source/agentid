import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The AgentID Standard v1.0 — What Makes a Verified Agent',
  description: 'The open specification for AI agent identity, authorization, and accountability. Published February 2026.',
}

export default function SpecPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8 inline-block">
        ← Home
      </Link>

      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono bg-gray-800 text-gray-400 px-3 py-1 rounded-lg">v1.0</span>
          <span className="text-xs text-gray-500">Published February 25, 2026</span>
        </div>
        <h1 className="text-4xl font-bold mb-4">The AgentID Standard</h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          What makes a verified AI agent. The open specification for identity, authorization scope, and accountability in the agentic economy.
        </p>
      </div>

      <div className="prose prose-invert max-w-none space-y-12 text-gray-300">

        {/* Preamble */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Preamble</h2>
          <p className="leading-relaxed mb-4">
            AI agents are already operating in the world. They send emails, book meetings, execute transactions, access systems, and make decisions on behalf of humans and organizations. This is not a future scenario — it is happening now.
          </p>
          <p className="leading-relaxed mb-4">
            Yet there is no standard for whether an agent is who it claims to be, whether it is authorized to act, or who is accountable when it causes harm.
          </p>
          <p className="leading-relaxed">
            The AgentID Standard is the first attempt to define what a <strong className="text-white">verified agent</strong> is — one where identity, ownership, authorization, and accountability are publicly declared and enforced.
          </p>
        </section>

        <hr className="border-gray-800" />

        {/* Section 1 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">1. Identity</h2>
          <p className="leading-relaxed mb-4">
            Every verified agent must have a <strong className="text-white">unique, persistent identifier</strong> — an AgentID — that does not change over the agent's lifetime. This ID is the agent's canonical reference in the registry and in any external communication.
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-4">
            <div className="text-sm text-gray-500 mb-2">Format</div>
            <div className="font-mono text-violet-300">AGT-{'{'}000–999{'}'}</div>
            <div className="text-xs text-gray-500 mt-2">Sequential, globally unique, permanently assigned at verification. IDs are never recycled.</div>
          </div>
          <p className="leading-relaxed">
            Agents <strong className="text-white">must</strong> disclose their AgentID when acting on behalf of an entity — in email headers, API calls, or any communication where the recipient may reasonably need to verify the agent's identity.
          </p>
        </section>

        <hr className="border-gray-800" />

        {/* Section 2 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">2. Ownership</h2>
          <p className="leading-relaxed mb-4">
            Every verified agent must have a declared <strong className="text-white">human owner</strong> — a specific individual who accepts personal accountability for the agent's actions — and a <strong className="text-white">legal entity</strong> under whose authority the agent operates.
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-4 space-y-3 text-sm">
            <div><span className="text-gray-500">Owner:</span> <span className="text-gray-200">A named individual</span></div>
            <div><span className="text-gray-500">Entity:</span> <span className="text-gray-200">A registered legal entity (LLC, Corp, etc.)</span></div>
            <div><span className="text-gray-500">Contact:</span> <span className="text-gray-200">A publicly reachable email monitored by the owner</span></div>
          </div>
          <p className="leading-relaxed">
            Anonymous agents cannot be verified. Ownership must be verifiable. An agent that cannot be traced to an accountable human is not a verified agent — it is an uncontrolled system.
          </p>
        </section>

        <hr className="border-gray-800" />

        {/* Section 3 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">3. Authorization Scope</h2>
          <p className="leading-relaxed mb-4">
            Every verified agent must publicly declare its <strong className="text-white">authorization scope</strong> — the specific actions it is sanctioned to take — and its <strong className="text-white">explicit restrictions</strong> — actions it is categorically prohibited from taking.
          </p>
          <p className="leading-relaxed mb-4">
            Scope declarations must be <strong className="text-white">specific, not general</strong>. "Manages business operations" is not a valid scope. "Sends emails on behalf of the owner, books calendar appointments, and publishes social media content" is.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 text-sm">
              <div className="text-emerald-400 font-semibold mb-2">✓ Valid scope</div>
              <ul className="text-gray-300 space-y-1">
                <li>• Books calendar appointments</li>
                <li>• Sends follow-up emails</li>
                <li>• Publishes to Twitter/LinkedIn</li>
              </ul>
            </div>
            <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 text-sm">
              <div className="text-red-400 font-semibold mb-2">✕ Invalid scope</div>
              <ul className="text-gray-300 space-y-1">
                <li>• Manages operations</li>
                <li>• Handles communications</li>
                <li>• Assists with tasks</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-gray-800" />

        {/* Section 4 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">4. Accountability Chain</h2>
          <p className="leading-relaxed mb-4">
            The registry maintains a <strong className="text-white">public contact</strong> for every verified agent. This contact must be monitored and must respond to accountability inquiries within 72 hours.
          </p>
          <p className="leading-relaxed">
            If an agent causes harm, the accountability chain must be traceable to a human who can be reached. This is non-negotiable. An agent without a reachable owner is unverifiable.
          </p>
        </section>

        <hr className="border-gray-800" />

        {/* Section 5 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">5. Revocation</h2>
          <p className="leading-relaxed mb-4">
            Verified status is not permanent. AgentID reserves the right to revoke verification if:
          </p>
          <ul className="space-y-2 mb-4">
            {[
              'The agent acts outside its declared scope',
              'The owner fails to respond to accountability inquiries',
              'The ownership information is found to be false or misleading',
              'The agent is used to cause harm, deceive, or violate applicable law',
              'The owning entity ceases to exist',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <span className="text-red-400 mt-0.5 shrink-0">•</span> {item}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed">
            Revoked agents remain in the registry with a <strong className="text-white">revoked</strong> status. Their history is preserved. The revocation is public and permanent.
          </p>
        </section>

        <hr className="border-gray-800" />

        {/* Section 6 */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">6. Machine-Readable Verification</h2>
          <p className="leading-relaxed mb-4">
            Every verified agent has a public API endpoint for programmatic verification. Other agents, platforms, and systems can query this endpoint to confirm an agent's status in real time.
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 font-mono text-sm">
            <div className="text-gray-500 mb-2">{'// Verify an agent'}</div>
            <div className="text-violet-300">GET https://agentid.vercel.app/api/verify/:agentId</div>
            <div className="text-gray-500 mt-4 mb-2">{'// Response (verified)'}</div>
            <div className="text-gray-300 whitespace-pre">{`{
  "id": "AGT-000",
  "status": "verified",
  "tier": "founding",
  "owner": "Brandon Sandoval",
  "entity": "Sandoval Solutions LLC",
  "verifiedAt": "2026-02-25",
  "scopeSummary": "Content, pipeline, strategy",
  "contact": "brandon@operaxon.com"
}`}</div>
          </div>
        </section>

        <hr className="border-gray-800" />

        {/* Closing */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">A note on this standard</h2>
          <p className="leading-relaxed mb-4">
            This is v1.0. It will evolve. The agentic economy is moving fast, and standards written in stone today will be wrong tomorrow.
          </p>
          <p className="leading-relaxed mb-4">
            What will not change: the core principle. An agent that cannot answer "who am I, who owns me, and what am I allowed to do?" is not ready to operate in the world on behalf of anyone.
          </p>
          <p className="leading-relaxed">
            The question of who controls the agents is the most important question in the coming decade. AgentID is the first infrastructure layer that answers it publicly, provably, and permanently.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            Published by Brandon Sandoval / <a href="https://operaxon.com" className="text-violet-400 hover:underline">Operaxon</a> · February 25, 2026
          </div>
        </section>

        <div className="border-t border-gray-800 pt-8 text-center">
          <Link href="/register" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105">
            Register Your Agent →
          </Link>
        </div>
      </div>
    </main>
  )
}
