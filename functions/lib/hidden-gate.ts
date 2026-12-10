export interface HiddenEnv {
  HIDDEN_KONAMI_HASH: string
  HIDDEN_SESSION_SECRET: string
}

const encoder = new TextEncoder()
const allowedKeys = new Set(['UP', 'DOWN', 'LEFT', 'RIGHT', 'A', 'B'])

function base64Url(bytes: ArrayBuffer | Uint8Array) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  let binary = ''
  for (const byte of view) binary += String.fromCharCode(byte)
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let difference = 0
  for (let index = 0; index < a.length; index += 1) {
    difference |= a.charCodeAt(index) ^ b.charCodeAt(index)
  }
  return difference === 0
}

async function hmac(secret: string, value: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(value))
  return base64Url(signature)
}

export async function sequenceMatches(sequence: unknown, expectedHash: string) {
  if (!Array.isArray(sequence) || sequence.length !== 12) return false
  if (!sequence.every(key => typeof key === 'string' && allowedKeys.has(key))) return false
  if (!/^[a-f0-9]{64}$/i.test(expectedHash)) return false

  const canonical = sequence.join(',')
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(canonical))
  const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
  return constantTimeEqual(actual, expectedHash.toLowerCase())
}

export async function createHiddenSession(secret: string, maxAgeSeconds: number) {
  const payload = base64Url(encoder.encode(JSON.stringify({
    v: 1,
    scope: 'hidden',
    exp: Math.floor(Date.now() / 1000) + maxAgeSeconds,
  })))
  const signature = await hmac(secret, payload)
  return `${payload}.${signature}`
}

export async function verifyHiddenSession(token: string | undefined, secret: string) {
  if (!token || !secret) return false
  const [payload, signature, extra] = token.split('.')
  if (!payload || !signature || extra) return false

  const expected = await hmac(secret, payload)
  if (!constantTimeEqual(signature, expected)) return false

  try {
    const base64 = payload.replaceAll('-', '+').replaceAll('_', '/')
    const decoded = atob(base64 + '='.repeat((4 - base64.length % 4) % 4))
    const data = JSON.parse(decoded) as { v?: number; scope?: string; exp?: number }
    return data.v === 1 && data.scope === 'hidden' && typeof data.exp === 'number' && data.exp > Date.now() / 1000
  } catch {
    return false
  }
}

export function readCookie(request: Request, name: string) {
  const cookies = request.headers.get('Cookie') ?? ''
  for (const part of cookies.split(';')) {
    const [key, ...value] = part.trim().split('=')
    if (key === name) return value.join('=')
  }
  return undefined
}

export function hiddenNotFound(request: Request) {
  const body = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fff;color:#222;font:16px system-ui">404 Page Not Found</body></html>`
  return new Response(request.method === 'HEAD' ? null : body, {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
