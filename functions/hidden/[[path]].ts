import {
  hiddenNotFound,
  readCookie,
  verifyHiddenSession,
  type HiddenEnv,
} from '../lib/hidden-gate'
import { renderPeoplePage } from '../lib/people-page'

interface HiddenPageContext {
  request: Request
  env: HiddenEnv
  params: { path?: string[] | string }
}

export async function onRequest(context: HiddenPageContext) {
  const { request, env, params } = context
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  }

  const parts = Array.isArray(params.path) ? params.path : params.path ? [params.path] : []
  if (parts.length !== 1 || parts[0] !== 'people') return hiddenNotFound(request)

  const session = readCookie(request, 'fish_hidden')
  if (!await verifyHiddenSession(session, env.HIDDEN_SESSION_SECRET)) {
    return hiddenNotFound(request)
  }

  const nonce = crypto.randomUUID().replaceAll('-', '')
  const html = renderPeoplePage(nonce)
  return new Response(request.method === 'HEAD' ? null : html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store, max-age=0',
      'Content-Security-Policy': `default-src 'none'; img-src data:; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cross-Origin-Resource-Policy': 'same-origin',
    },
  })
}
