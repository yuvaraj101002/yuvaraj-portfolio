export class UnauthorizedError extends Error {}

/** fetch wrapper for the admin API: JSON in and out, throws on errors, UnauthorizedError on 401. */
export async function api(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: body ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { Accept: 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Network error. Check your connection and try again.')
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    // no JSON body
  }

  if (response.status === 401 && path !== '/api/login') throw new UnauthorizedError(data?.error || 'Not signed in.')
  if (!response.ok) throw new Error(data?.error || `Request failed (${response.status}).`)
  return data
}
