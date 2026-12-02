import { motion, useReducedMotion } from 'framer-motion'
import { Monitor, Server, Database, Cloud, Code2 } from 'lucide-react'
import { about } from '../data/profile'
import Reveal from '../components/Reveal'
import { staggerParent, staggerChild } from '../components/motion'
import SectionHeading from '../components/SectionHeading'

/** Icon per highlight label; falls back by position, then to a generic glyph. */
const ICON_BY_LABEL = { Frontend: Monitor, Backend: Server, Data: Database, Cloud }
const ICON_ORDER = [Monitor, Server, Database, Cloud]

function HighlightTile({ label, value, index }) {
  const TileIcon = ICON_BY_LABEL[label] ?? ICON_ORDER[index] ?? Code2
  return (
    <motion.li
      variants={staggerChild}
      className="group relative flex h-full flex-col gap-4 rounded-2xl border border-line bg-white/[0.02] p-5 transition-[border-color,background-color,transform] duration-300 ease-out hover:border-line-strong hover:bg-white/[0.035] motion-safe:hover:-translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className="inline-flex size-9 items-center justify-center rounded-[10px] border border-line bg-accent/10 text-accent-tint transition-colors duration-300 group-hover:border-accent/40 group-hover:text-fg-strong"
      >
        <TileIcon className="size-[18px]" strokeWidth={1.75} />
      </span>
      <div>
        <p className="text-[13px] text-fg-subtle">{label}</p>
        <p className="mt-1.5 text-[15px] leading-snug font-medium text-fg-strong">{value}</p>
      </div>
    </motion.li>
  )
}

export default function About() {
  const reduce = useReducedMotion()
  const { title, lead, paragraphs = [], current, highlights = [] } = about

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="about-heading" index="01" label="About" title={title} />
          <Reveal delay={0.1} className="mt-8 hidden items-center gap-3 lg:flex" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
            <span className="font-mono text-[11px] tracking-[0.14em] text-fg-subtle uppercase">Full stack · end to end</span>
          </Reveal>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <Reveal>
            <p className="max-w-[34ch] text-xl leading-normal font-normal tracking-[-0.01em] text-pretty text-fg-strong sm:max-w-none sm:text-2xl">
              {lead}
            </p>
          </Reveal>

          <Reveal delay={0.05} className="relative max-w-[65ch] border-l border-line pl-5 sm:pl-6">
            <span
              aria-hidden="true"
              className="absolute top-1 -left-px h-10 w-px bg-gradient-to-b from-accent-soft to-transparent"
            />
            <div className="flex flex-col gap-5 text-base leading-relaxed text-fg-muted sm:text-[17px] sm:leading-[1.75]">
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {current ? (
                <p>
                  {current.before}
                  <strong className="font-medium text-fg-strong [background:linear-gradient(transparent_62%,rgb(99_102_241/0.28)_62%)] [box-decoration-break:clone] px-0.5">
                    {current.product}
                  </strong>
                  {current.after}
                </p>
              ) : null}
            </div>
          </Reveal>

          {highlights.length ? (
            <motion.ul
              aria-label="Technology highlights"
              className="mt-4 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 xl:grid-cols-4"
              variants={staggerParent}
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            >
              {highlights.map((item, i) => (
                <HighlightTile key={item.label} index={i} {...item} />
              ))}
            </motion.ul>
          ) : null}
        </div>
      </div>
    </section>
  )
}
