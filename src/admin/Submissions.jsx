import { Fragment, useCallback, useEffect, useState } from 'react'
import {
  AlertCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  RefreshCw,
  Reply,
  Trash2,
} from 'lucide-react'
import { api, UnauthorizedError } from './api'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

const ghostButton =
  'inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm text-fg-muted transition-colors hover:border-white/25 hover:text-fg-strong disabled:cursor-not-allowed disabled:opacity-50'

export default function Submissions({ username, onSignOut, onUnauthorized }) {
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)
  const [busyId, setBusyId] = useState(null)

  const fail = useCallback(
    (err) => {
      if (err instanceof UnauthorizedError) onUnauthorized()
      else setError(err.message)
    },
    [onUnauthorized],
  )

  // Bumping this re-runs the fetch effect for the current page (Refresh, after a delete).
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let current = true
    api(`/api/submissions?page=${page}`)
      .then((result) => {
        if (!current) return
        // The last item on a page was deleted: step back a page.
        if (!result.items.length && page > 1) return setPage(page - 1)
        setData(result)
        setLoading(false)
      })
      .catch((err) => {
        if (!current) return
        fail(err)
        setLoading(false)
      })
    return () => {
      current = false
    }
  }, [page, reloadKey, fail])

  function reload(nextPage = page) {
    setLoading(true)
    setError('')
    setOpenId(null)
    setPage(nextPage)
    setReloadKey((k) => k + 1)
  }

  async function setRead(item, read) {
    setBusyId(item.id)
    try {
      await api(`/api/submissions?id=${item.id}`, { method: 'PATCH', body: { read } })
      setData((d) => ({
        ...d,
        unread: d.unread + (read === item.read ? 0 : read ? -1 : 1),
        items: d.items.map((x) => (x.id === item.id ? { ...x, read } : x)),
      }))
    } catch (err) {
      fail(err)
    } finally {
      setBusyId(null)
    }
  }

  function toggle(item) {
    const opening = openId !== item.id
    setOpenId(opening ? item.id : null)
    if (opening && !item.read) setRead(item, true)
  }

  async function remove(item) {
    if (!window.confirm(`Delete the message from ${item.name}? This cannot be undone.`)) return
    setBusyId(item.id)
    try {
      await api(`/api/submissions?id=${item.id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      fail(err)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-fg-strong">Contact submissions</h1>
          <p className="mt-1 text-sm text-fg-subtle">
            {data ? `${data.total} total · ${data.unread} unread` : ' '}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={ghostButton} onClick={() => reload()} disabled={loading}>
            <RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Refresh
          </button>
          <button type="button" className={ghostButton} onClick={onSignOut} title={`Signed in as ${username}`}>
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </header>

      {error ? (
        <p role="alert" className="mb-4 flex items-start gap-2 rounded-xl border border-red-400/25 bg-red-400/[0.07] px-4 py-3 text-sm text-red-100">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-300" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      {!data && loading ? (
        <div className="flex items-center justify-center py-24 text-fg-subtle" role="status">
          <Loader2 className="mr-2 size-5 animate-spin" aria-hidden="true" />
          Loading submissions…
        </div>
      ) : data && !data.items.length ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong py-20 text-center">
          <Inbox className="size-8 text-fg-subtle" aria-hidden="true" />
          <p className="text-fg-muted">No submissions yet.</p>
          <p className="text-sm text-fg-subtle">Messages sent from the contact form will show up here.</p>
        </div>
      ) : data ? (
        <div className="overflow-x-auto rounded-2xl border border-line bg-ink-800">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-fg-subtle">
              <tr>
                <th scope="col" className="w-8 px-4 py-3"><span className="sr-only">Status</span></th>
                <th scope="col" className="px-4 py-3 font-medium">Date</th>
                <th scope="col" className="px-4 py-3 font-medium">Name</th>
                <th scope="col" className="px-4 py-3 font-medium">Email</th>
                <th scope="col" className="px-4 py-3 font-medium">Subject</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => {
                const open = openId === item.id
                const strong = item.read ? 'text-fg-muted' : 'font-semibold text-fg-strong'
                return (
                  <Fragment key={item.id}>
                    <tr
                      onClick={() => toggle(item)}
                      className={`cursor-pointer border-b border-line transition-colors hover:bg-white/[0.03] ${open ? 'bg-white/[0.03]' : ''}`}
                    >
                      <td className="px-4 py-3">
                        {item.read ? null : (
                          <span className="block size-2 rounded-full bg-accent-soft" title="Unread">
                            <span className="sr-only">Unread</span>
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-fg-subtle">{dateFormat.format(new Date(item.createdAt))}</td>
                      <td className={`px-4 py-3 ${strong}`}>{item.name}</td>
                      <td className="px-4 py-3 text-fg-muted">{item.email}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={(e) => {
                            e.stopPropagation()
                            toggle(item)
                          }}
                          className={`flex w-full items-center justify-between gap-2 text-left ${strong}`}
                        >
                          <span className="line-clamp-1">{item.subject}</span>
                          <ChevronDown
                            className={`size-4 shrink-0 text-fg-subtle transition-transform ${open ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </td>
                    </tr>
                    {open ? (
                      <tr className="border-b border-line bg-ink-900">
                        <td />
                        <td colSpan={4} className="px-4 pt-3 pb-5">
                          <p className="max-w-3xl whitespace-pre-wrap break-words text-[15px] leading-relaxed text-fg">
                            {item.message}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <a
                              className={ghostButton}
                              href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                            >
                              <Reply className="size-4" aria-hidden="true" />
                              Reply
                            </a>
                            <button
                              type="button"
                              className={ghostButton}
                              disabled={busyId === item.id}
                              onClick={() => setRead(item, !item.read)}
                            >
                              {item.read ? (
                                <Mail className="size-4" aria-hidden="true" />
                              ) : (
                                <MailOpen className="size-4" aria-hidden="true" />
                              )}
                              Mark as {item.read ? 'unread' : 'read'}
                            </button>
                            <button
                              type="button"
                              className={`${ghostButton} hover:border-red-400/50 hover:text-red-200`}
                              disabled={busyId === item.id}
                              onClick={() => remove(item)}
                            >
                              <Trash2 className="size-4" aria-hidden="true" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : null}

      {data && data.pages > 1 ? (
        <nav aria-label="Pages" className="mt-4 flex items-center justify-end gap-3 text-sm text-fg-subtle">
          <button type="button" className={ghostButton} disabled={page <= 1 || loading} onClick={() => reload(page - 1)}>
            <ChevronLeft className="size-4" aria-hidden="true" />
            Newer
          </button>
          <span>
            Page {data.page} of {data.pages}
          </span>
          <button
            type="button"
            className={ghostButton}
            disabled={page >= data.pages || loading}
            onClick={() => reload(page + 1)}
          >
            Older
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </main>
  )
}
