import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Icon from '../components/Icon'
import { staggerParent, staggerChild } from '../components/motion'
import { services } from '../data/profile'

const HEADING_ID = 'services-heading'

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby={HEADING_ID}>
      <div className="container-page flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          id={HEADING_ID}
          index="05"
          label="What I do"
          title="End-to-end, from pixel to pipeline"
        />

        <motion.ul
          role="list"
          className="grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        >
          {services.map((service, i) => (
            <motion.li
              key={service.title}
              variants={staggerChild}
              className="group relative isolate flex flex-col gap-4 overflow-hidden bg-ink-900 p-7 sm:p-8"
            >
              {/* Hover glow (decorative) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_70%_at_50%_0%,rgb(99_102_241/0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent-soft/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-xl border border-line bg-white/[0.03] text-fg-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:text-accent-tint"
                >
                  <Icon name={service.icon} className="size-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs text-fg-subtle" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-2 text-[1.1875rem] leading-snug font-semibold tracking-[-0.01em] text-fg-strong">
                {service.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-fg-muted">{service.description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
