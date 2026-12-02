import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { jwtVerify, SignJWT } from 'jose'
import mongoose from 'mongoose'

const scryptAsync = promisify(scrypt)
const KEY_LENGTH = 64

const COOKIE_NAME = 'admin_session'
const SESSION_SECONDS = 60 * 60 * 24 * 7 // 7 days

const MAX_FAILED_LOGINS = 5
const LOCKOUT_SECONDS = 15 * 60

// ---------- Passwords ----------

/** Hash format: "scrypt:<salt>:<hash>" (base64url, no "$" so .env files read it as-is). */
export async function hashPassword(password) {
  const salt = randomBytes(16)
  const hash = await scryptAsync(password, salt, KEY_LENGTH)
  return `scrypt:${salt.toString('base64url')}:${hash.toString('base64url')}`
}

async function verifyPassword(password, stored) {
  const [scheme, saltText, hashText] = String(stored).split(':')
  if (scheme !== 'scrypt' || !saltText || !hashText) return false
  const expected = Buffer.from(hashText, 'base64url')
  const actual = await scryptAsync(password, Buffer.from(saltText, 'base64url'), expected.length)
  return timingSafeEqual(actual, expected)
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a))
  const right = Buffer.from(String(b))
  return left.length === right.length && timingSafeEqual(left, right)
}

function adminConfig() {
  const username = process.env.ADMIN_USERNAME
  const passwordHash = process.env.ADMIN_PASSWORD_HASH
  const secret = process.env.JWT_SECRET
  if (!username || !passwordHash || !secret) {
    throw new Error('ADMIN_USERNAME, ADMIN_PASSWORD_HASH and JWT_SECRET must all be set')
  }
  if (secret.length < 32) throw new Error('JWT_SECRET must be at least 32 characters')
  return { username, passwordHash, key: new TextEncoder().encode(secret) }
}

export async function checkCredentials(username, password) {
  const config = adminConfig()
  // Always run scrypt so a wrong username takes as long as a wrong password.
  const passwordOk = await verifyPassword(String(password ?? ''), config.passwordHash)
  return safeEqual(String(username ?? ''), config.username) && passwordOk
}

// ---------- Sessions (JWT in an httpOnly cookie) ----------

function isLocal(req) {
  const host = req.headers.host || ''
  return host.startsWith('localhost') || host.startsWith('127.0.0.1')
}

function cookie(req, value, maxAge) {
  const parts = [`${COOKIE_NAME}=${value}`, 'Path=/api', 'HttpOnly', 'SameSite=Strict', `Max-Age=${maxAge}`]
  if (!isLocal(req)) parts.push('Secure')
  return parts.join('; ')
}

export async function startSession(req, res) {
  const { username, key } = adminConfig()
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(key)
  res.setHeader('Set-Cookie', cookie(req, token, SESSION_SECONDS))
}

export function endSession(req, res) {
  res.setHeader('Set-Cookie', cookie(req, '', 0))
}

function readCookie(req, name) {
  for (const part of (req.headers.cookie || '').split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return ''
}

/** Returns the admin username when the request carries a valid session, otherwise null. */
export async function getSession(req) {
  const token = readCookie(req, COOKIE_NAME)
  if (!token) return null
  const { username, key } = adminConfig()
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ['HS256'] })
    return payload.sub === username ? username : null
  } catch {
    return null
  }
}

// ---------- Login rate limit (stored in MongoDB, works across serverless instances) ----------

const attemptSchema = new mongoose.Schema({
  ip: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  // MongoDB deletes the document automatically once this time passes.
  expiresAt: { type: Date, required: true, expires: 0 },
})
const LoginAttempt = mongoose.models.LoginAttempt ?? mongoose.model('LoginAttempt', attemptSchema)

export function clientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return forwarded || req.socket?.remoteAddress || 'unknown'
}

export async function isLockedOut(ip) {
  const attempt = await LoginAttempt.findOne({ ip }).lean()
  return Boolean(attempt && attempt.count >= MAX_FAILED_LOGINS && attempt.expiresAt > new Date())
}

export async function recordFailedLogin(ip) {
  const expiresAt = new Date(Date.now() + LOCKOUT_SECONDS * 1000)
  await LoginAttempt.updateOne({ ip }, { $inc: { count: 1 }, $set: { expiresAt } }, { upsert: true })
}

export async function clearFailedLogins(ip) {
  await LoginAttempt.deleteOne({ ip })
}
