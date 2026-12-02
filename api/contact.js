import { connectDB } from '../server/db.js'
import { handle, isJsonRequest, methodNotAllowed, readJson, send } from '../server/http.js'
import { LIMITS, Submission } from '../server/models/Submission.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(body) {
  const values = {}
  for (const key of Object.keys(LIMITS)) {
    values[key] = typeof body[key] === 'string' ? body[key].trim() : ''
  }

  const errors = {}
  if (values.name.length < 2) errors.name = 'Name should be at least 2 characters.'
  if (!EMAIL_RE.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (!values.subject) errors.subject = 'Please add a subject.'
  if (values.message.length < 10) errors.message = 'Message should be at least 10 characters.'
  for (const [key, max] of Object.entries(LIMITS)) {
    if (values[key].length > max) errors[key] = `Must be at most ${max} characters.`
  }
  return { values, errors }
}

/** POST /api/contact: public. Saves one contact form submission. */
export default handle(async (req, res) => {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST'])
  if (!isJsonRequest(req)) return send(res, 415, { error: 'Send the form as JSON.' })

  const body = await readJson(req)
  if (!body) return send(res, 400, { error: 'The request body is not valid JSON.' })

  // Honeypot: real visitors never see this field. Pretend success so bots move on.
  if (typeof body._gotcha === 'string' && body._gotcha.trim()) return send(res, 201, { ok: true })

  const { values, errors } = validate(body)
  if (Object.keys(errors).length) {
    return send(res, 422, { error: 'Please fix the highlighted fields.', fields: errors })
  }

  await connectDB()
  await Submission.create(values)
  send(res, 201, { ok: true })
})
