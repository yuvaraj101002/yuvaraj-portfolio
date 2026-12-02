import { endSession } from '../server/auth.js'
import { handle, methodNotAllowed, send } from '../server/http.js'

/** POST /api/logout: clears the session cookie. */
export default handle(async (req, res) => {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST'])
  endSession(req, res)
  send(res, 200, { ok: true })
})
