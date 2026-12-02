/**
 * Small helpers that only use plain Node.js request/response APIs, so the same
 * handlers run on Vercel and in the local Vite dev server (see vite.config.js).
 */

export function send(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

/** Wraps a handler so unexpected errors are logged and answered with a generic 500. */
export function handle(fn) {
  return async (req, res) => {
    try {
      await fn(req, res)
    } catch (error) {
      console.error(`[api] ${req.method} ${req.url}:`, error)
      if (!res.headersSent) send(res, 500, { error: 'Something went wrong on the server. Please try again.' })
    }
  }
}

export function methodNotAllowed(res, allowed) {
  res.setHeader('Allow', allowed.join(', '))
  send(res, 405, { error: 'Method not allowed.' })
}

const MAX_BODY_BYTES = 32 * 1024

/** Returns the parsed JSON body, or null when it is missing or not valid JSON. */
export async function readJson(req) {
  // Vercel has usually parsed the body already.
  if (req.body !== undefined) {
    if (typeof req.body === 'string') return safeParse(req.body)
    return req.body && typeof req.body === 'object' ? req.body : null
  }

  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) return null
    chunks.push(chunk)
  }
  return safeParse(Buffer.concat(chunks).toString('utf8'))
}

function safeParse(text) {
  try {
    const value = JSON.parse(text)
    return value && typeof value === 'object' ? value : null
  } catch {
    return null
  }
}

/** Requires a JSON content type on state-changing requests; a cross-site form cannot send one without CORS approval. */
export function isJsonRequest(req) {
  return (req.headers['content-type'] || '').toLowerCase().startsWith('application/json')
}

export function getQuery(req) {
  return new URL(req.url, 'http://localhost').searchParams
}
