import { getSession } from '../server/auth.js'
import { handle, methodNotAllowed, send } from '../server/http.js'

/** GET /api/me: tells the admin page whether you are signed in. */
export default handle(async (req, res) => {
  if (req.method !== 'GET') return methodNotAllowed(res, ['GET'])
  const username = await getSession(req)
  if (!username) return send(res, 401, { error: 'Not signed in.' })
  send(res, 200, { username })
})
