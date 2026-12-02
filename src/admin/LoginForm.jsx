import { useState } from 'react'
import { AlertCircle, Loader2, Lock } from 'lucide-react'
import { api } from './api'

const input =
  'block min-h-12 w-full rounded-xl border border-line-strong bg-ink-900 px-3.5 py-3 text-[15px] text-fg-strong outline-none transition-colors hover:border-white/20 focus:border-accent-soft focus:ring-2 focus:ring-accent/60 disabled:opacity-60'

export default function LoginForm({ onSignedIn }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const data = await api('/api/login', { method: 'POST', body: { username, password } })
      onSignedIn(data.username)
    } catch (err) {
      setError(err.message)
      setPassword('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        aria-label="Admin sign in"
        className="w-full max-w-sm rounded-2xl border border-line bg-ink-800 p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
            <Lock className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-semibold text-fg-strong">Admin sign in</h1>
            <p className="text-sm text-fg-subtle">Contact form submissions</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-[13px] font-medium text-fg-muted">
            Username
            <input
              className={input}
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={username}
              disabled={busy}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-2 text-[13px] font-medium text-fg-muted">
            Password
            <input
              className={input}
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              disabled={busy}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error ? (
            <p role="alert" className="flex items-start gap-1.5 text-sm text-red-300">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#5558e8] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </div>
      </form>
    </main>
  )
}
