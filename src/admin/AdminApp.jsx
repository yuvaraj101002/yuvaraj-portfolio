import { useCallback, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { api } from './api'
import LoginForm from './LoginForm'
import Submissions from './Submissions'

export default function AdminApp() {
  // checking | signed-out | signed-in
  const [state, setState] = useState('checking')
  const [username, setUsername] = useState('')

  useEffect(() => {
    document.title = 'Admin — Submissions'
    let robots = document.querySelector('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.append(robots)
    }
    robots.content = 'noindex, nofollow'

    api('/api/me')
      .then((data) => {
        setUsername(data.username)
        setState('signed-in')
      })
      .catch(() => setState('signed-out'))
  }, [])

  const handleUnauthorized = useCallback(() => setState('signed-out'), [])

  async function signOut() {
    try {
      await api('/api/logout', { method: 'POST' })
    } finally {
      setUsername('')
      setState('signed-out')
    }
  }

  return (
    <div className="min-h-screen bg-ink-950 font-sans text-fg">
      {state === 'checking' ? (
        <div className="flex min-h-screen items-center justify-center text-fg-subtle" role="status">
          <Loader2 className="mr-2 size-5 animate-spin" aria-hidden="true" />
          Loading…
        </div>
      ) : state === 'signed-out' ? (
        <LoginForm
          onSignedIn={(name) => {
            setUsername(name)
            setState('signed-in')
          }}
        />
      ) : (
        <Submissions username={username} onSignOut={signOut} onUnauthorized={handleUnauthorized} />
      )}
    </div>
  )
}
