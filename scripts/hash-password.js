/**
 * Prints the ADMIN_PASSWORD_HASH and a fresh JWT_SECRET for your .env / Vercel settings.
 *
 *   npm run hash-password
 *
 * The password is typed at a prompt (not as an argument) so it does not end up in your shell history.
 */
import { randomBytes } from 'node:crypto'
import { createInterface } from 'node:readline/promises'
import { hashPassword } from '../server/auth.js'

const rl = createInterface({ input: process.stdin, output: process.stdout })
const password = await rl.question('Admin password (at least 12 characters): ')
rl.close()

if (password.length < 12) {
  console.error('Password is too short. Use at least 12 characters.')
  process.exit(1)
}

console.log('\nAdd these to .env (local) and to Vercel > Project > Settings > Environment Variables:\n')
console.log(`ADMIN_PASSWORD_HASH=${await hashPassword(password)}`)
console.log(`JWT_SECRET=${randomBytes(48).toString('base64url')}`)
