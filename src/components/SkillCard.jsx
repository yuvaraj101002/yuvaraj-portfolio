import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import Icon from './Icon'

/* Static class maps — Tailwind can only see complete class strings. */
const TILE = {
  indigo: 'bg-accent-soft/15 text-accent-tint',
  blue: 'bg-electric/15 text-[#9cc5fb]',
  green: 'bg-[rgb(34_197_94/0.12)] text-[#86e0a8]',
  violet: 'bg-violet/15 text-[#d3c4fd]',
  neutral: 'bg-white/[0.06] text-fg',
}

const WASH = {
  indigo: 'bg-[linear-gradient(160deg,rgb(99_102_241/0.12),rgb(13_18_34/0.6)_60%)]',
  blue: 'bg-[linear-gradient(200deg,rgb(59_130_246/0.12),rgb(13_18_34/0.6)_60%)]',
  green: 'bg-[linear-gradient(160deg,rgb(34_197_94/0.10),rgb(13_18_34/0.6)_60%)]',
  violet: 'bg-[linear-gradient(160deg,rgb(167_139_250/0.12),rgb(13_18_34/0.6)_60%)]',
  neutral: 'bg-[linear-gradient(160deg,rgb(255_255_255/0.04),rgb(13_18_34/0.6)_60%)]',
}

const SPOT = {
  indigo: 'rgb(129 140 248 / 0.14)',
  blue: 'rgb(96 165 250 / 0.14)',
  green: 'rgb(34 197 94 / 0.11)',
  violet: 'rgb(167 139 250 / 0.14)',
  neutral: 'rgb(255 255 255 / 0.07)',
}

/**
 * One bento cell of the Skills grid.
 * Wide cards (span 2 / 'full') get a tone gradient wash; 'full' uses a
 * horizontal header + chips layout.
 */
export default function SkillCard({ category, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { id, title, lucide, tone = 'neutral', span = 1, skills = [] } = category
  const isWide = span !== 1
  const isFull = span === 'full'
  const headingId = `skill-${id}-title`

  function handleMouseMove(event) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      ref={ref}
      aria-labelledby={headingId}
      onMouseMove={reduce ? undefined : handleMouseMove}
      style={{ '--spot': SPOT[tone] ?? SPOT.neutral }}
      className={`group relative isolate flex h-full min-w-0 overflow-hidden rounded-[var(--radius-card)] border border-line transition-colors duration-300 hover:border-line-strong ${
        isWide ? (WASH[tone] ?? WASH.neutral) : 'bg-ink-800/60'
      } ${
        isFull
          ? 'flex-col gap-5 p-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:px-7 sm:py-6'
          : 'flex-col gap-5 p-6 sm:p-7'
      } ${className}`}
    >
      {reduce ? null : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--spot), transparent 70%)',
          }}
        />
      )}

      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${TILE[tone] ?? TILE.neutral}`}
        >
          <Icon name={lucide} className="size-5" strokeWidth={1.75} />
        </span>
        <h3 id={headingId} className="text-lg font-semibold tracking-[-0.01em] text-fg-strong">
          {title}
        </h3>
      </div>

      <ul className="flex min-w-0 flex-wrap gap-2" aria-label={`${title} skills`}>
        {skills.map((skill) => {
          const SkillIcon = skill.icon
          return (
            <li
              key={skill.name}
              className="chip group/chip min-h-10 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-white/[0.06] motion-reduce:hover:translate-y-0"
            >
              {SkillIcon ? (
                <SkillIcon
                  aria-hidden="true"
                  focusable="false"
                  className="size-4 shrink-0 text-fg-subtle transition-colors duration-200 group-hover/chip:text-fg-strong"
                />
              ) : null}
              <span>{skill.name}</span>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
