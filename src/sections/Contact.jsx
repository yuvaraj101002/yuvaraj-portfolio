import { ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { contact, socials } from '../data/profile'

/** "https://www.linkedin.com/in/handle/" -> "linkedin.com/in/handle" */
function prettyUrl(url) {
  return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '')
}

const channels = [
  {
    label: 'Email',
    value: socials.email,
    href: `mailto:${socials.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: prettyUrl(socials.linkedin),
    href: socials.linkedin,
    icon: FaLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: prettyUrl(socials.github),
    href: socials.github,
    icon: FaGithub,
    external: true,
  },
].filter((c) => c.value)

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container-page">
        <Reveal className="relative isolate overflow-hidden rounded-[28px] border border-line bg-ink-800/70 p-5 sm:p-8 lg:p-12">
          {/* Soft indigo wash from the top-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_0%_0%,rgb(99_102_241/0.18),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-accent-soft/40 via-white/10 to-transparent"
          />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div className="flex min-w-0 flex-col gap-5">
              <span className="eyebrow">06 — Contact</span>
              <h2
                id="contact-heading"
                className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-fg-strong"
              >
                {contact.heading}
              </h2>
              <p className="text-base leading-relaxed text-fg-muted sm:text-[17px]">{contact.description}</p>

              <ul className="mt-2 flex flex-col gap-2.5">
                {channels.map(({ label, value, href, icon: ChannelIcon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex min-h-14 items-center gap-3.5 rounded-[14px] border border-line bg-ink-950/40 px-4 py-2.5 transition-colors duration-200 hover:border-line-strong hover:bg-white/[0.04] sm:px-[18px]"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white/[0.03] text-accent-tint transition-colors group-hover:text-white">
                        <ChannelIcon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span className="text-[15px] font-medium text-fg-strong">{label}</span>
                        <span className="truncate font-mono text-[13px] text-fg-muted transition-colors group-hover:text-fg">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-fg-subtle opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
