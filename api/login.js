import {
  checkCredentials,
  clearFailedLogins,
  clientIp,
  isLockedOut,
  recordFailedLogin,
  startSession,
} from '../server/auth.js'
import { connectDB } from '../server/db.js'
import { handle, isJsonRequest, methodNotAllowed, readJson, send } from '../server/http.js'

/** POST /api/login: checks the admin username and password, then sets the session cookie. */
export default handle(async (req, res) => {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST'])
  if (!isJsonRequest(req)) return send(res, 415, { error: 'Send the login as JSON.' })

  const body = await readJson(req)
  if (!body) return send(res, 400, { error: 'The request body is not valid JSON.' })

  await connectDB()
  const ip = clientIp(req)
  if (await isLockedOut(ip)) {
    return send(res, 429, { error: 'Too many failed attempts. Try again in 15 minutes.' })
  }

  if (!(await checkCredentials(body.username, body.password))) {
    await recordFailedLogin(ip)
    return send(res, 401, { error: 'Wrong username or password.' })
  }

  await clearFailedLogins(ip)
  await startSession(req, res)
  send(res, 200, { ok: true, username: process.env.ADMIN_USERNAME })
})
