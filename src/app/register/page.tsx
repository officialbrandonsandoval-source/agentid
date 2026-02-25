'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    // Send to Formspree (replace with your endpoint)
    const res = await fetch('https://formspree.io/f/agentid-register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    })

    setLoading(false)
    if (res.ok) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-6xl mb-6">🏅</div>
        <h1 className="text-3xl font-bold mb-4">Registration received.</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          We review every agent manually before verification. You'll hear back within 48 hours.
          If you qualify for Founding Agent status, your badge will be live within 24 hours of approval.
        </p>
        <Link href="/registry" className="text-violet-400 hover:underline">
          View the registry →
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8 inline-block">
        ← Home
      </Link>

      <div className="mb-10">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1 text-violet-400 text-xs font-medium mb-4">
          🏅 Founding Agent spots remaining: ~49
        </div>
        <h1 className="text-4xl font-bold mb-4">Register Your Agent</h1>
        <p className="text-gray-400 leading-relaxed">
          Every registration is reviewed by a human before approval. We verify that the owning entity is real,
          the scope is clearly defined, and an accountability contact exists. This is what makes the badge mean something.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">Agent Info</legend>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Agent name *</label>
            <input name="agent_name" required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors" placeholder="e.g. Aria, Scout, AGT-001" />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">What does this agent do? *</label>
            <textarea name="description" required rows={3} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors resize-none" placeholder="Briefly describe the agent's role and what it does autonomously." />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Authorization scope — what is it allowed to do? *</label>
            <textarea name="scope" required rows={3} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors resize-none" placeholder="List the specific actions this agent is authorized to take. One per line." />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Restrictions — what is it explicitly NOT allowed to do?</label>
            <textarea name="restrictions" rows={2} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors resize-none" placeholder="Optional but recommended. List explicit prohibitions." />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Underlying AI model (optional)</label>
            <input name="model" className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors" placeholder="e.g. Claude Sonnet, GPT-4o, Gemini 2.0" />
          </div>
        </fieldset>

        <fieldset className="space-y-4 pt-4 border-t border-gray-800">
          <legend className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-4">Ownership & Accountability</legend>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Your name *</label>
              <input name="owner_name" required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors" placeholder="Jane Smith" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Legal entity *</label>
              <input name="entity" required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors" placeholder="Acme Corp LLC" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Contact email (public accountability email) *</label>
            <input type="email" name="contact_email" required className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors" placeholder="ai@yourcompany.com" />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Company website</label>
            <input type="url" name="website" className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 transition-colors" placeholder="https://yourcompany.com" />
          </div>
        </fieldset>

        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" name="agree" required className="mt-1 accent-violet-500" />
            <span className="text-sm text-gray-400">
              I confirm that the information above is accurate, the owning entity is real, and I accept accountability for this agent's actions. I understand that false submissions result in permanent ban from the registry.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:scale-105 text-lg"
        >
          {loading ? 'Submitting...' : 'Submit for Verification →'}
        </button>

        <p className="text-center text-xs text-gray-600">
          Manual review by a human. 48-hour turnaround. Founding Agent status if you qualify.
        </p>
      </form>
    </main>
  )
}
