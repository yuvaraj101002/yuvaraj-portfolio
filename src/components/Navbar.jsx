import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { EASE } from './motion'

const MENU_ID = 'mobile-menu'

/** Tracks which section is currently in the middle band of the viewport. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}

const SECTION_IDS = navLinks.map((l) => l.id)

export default function Navbar() {
  const reduce = useReducedMotion()
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Stronger bar after a bit of scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: Escape to close, lock body scroll, auto-close at lg.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = (e) => {
      if (e.matches) setOpen(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 px-3 pt-4 sm:px-6">
      <motion.nav
        aria-label="Primary"
        initial={reduce ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-2xl border py-2 pr-2 pl-4 backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 sm:pl-5 ${
          scrolled || open
            ? 'border-line-strong bg-ink-800/90 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]'
            : 'border-line bg-ink-800/70'
        }`}
      >
        <a
          href="#home"
          onClick={close}
          className="flex min-h-11 items-center gap-2.5 rounded-lg text-[15px] font-semibold tracking-tight text-fg-strong"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center rounded-[9px] bg-gradient-to-br from-accent to-[#3b82f6] font-mono text-[13px] text-white"
          >
            {profile.initials}
          </span>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex min-h-11 items-center rounded-lg px-3 transition-colors ${
                    isActive ? 'text-fg-strong' : 'text-fg-muted hover:text-fg-strong'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-x-0 inset-y-1.5 -z-10 rounded-lg bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download
            className="hidden min-h-11 items-center gap-2 rounded-[10px] bg-white px-4 text-sm font-semibold text-[#0b1020] transition-colors hover:bg-accent-tint sm:inline-flex"
          >
            <Download aria-hidden="true" className="size-4" />
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line text-fg transition-colors hover:border-line-strong hover:bg-white/[0.04] lg:hidden"
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden="true"
              onClick={close}
              className="fixed inset-0 -z-10 bg-ink-950/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              key="panel"
              id={MENU_ID}
              className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[1200px] overflow-y-auto rounded-2xl border border-line-strong bg-ink-800/95 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md lg:hidden"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <ul className="flex flex-col">
                {navLinks.map((link) => {
                  const isActive = active === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={close}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex min-h-12 items-center rounded-xl px-4 text-base transition-colors ${
                          isActive
                            ? 'bg-white/[0.06] text-fg-strong'
                            : 'text-fg-muted hover:bg-white/[0.03] hover:text-fg-strong'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-2 border-t border-line p-2 pt-3">
                <a
                  href={profile.resumeUrl}
                  download
                  onClick={close}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#0b1020] transition-colors hover:bg-accent-tint"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
