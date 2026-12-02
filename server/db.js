import mongoose from 'mongoose'

/**
 * Serverless functions are frozen and reused between requests, so the
 * connection is cached on globalThis instead of reconnecting every time.
 */
const cache = (globalThis.__mongoose ??= { conn: null, promise: null })

export async function connectDB() {
  if (cache.conn) return cache.conn

  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI is not set')

  cache.promise ??= mongoose
    .connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 8000 })
    .catch((error) => {
      cache.promise = null
      throw error
    })

  cache.conn = await cache.promise
  return cache.conn
}
