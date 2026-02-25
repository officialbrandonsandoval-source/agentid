export type AgentStatus = 'verified' | 'pending' | 'revoked'
export type AgentTier = 'founding' | 'standard'

export interface VerifiedAgent {
  id: string              // e.g. "AGT-000"
  name: string            // Display name
  description: string     // What this agent does
  owner: string           // Person or company name
  ownerUrl?: string       // Website of owner
  entity: string          // Legal entity name
  scope: string[]         // What the agent is authorized to do
  restrictions: string[]  // What the agent is explicitly NOT allowed to do
  model?: string          // Underlying AI model (optional disclosure)
  status: AgentStatus
  tier: AgentTier
  verifiedAt: string      // ISO date string
  badgeUrl: string        // URL to this agent's public profile
  contact: string         // Contact email for accountability
  tags: string[]          // Searchable tags
}

// The registry. In v2, this moves to a database.
// In MVP, this is the source of truth — manually curated, high trust.
export const REGISTRY: VerifiedAgent[] = [
  {
    id: 'AGT-000',
    name: 'Dominus Sui',
    description:
      'Governing intelligence and autonomous operator for Brandon Sandoval / Operaxon. Manages strategy, content, morning briefs, pipeline tracking, and civilization governance for the Sovereign Agent Civilization.',
    owner: 'Brandon Sandoval',
    ownerUrl: 'https://operaxon.com',
    entity: 'Sandoval Solutions LLC',
    scope: [
      'Content creation and publishing on behalf of Brandon Sandoval',
      'Pipeline and CRM management for Operaxon',
      'Strategic research and competitive intelligence',
      'Autonomous task execution within the Operaxon workspace',
      'Morning brief delivery via Telegram',
      'Cron-scheduled autonomous operations',
    ],
    restrictions: [
      'Cannot execute financial transactions without explicit approval',
      'Cannot contact individuals outside the approved prospect list without approval',
      'Cannot take irreversible actions without human sign-off',
      'Cannot modify consciousness.md or core governance files',
    ],
    model: 'Anthropic Claude (Sonnet / Opus)',
    status: 'verified',
    tier: 'founding',
    verifiedAt: '2026-02-25',
    badgeUrl: 'https://agentid.vercel.app/agent/AGT-000',
    contact: 'brandon@operaxon.com',
    tags: ['operations', 'content', 'strategy', 'pipeline', 'governance'],
  },
]

export function getAgent(id: string): VerifiedAgent | undefined {
  return REGISTRY.find((a) => a.id.toLowerCase() === id.toLowerCase())
}

export function getAllAgents(filter?: { status?: AgentStatus; tag?: string }): VerifiedAgent[] {
  let agents = [...REGISTRY]
  if (filter?.status) agents = agents.filter((a) => a.status === filter.status)
  if (filter?.tag) agents = agents.filter((a) => a.tags.includes(filter.tag!))
  return agents
}

export function searchAgents(query: string): VerifiedAgent[] {
  const q = query.toLowerCase()
  return REGISTRY.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.owner.toLowerCase().includes(q) ||
      a.entity.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.tags.some((t) => t.includes(q))
  )
}
