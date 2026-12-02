import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Download, Mail, Code2 } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiReact, SiNodedotjs, SiExpress, SiPostgresql, SiMongodb } from 'react-icons/si'
import { TbBrandAzure } from 'react-icons/tb'
import { profile, socials } from '../data/profile'
import { EASE } from '../components/motion'
import CodeWindow from '../components/CodeWindow'

/** Logo + tint for each core-stack name (falls back to a neutral chip). */
const STACK_META = {
  React: { icon: SiReact, cls: 'bg-[#61dafb]/10 text-[#8be3fb]' },
  'Node.js': { icon: SiNodedotjs, cls: 'bg-[#84cc16]/10 text-[#b5e46b]' },
  Express: { icon: SiExpress, cls: 'bg-white/[0.06] text-[#d5dae6]' },
  PostgreSQL: { icon: SiPostgresql, cls: 'bg-electric/[0.12] text-[#9cc5fb]' },
  MongoDB: { icon: SiMongodb, cls: 'bg-[#22c55e]/10 text-[#86e0a8]' },
  Azure: { icon: TbBrandAzure, cls: 'bg-accent-soft/[0.14] text-accent-tint' },
}
const FALLBACK_META = { icon: Code2, cls: 'bg-white/[0.06] text-[#d5dae6]' }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}
const visual = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE, delay: 0.25 } },
}

const iconLinkCls =
  'inline-flex size-11 items-center justify-center rounded-xl border border-white/10 text-[#c9cfdf] transition-colors hover:border-line-strong hover:bg-white/[0.04] hover:text-fg-strong'

/** Intro copy with the focus terms emphasised. */
function Intro() {
  const { intro, focus } = profile
  const base = intro.replace(/\.\s*$/, '')
  return (
    <>
      {base}
      {focus.length ? ' — specialising in ' : '.'}
      {focus.map((term, i) => (
        <span key={term}>
          <span className="font-medium text-fg-strong">{term}</span>
          {i < focus.length - 2 ? ', ' : i === focus.length - 2 ? ' and ' : '.'}
        </span>
      ))}
    </>
  )
}

function Portrait() {
  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={168}
        height={200}
        className="h-full w-full rounded-[var(--radius-card)] border border-white/10 object-cover"
      />
    )
  }
  return (
    <div
      role="img"
      aria-label="Profile photo placeholder"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-[linear-gradient(160deg,var(--color-ink-700),var(--color-ink-800))]"
    >
      <span
        aria-hidden="true"
        className="absolute -top-10 left-1/2 size-32 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="relative grid size-16 place-items-center rounded-full border border-line-strong bg-white/[0.04] text-xl font-semibold tracking-[-0.02em] text-accent-tint sm:size-20 sm:text-2xl"
      >
        {profile.initials}
      </span>
      <span aria-hidden="true" className="relative mt-4 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase">
        {profile.name}
      </span>
    </div>
  )
}

function CoreStack() {
  return (
    <div className="card flex min-w-0 flex-1 flex-col justify-between gap-4 bg-ink-800/70 p-4 sm:p-5">
      <p className="font-mono text-[11px] tracking-[0.1em] text-fg-subtle uppercase">Core stack</p>
      <ul className="flex flex-wrap gap-1.5" aria-label="Core technologies">
        {profile.coreStack.map((name) => {
          const { icon: Logo, cls } = STACK_META[name] ?? FALLBACK_META
          return (
            <li key={name} className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs ${cls}`}>
              <Logo aria-hidden="true" className="size-3.5 shrink-0" />
              {name}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Right-hand composition with a gentle mouse-parallax tilt (mouse only, off under reduced motion). */
function Composition() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { stiffness: 120, damping: 18, mass: 0.4 }
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), spring)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), spring)

  const handleMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div variants={visual} className="relative min-w-0 [perspective:1200px]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-1/3 -z-10 h-2/3 rounded-full bg-accent/20 blur-[90px]"
      />
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="flex flex-col gap-4"
      >
        <div className="flex items-stretch gap-3 sm:gap-4">
          <div className="h-[168px] w-[124px] shrink-0 sm:h-[200px] sm:w-[168px]">
            <Portrait />
          </div>
          <CoreStack />
        </div>
        <CodeWindow delay={0.8} />
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const socialLinks = [
    socials.github && { href: socials.github, label: 'GitHub', icon: FaGithub, external: true },
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn', icon: FaLinkedin, external: true },
    socials.email && { href: `mailto:${socials.email}`, label: 'Email', icon: Mail, external: false },
  ].filter(Boolean)

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-page grid items-center gap-14 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:pt-20 lg:pb-28"
      >
        <div className="flex min-w-0 flex-col gap-7">
          <motion.p
            variants={item}
            className="inline-flex max-w-full items-center gap-2.5 self-start rounded-full border border-accent-soft/30 bg-accent/[0.08] py-1.5 pr-3.5 pl-1.5 text-[13px] text-accent-tint"
          >
            <span className="shrink-0 rounded-full bg-accent-soft/20 px-2.5 py-0.5 font-mono text-xs text-fg-strong">
              {profile.experienceShort}
            </span>
            <span className="min-w-0">
              {profile.role} · {profile.company}
            </span>
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-balance text-fg-strong"
          >
            {profile.headline.lead} <span className="text-gradient">{profile.headline.highlight}</span>
          </motion.h1>

          <motion.p variants={item} className="max-w-[560px] text-base leading-[1.7] text-fg-muted sm:text-lg">
            <Intro />
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-accent px-5.5 text-[15px] font-semibold text-white shadow-[0_8px_30px_-10px_rgba(99,102,241,0.8)] transition-colors hover:bg-accent-soft"
            >
              View My Work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-line-strong bg-white/[0.03] px-5.5 text-[15px] font-medium text-fg-strong transition-colors hover:border-white/25 hover:bg-white/[0.06]"
            >
              <Download aria-hidden="true" className="size-4" />
              Download Resume
            </a>
          </motion.div>

          {socialLinks.length ? (
            <motion.ul variants={item} className="flex items-center gap-2.5" aria-label="Social links">
              {socialLinks.map(({ href, label, icon: SocialIcon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className={iconLinkCls}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <SocialIcon aria-hidden="true" className="size-[18px]" />
                  </a>
                </li>
              ))}
            </motion.ul>
          ) : null}
        </div>

        <Composition />
      </motion.div>
    </section>
  )
}
