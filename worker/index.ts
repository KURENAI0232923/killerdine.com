import {
  onRequest as unlockMethodNotAllowed,
  onRequestPost as unlockHidden,
} from '../functions/api/hidden-unlock'
import { onRequest as serveHidden } from '../functions/hidden/[[path]]'
import type { HiddenEnv } from '../functions/lib/hidden-gate'

interface WorkerEnv extends HiddenEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const pathname = new URL(request.url).pathname
    const normalizedPath = pathname.replace(/\/+$/, '') || '/'

    if (normalizedPath === '/api/hidden-unlock') {
      return request.method === 'POST'
        ? unlockHidden({ request, env })
        : unlockMethodNotAllowed()
    }

    if (normalizedPath === '/hidden' || normalizedPath.startsWith('/hidden/')) {
      const path = normalizedPath.slice('/hidden/'.length).split('/').filter(Boolean)
      return serveHidden({ request, env, params: { path } })
    }

    return env.ASSETS.fetch(request)
  },
}
