import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, Send } from 'lucide-react'
import { contact, socials } from '../data/profile'
import { EASE } from './motion'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const FIELDS = {
  name: { label: 'Name', max: 100 },
  email: { label: 'Email', max: 254 },
  subject: { label: 'Subject', max: 150 },
  message: { label: 'Message', max: 5000 },
}

const EMPTY = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length < 2) errors.name = 'Name should be at least 2 characters.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address, like you@company.com.'

  if (!subject) errors.subject = 'Please add a subject.'

  if (!message) errors.message = 'Please write a message.'
  else if (message.length < 10) errors.message = 'Message should be at least 10 characters.'

  return errors
}

function buildMailto(values) {
  const subject = values.subject.trim() || 'Hello'
  const body = `${values.message.trim()}\n\n— ${values.name.trim()}${values.email.trim() ? ` (${values.email.trim()})` : ''}`
  return `mailto:${socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const inputBase =
  'block min-h-12 w-full rounded-xl border bg-ink-950/60 px-3.5 py-3 text-[15px] leading-6 text-fg-strong placeholder:text-fg-subtle/70 transition-colors duration-200 outline-none focus-visible:outline-none focus:border-accent-soft focus:ring-2 focus:ring-accent/60 disabled:opacity-60'

export default function ContactForm() {
  const uid = useId()
  const formRef = useRef(null)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  // idle | submitting | success | error
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')

  const configured = Boolean(contact.formspreeId)
  const submitting = status === 'submitting'
  const id = (name) => `${uid}-${name}`

  function handleChange(event) {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    const firstInvalid = Object.keys(FIELDS).find((key) => nextErrors[key])
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus()
      return
    }

    // No Formspree ID configured: never pretend to send — hand off to the mail client.
    if (!configured) {
      window.location.href = buildMailto(values)
      return
    }

    setStatus('submitting')
    setServerError('')

    try {
      const response = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(formRef.current),
      })

      if (response.ok) {
        setStatus('success')
        setValues(EMPTY)
        setErrors({})
        setTouched({})
        formRef.current?.reset()
        return
      }

      let message = ''
      try {
        const data = await response.json()
        if (Array.isArray(data?.errors) && data.errors.length) {
          message = data.errors.map((e) => e.message).filter(Boolean).join(' ')
        } else if (typeof data?.error === 'string') {
          message = data.error
        }
      } catch {
        // response had no JSON body
      }
      setServerError(message || `The form service responded with an error (${response.status}).`)
      setStatus('error')
    } catch {
      setServerError('Network error — your message could not be sent. Check your connection and try again.')
      setStatus('error')
    }
  }

  const fieldProps = (name, extra = {}) => {
    const invalid = Boolean(touched[name] && errors[name])
    return {
      id: id(name),
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      required: true,
      maxLength: FIELDS[name].max,
      disabled: submitting,
      'aria-invalid': invalid || undefined,
      'aria-describedby': invalid ? id(`${name}-error`) : undefined,
      className: `${inputBase} ${invalid ? 'border-red-400/70' : 'border-line-strong hover:border-white/20'} ${extra.className ?? ''}`,
    }
  }

  const renderField = (name, control) => {
    const invalid = Boolean(touched[name] && errors[name])
    return (
      <div className="flex min-w-0 flex-col gap-2">
        <label htmlFor={id(name)} className="text-[13px] font-medium text-[#c9cfdf]">
          {FIELDS[name].label}
        </label>
        {control}
        {invalid ? (
          <p id={id(`${name}-error`)} className="flex items-start gap-1.5 text-[13px] leading-snug text-red-300">
            <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
            {errors[name]}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      aria-label="Contact form"
      className="relative flex min-w-0 flex-col gap-4"
    >
      {!configured ? (
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-sm leading-relaxed text-amber-100/90"
        >
          <Info className="mt-0.5 size-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p>
            Contact form not configured yet — set <code className="font-mono text-[13px]">VITE_FORMSPREE_ID</code> in{' '}
            <code className="font-mono text-[13px]">.env</code>. Submitting will open your email app with your message
            prefilled.
          </p>
        </div>
      ) : null}

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('gotcha')}>Leave this field empty</label>
        <input type="text" id={id('gotcha')} name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {renderField(
          'name',
          <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps('name')} />,
        )}
        {renderField(
          'email',
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="you@company.com"
            {...fieldProps('email')}
          />,
        )}
      </div>

      {renderField(
        'subject',
        <input type="text" autoComplete="off" placeholder="What's this about?" {...fieldProps('subject')} />,
      )}

      {renderField(
        'message',
        <textarea
          rows={6}
          autoComplete="off"
          placeholder="Tell me about your project…"
          {...fieldProps('message', { className: 'min-h-36 resize-y py-3' })}
        />,
      )}

      <input type="hidden" name="_subject" value={values.subject ? `Portfolio: ${values.subject}` : 'Portfolio contact'} />

      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-fg-subtle">
          {configured ? 'All fields are required.' : 'Opens your default email app.'}
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[15px] font-semibold text-white shadow-[0_8px_30px_-8px_rgb(99_102_241/0.6)] transition-[background-color,transform] duration-200 hover:bg-[#5558e8] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : configured ? (
            <>
              Send message
              <Send className="size-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Send via email
              <Mail className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status" className="min-h-0">
        <AnimatePresence initial={false} mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-3 text-sm leading-relaxed text-emerald-100"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <p>Thanks — your message has been sent. I&apos;ll get back to you soon.</p>
            </motion.div>
          ) : null}
          {status === 'error' ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex items-start gap-3 rounded-xl border border-red-400/25 bg-red-400/[0.07] px-4 py-3 text-sm leading-relaxed text-red-100"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-300" aria-hidden="true" />
              <p>
                {serverError}{' '}
                <a
                  href={buildMailto(values)}
                  className="font-medium text-white underline decoration-red-300/60 underline-offset-4 hover:decoration-white"
                >
                  Email me directly instead
                </a>
                .
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  )
}
