import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile, socials, navLinks } from '../data/profile'

const socialLinks = [
  { label: 'GitHub', href: socials.github, Icon: FaGithub, external: true },
  { label: 'LinkedIn', href: socials.linkedin, Icon: FaLinkedin, external: true },
  { label: 'Email', href: `mailto:${socials.email}`, Icon: Mail, external: false },
].filter((link) => Boolean(link.href))

const iconButton =
  'inline-flex size-11 items-center justify-center rounded-xl border border-line-strong text-[#c9cfdf] transition-colors hover:border-accent-soft/60 hover:bg-white/[0.04] hover:text-fg-strong'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-page relative py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] md:gap-12">
          {/* Brand */}
          <div className="max-w-sm">
            <p className="text-[17px] font-semibold text-fg-strong">{profile.name}</p>
            <p className="mt-1 text-sm text-fg-muted">{profile.role}</p>
            <p className="mt-4 text-sm leading-relaxed text-fg-subtle">
              Building scalable web applications with React, Node.js and the cloud.
            </p>
          </div>

          {/* Quick navigation */}
          <nav aria-label="Footer">
            <p className="eyebrow mb-3">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-flex min-h-11 items-center text-fg-muted transition-colors hover:text-fg-strong"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials + back to top */}
          <div className="flex flex-col gap-4 md:items-end">
            <p className="eyebrow">Connect</p>
            <ul className="flex gap-2.5">
              {socialLinks.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className={iconButton}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#home"
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg-strong"
            >
              Back to top
              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-line transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <ArrowUp aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>

      {/* Faint wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        <p className="-mb-[0.22em] truncate text-center text-[clamp(3rem,14vw,11rem)] leading-none font-semibold tracking-tighter text-white/[0.03]">
          {profile.name}
        </p>
      </div>
    </footer>
  )
}
