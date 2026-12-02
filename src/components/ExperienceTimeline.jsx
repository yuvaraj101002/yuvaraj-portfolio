import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import { staggerParent, staggerChild } from './motion'

/**
 * Vertical timeline of work history.
 * Shows `period` when set, otherwise `duration` — dates are never invented.
 */
export default function ExperienceTimeline({ items = [] }) {
  const listRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 85%', 'end 60%'] })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  if (!items.length) return null

  return (
    <ol ref={listRef} className="relative flex flex-col gap-8 pl-9 sm:gap-10">
      {/* Track + animated gradient line */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-0.5 rounded-full bg-line" />
      <motion.span
        aria-hidden="true"
        style={reduce ? undefined : { scaleY }}
        className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top rounded-full bg-gradient-to-b from-accent via-accent-soft/60 to-transparent"
      />

      {items.map((item, i) => (
        <TimelineEntry key={`${item.company}-${item.role}-${i}`} item={item} reduce={reduce} />
      ))}
    </ol>
  )
}

function TimelineEntry({ item, reduce }) {
  const when = item.period || item.duration
  const responsibilities = item.responsibilities ?? []
  const stack = item.stack ?? []
  const animate = reduce ? {} : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -60px 0px' } }

  return (
    <li className="relative">
      {/* Ringed node */}
      <span
        aria-hidden="true"
        className="absolute top-7 -left-9 flex size-4 items-center justify-center rounded-full border-2 border-accent bg-ink-950 shadow-[0_0_0_6px_rgb(99_102_241/0.12)]"
      >
        <span className="size-1.5 rounded-full bg-accent-soft" />
      </span>

      <Reveal as="article" className="card flex flex-col gap-6 rounded-[20px] p-6 sm:p-7">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-fg-strong sm:text-[22px]">{item.role}</h3>
            <p className="mt-1 text-[15px] text-accent-tint">{item.company}</p>
          </div>
          {when ? (
            <span className="inline-flex shrink-0 items-center rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-[#c9cfdf]">
              {when}
            </span>
          ) : null}
        </header>

        {responsibilities.length ? (
          <motion.ul
            variants={staggerParent}
            {...animate}
            className="grid grid-cols-1 gap-x-7 gap-y-3 text-[15px] leading-relaxed text-fg-muted md:grid-cols-2"
          >
            {responsibilities.map((text) => (
              <motion.li key={text} variants={reduce ? undefined : staggerChild} className="flex gap-2.5">
                <ChevronRight aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-accent-soft" strokeWidth={2.25} />
                <span>{text}</span>
              </motion.li>
            ))}
          </motion.ul>
        ) : null}

        {stack.length ? (
          <ul aria-label={`Tech stack at ${item.company}`} className="flex flex-wrap gap-2 border-t border-line pt-5">
            {stack.map((tech) => (
              <li key={tech} className="chip px-3 py-1.5 text-[13px]">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </Reveal>
    </li>
  )
}
