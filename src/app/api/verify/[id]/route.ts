import { NextRequest, NextResponse } from 'next/server'
import { getAgent } from '@/lib/agents'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const agent = getAgent(params.id)

  if (!agent) {
    return NextResponse.json(
      {
        id: params.id,
        status: 'not_found',
        verified: false,
        message: 'No agent found with this ID in the AgentID registry.',
      },
      {
        status: 404,
        headers: { 'Access-Control-Allow-Origin': '*' },
      }
    )
  }

  const response = {
    id: agent.id,
    name: agent.name,
    status: agent.status,
    verified: agent.status === 'verified',
    tier: agent.tier,
    owner: agent.owner,
    entity: agent.entity,
    verifiedAt: agent.verifiedAt,
    scopeSummary: agent.tags.join(', '),
    contact: agent.contact,
    badgeUrl: agent.badgeUrl,
    registryUrl: `https://agentid.vercel.app/agent/${agent.id}`,
    spec: 'https://agentid.vercel.app/spec',
  }

  return NextResponse.json(response, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 's-maxage=300, stale-while-revalidate=60',
    },
  })
}

export async function OPTIONS() {
  return new NextResponse(null, {
    headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET' },
  })
}
