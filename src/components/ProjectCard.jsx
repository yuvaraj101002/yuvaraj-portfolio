import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import { EASE } from './motion'

/** Static class maps (Tailwind needs full class strings at build time). */
const TONES = {
  indigo: {
    wash: 'bg-[linear-gradient(180deg,rgba(99,102,241,0.12),rgba(13,18,34,0.72)_42%)]',
    glow: 'bg-accent/25',
    visualWash: 'bg-[linear-gradient(135deg,rgba(99,102,241,0.22),rgba(13,18,34,0.1)_70%)]',
    eyebrow: 'text-accent-tint',
    pill: 'bg-accent-soft/15 text-accent-tint ring-accent-soft/25',
    check: 'bg-accent-soft/15 text-accent-tint',
    dash: 'bg-accent-soft/70',
    badge: 'bg-accent-soft/10 text-accent-tint border-accent-soft/20',
    hoverBorder: 'hover:border-accent-soft/35 focus-within:border-accent-soft/35',
    link: 'bg-accent text-white hover:bg-accent-soft',
  },
  green: {
    wash: 'bg-[linear-gradient(180deg,rgba(52,211,153,0.08),rgba(13,18,34,0.72)_42%)]',
    glow: 'bg-emerald-400/20',
    visualWash: 'bg-[linear-gradient(135deg,rgba(34,197,94,0.18),rgba(13,18,34,0.1)_70%)]',
    eyebrow: 'text-[#86e0a8]',
    pill: 'bg-emerald-400/12 text-[#a7f0c4] ring-emerald-400/25',
    check: 'bg-emerald-400/12 text-[#86e0a8]',
    dash: 'bg-emerald-400/70',
    badge: 'bg-emerald-400/[0.08] text-[#b6f2cd] border-emerald-400/20',
    hoverBorder: 'hover:border-emerald-400/30 focus-within:border-emerald-400/30',
    link: 'bg-emerald-500 text-ink-950 hover:bg-emerald-400',
  },
  violet: {
    wash: 'bg-[linear-gradient(180deg,rgba(167,139,250,0.10),rgba(13,18,34,0.72)_42%)]',
    glow: 'bg-violet/25',
    visualWash: 'bg-[linear-gradient(135deg,rgba(167,139,250,0.24),rgba(13,18,34,0.1)_70%)]',
    eyebrow: 'text-[#d3c4fd]',
    pill: 'bg-violet/15 text-[#ddd1fe] ring-violet/25',
    check: 'bg-violet/15 text-[#d3c4fd]',
    dash: 'bg-violet/70',
    badge: 'bg-violet/10 text-[#ddd1fe] border-violet/20',
    hoverBorder: 'hover:border-violet/35 focus-within:border-violet/35',
    link: 'bg-violet text-ink-950 hover:bg-[#c4b5fd]',
  },
}

const HOVER_SPRING = { duration: 0.45, ease: EASE }

function Meta({ project, t }) {
  return (
    <div className={`flex items-center gap-2.5 font-mono text-xs tracking-[0.1em] uppercase ${t.eyebrow}`}>
      <span className={`rounded-full px-2.5 py-1 ring-1 ring-inset ${t.pill}`}>{project.index}</span>
      <span>{project.category}</span>
    </div>
  )
}

function Features({ items, t, columns = false }) {
  if (!items?.length) return null
  return (
    <ul
      aria-label="Key features"
      className={`grid gap-x-5 gap-y-2.5 text-sm text-[#d5dae6] ${columns ? 'sm:grid-cols-2' : ''}`}
    >
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5">
          <span className={`mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full ${t.check}`}>
            <Check aria-hidden="true" className="size-3" strokeWidth={2.75} />
          </span>
          <span className="leading-snug">{f}</span>
        </li>
      ))}
    </ul>
  )
}

