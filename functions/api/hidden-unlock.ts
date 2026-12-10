import {
  createHiddenSession,
  sequenceMatches,
  type HiddenEnv,
} from '../lib/hidden-gate'

interface UnlockContext {
  request: Request
  env: HiddenEnv
}

const sessionLifetime = 60 * 30
const jsonHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
}

export async function onRequestPost(context: UnlockContext) {
  const { request, env } = context
  if (!env.HIDDEN_KONAMI_HASH || !env.HIDDEN_SESSION_SECRET) {
    return new Response(JSON.stringify({ ok: false }), { status: 503, headers: jsonHeaders })
  }

  try {
    const body = await request.json() as { sequence?: unknown }
    if (!await sequenceMatches(body.sequence, env.HIDDEN_KONAMI_HASH)) {
      return new Response(JSON.stringify({ ok: false }), { headers: jsonHeaders })
    }

    const session = await createHiddenSession(env.HIDDEN_SESSION_SECRET, sessionLifetime)
    return new Response(JSON.stringify({ ok: true, location: '/hidden/people' }), {
      headers: {
        ...jsonHeaders,
        'Set-Cookie': `fish_hidden=${session}; Path=/hidden; HttpOnly; Secure; SameSite=Strict; Max-Age=${sessionLifetime}`,
      },
    })
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 400, headers: jsonHeaders })
  }
}

export function onRequest() {
  return new Response(null, {
    status: 405,
    headers: { ...jsonHeaders, Allow: 'POST' },
  })
}
