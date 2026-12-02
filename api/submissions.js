import mongoose from 'mongoose'
import { getSession } from '../server/auth.js'
import { connectDB } from '../server/db.js'
import { getQuery, handle, isJsonRequest, methodNotAllowed, readJson, send } from '../server/http.js'
import { Submission } from '../server/models/Submission.js'

const PAGE_SIZE = 25

/**
 * Admin only.
 *   GET    /api/submissions?page=1   list, newest first
 *   PATCH  /api/submissions?id=...   body { read: true | false }
 *   DELETE /api/submissions?id=...   delete one
 */
export default handle(async (req, res) => {
  if (!(await getSession(req))) return send(res, 401, { error: 'Not signed in.' })

  await connectDB()
  const query = getQuery(req)

  if (req.method === 'GET') {
    const page = Math.max(1, Number.parseInt(query.get('page'), 10) || 1)
    const [items, total, unread] = await Promise.all([
      Submission.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .lean(),
      Submission.countDocuments(),
      Submission.countDocuments({ read: false }),
    ])
    return send(res, 200, {
      items: items.map(({ _id, __v, ...rest }) => ({ id: String(_id), ...rest })),
      total,
      unread,
      page,
      pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    })
  }

  if (req.method !== 'PATCH' && req.method !== 'DELETE') {
    return methodNotAllowed(res, ['GET', 'PATCH', 'DELETE'])
  }

  const id = query.get('id')
  if (!id || !mongoose.isValidObjectId(id)) return send(res, 400, { error: 'Missing or invalid id.' })

  if (req.method === 'DELETE') {
    const deleted = await Submission.findByIdAndDelete(id)
    if (!deleted) return send(res, 404, { error: 'Submission not found.' })
    return send(res, 200, { ok: true })
  }

  if (!isJsonRequest(req)) return send(res, 415, { error: 'Send the update as JSON.' })
  const body = await readJson(req)
  if (typeof body?.read !== 'boolean') return send(res, 400, { error: 'Body must be { "read": true | false }.' })

  const { matchedCount } = await Submission.updateOne({ _id: id }, { read: body.read })
  if (!matchedCount) return send(res, 404, { error: 'Submission not found.' })
  send(res, 200, { ok: true })
})