function Tech({ items, t }) {
  if (!items?.length) return null
  return (
    <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
      {items.map((x) => (
        <li key={x} className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${t.badge}`}>
          {x}
        </li>
      ))}
    </ul>
  )
}

function VisitLink({ project, t }) {
  if (!project.link) return null
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.title} (opens in a new tab)`}
      className={`inline-flex min-h-11 items-center gap-2 self-start rounded-xl px-5 text-sm font-semibold transition-colors ${t.link}`}
    >
      Visit
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  )
}

export default function ProjectCard({ project, variant = 'compact' }) {
  const reduce = useReducedMotion()
  const t = TONES[project.tone] ?? TONES.indigo
  const featured = variant === 'featured'
  const titleId = `project-${project.id}-title`

  // Variants propagate from the article to the visual on hover.
  const cardMotion = reduce
    ? {}
    : {
        initial: 'rest',
        animate: 'rest',
        whileHover: 'hover',
        variants: { rest: { y: 0 }, hover: { y: -4 } },
        transition: HOVER_SPRING,
      }
  const visualMotion = reduce
    ? {}
    : {
        variants: {
          rest: { scale: 1, x: 0, y: 0 },
          hover: featured ? { scale: 1.03, x: -8, y: -8 } : { scale: 1.03, y: -6 },
        },
        transition: HOVER_SPRING,
      }

  const shell = `group relative isolate h-full overflow-hidden border border-line transition-[border-color,box-shadow] duration-300 hover:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ${t.hoverBorder} ${t.wash}`

  if (featured) {
    return (
      <motion.article
        aria-labelledby={titleId}
        className={`${shell} grid rounded-[28px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]`}
        {...cardMotion}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-32 -left-24 -z-10 size-80 rounded-full blur-3xl opacity-60 ${t.glow}`}
        />

        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <Meta project={project} t={t} />
          <h3
            id={titleId}
            className="text-[clamp(1.75rem,3.2vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-fg-strong"
          >
            {project.title}
          </h3>
          <p className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-[17px]">{project.description}</p>

          <Features items={project.features} t={t} columns />

          {project.contributions?.length ? (
            <div className="rounded-2xl border border-line bg-ink-950/50 p-5">
              <h4 className="font-mono text-[11px] tracking-[0.12em] text-fg-subtle uppercase">My contributions</h4>
              <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-[#c9cfdf]">
                {project.contributions.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <span aria-hidden="true" className={`mt-[9px] h-px w-3 shrink-0 ${t.dash}`} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <Tech items={project.tech} t={t} />
          <VisitLink project={project} t={t} />
        </div>

        {/* Visual: bleeds off the right + bottom edges on desktop */}
        <div className="relative flex items-end px-5 pt-2 sm:px-10 lg:px-0 lg:pt-10 lg:pl-2">
          <motion.div
            className="h-[300px] w-full origin-bottom-right sm:h-[380px] lg:h-[460px]"
            {...visualMotion}
          >
            <ProjectVisual
              project={project}
              className="rounded-t-[18px] border border-b-0 border-white/10 shadow-[0_-20px_60px_-30px_rgba(99,102,241,0.45)] lg:rounded-tr-none lg:border-r-0"
            />
          </motion.div>
        </div>
      </motion.article>
    )
  }

  const features = project.features?.slice(0, 6)

  return (
    <motion.article
      aria-labelledby={titleId}
      className={`${shell} flex flex-col rounded-3xl bg-ink-800/70`}
      {...cardMotion}
    >
      <div className={`relative h-[220px] shrink-0 overflow-hidden border-b border-line ${t.visualWash}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        <motion.div
          className="absolute inset-x-6 top-6 -bottom-px origin-bottom sm:inset-x-10"
          {...visualMotion}
        >
          <ProjectVisual
            project={project}
            className="rounded-t-2xl border border-b-0 border-white/10 shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.8)]"
          />
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <Meta project={project} t={t} />
        <h3 id={titleId} className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-fg-strong">
          {project.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-fg-muted">{project.description}</p>
        <Features items={features} t={t} />
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <Tech items={project.tech} t={t} />
          <VisitLink project={project} t={t} />
        </div>
      </div>
    </motion.article>
  )
}
