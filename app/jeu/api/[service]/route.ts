// Only game JSON crosses this boundary. Never relay site cookies, headers or query strings.
const gateway = 'https://astral-harbor-yf3a.here.now/api/'
const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' }
const fail = (status: number) => Response.json({ error: 'unavailable' }, { status, headers })

type GameRoute = { params: Promise<{ service: string }> }

async function relay(request: Request, { params }: GameRoute) {
  const { service } = await params
  if (!['club', 'expedition', 'groupes'].includes(service)) return fail(404)
  if (request.method !== (service === 'groupes' ? 'GET' : 'POST')) return fail(405)
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail(403)

  let body: string | undefined
  if (request.method === 'POST') {
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return fail(415)
    }
    const limit = service === 'club' ? 4096 : 16384
    if (Number(request.headers.get('content-length')) > limit) return fail(413)
    const bytes = await request.arrayBuffer()
    if (bytes.byteLength > limit) return fail(413)
    try {
      const data = JSON.parse(new TextDecoder().decode(bytes))
      if (!data || typeof data !== 'object' || Array.isArray(data)) return fail(400)
      body = JSON.stringify(data)
    } catch {
      return fail(400)
    }
  }

  try {
    const res = await fetch(gateway + service, {
      method: request.method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body,
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(9000),
    })
    if (!res.headers.get('content-type')?.startsWith('application/json')) return fail(502)
    return Response.json(await res.json(), { status: res.status, headers })
  } catch {
    return fail(502)
  }
}

export { relay as GET, relay as POST }
