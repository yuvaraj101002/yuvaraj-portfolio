import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './motion'

/** Token colour classes for the tiny hand-rolled highlighter. */
const TOKEN = {
  kw: 'text-[#c084fc]',
  fn: 'text-electric',
  str: 'text-[#86e0a8]',
  num: 'text-[#fbbf77]',
  com: 'text-fg-subtle italic',
  txt: 'text-[#c9cfdf]',
}

/**
 * Generic, illustrative snippet — not production code.
 * Each line is a list of [tokenType, text] pairs.
 */
const DEFAULT_LINES = [
  [['com', '// Capture a lead, then greet it on WhatsApp']],
  [
    ['txt', 'router.'],
    ['fn', 'post'],
    ['txt', '('],
    ['str', "'/leads'"],
    ['txt', ', auth, '],
    ['kw', 'async'],
    ['txt', ' (req, res) => {'],
  ],
  [
    ['txt', '  '],
    ['kw', 'const'],
    ['txt', ' lead = '],
    ['kw', 'await'],
    ['txt', ' Lead.'],
    ['fn', 'create'],
    ['txt', '(req.body);'],
  ],
  [
    ['txt', '  '],
    ['kw', 'await'],
    ['txt', ' whatsapp.'],
    ['fn', 'sendTemplate'],
    ['txt', '(lead.phone, '],
    ['str', "'welcome'"],
    ['txt', ');'],
  ],
  [
    ['txt', '  res.'],
    ['fn', 'status'],
    ['txt', '('],
    ['num', '201'],
    ['txt', ').'],
    ['fn', 'json'],
    ['txt', '(lead);'],
  ],
  [['txt', '});']],
]

/**
 * Editor-style window with traffic-light dots, filename tab and a
 * line-by-line reveal (skipped under prefers-reduced-motion).
 */
export default function CodeWindow({ filename = 'api/leads.routes.js', lines = DEFAULT_LINES, delay = 0.6, className = '' }) {
  const reduce = useReducedMotion()
  const plain = lines.map((line) => line.map(([, text]) => text).join('')).join('\n')

  return (
    <figure
      className={`overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink-850 shadow-[0_30px_80px_-30px_rgba(79,70,229,0.55)] ${className}`}
    >
      <figcaption className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#ff5f57]/70" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#febc2e]/70" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-[#28c840]/70" />
        <span className="ml-2.5 truncate font-mono text-xs text-fg-subtle">
          <span className="sr-only">Code sample: </span>
          {filename}
        </span>
      </figcaption>

      {/* Screen readers get the plain text; the animated, highlighted version is visual only. */}
      <pre className="sr-only">{plain}</pre>
      <pre
        aria-hidden="true"
        className="m-0 px-4 py-4 font-mono text-[11.5px] leading-[1.8] break-words whitespace-pre-wrap text-[#c9cfdf] sm:px-5 sm:py-5 sm:text-[13px]"
      >
        <code>
          {lines.map((line, i) => (
            <motion.span
              key={i}
              className="flex"
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: delay + i * 0.12 }}
            >
              <span className="mr-4 w-4 shrink-0 text-right text-fg-subtle/50 select-none">{i + 1}</span>
              <span className="min-w-0">
                {line.map(([type, text], j) => (
                  <span key={j} className={TOKEN[type] ?? TOKEN.txt}>
                    {text}
                  </span>
                ))}
                {i === lines.length - 1 ? (
                  <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-accent-soft" />
                ) : null}
              </span>
            </motion.span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
