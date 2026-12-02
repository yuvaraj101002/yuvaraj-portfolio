import { CheckCheck, ChevronLeft, FileText, Paperclip, Send, Sparkles } from 'lucide-react'

/**
 * Screenshot slot for a project.
 * - project.image set  -> real screenshot (lazy, async-decoded)
 * - otherwise          -> a designed UI composition for project.visual
 *
 * Renders the "window" only; the parent card decides its size, rounding and bleed.
 */

const ACCENT = {
  indigo: {
    solid: 'bg-accent-soft/70',
    soft: 'bg-accent-soft/20',
    text: 'text-accent-tint',
    stroke: '#818cf8',
  },
  green: {
    solid: 'bg-emerald-400/70',
    soft: 'bg-emerald-400/20',
    text: 'text-emerald-200',
    stroke: '#34d399',
  },
  violet: {
    solid: 'bg-violet/70',
    soft: 'bg-violet/20',
    text: 'text-violet-200',
    stroke: '#a78bfa',
  },
}

function Bar({ className = '' }) {
  return <span className={`block h-2 rounded-full bg-white/[0.08] ${className}`} />
}

function Hint() {
  return (
    <span className="pointer-events-none absolute right-3 bottom-3 rounded-md border border-line bg-ink-950/70 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-fg-subtle uppercase backdrop-blur-sm">
      [ Screenshot ]
    </span>
  )
}

/* ------------------------------ Dashboard ------------------------------ */

const BAR_HEIGHTS = ['h-[38%]', 'h-[55%]', 'h-[46%]', 'h-[68%]', 'h-[52%]', 'h-[78%]', 'h-[64%]', 'h-[86%]', 'h-[72%]', 'h-[92%]']
const STAGES = ['w-[72%]', 'w-[48%]', 'w-[86%]', 'w-[34%]']

function Dashboard({ a }) {
  return (
    <div className="flex h-full flex-col">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#2a3150]" />
          <span className="size-2.5 rounded-full bg-[#2a3150]" />
          <span className="size-2.5 rounded-full bg-[#2a3150]" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-[260px] items-center gap-2 rounded-md border border-line bg-white/[0.03] px-2.5">
          <span className={`size-1.5 rounded-full ${a.solid}`} />
          <Bar className="h-1.5 w-2/3" />
        </div>
        <span className="w-[42px]" />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <div className="hidden w-[132px] shrink-0 flex-col gap-3 border-r border-line p-4 sm:flex">
          <div className="mb-2 flex items-center gap-2">
            <span className={`size-5 rounded-md ${a.solid}`} />
            <Bar className="w-12" />
          </div>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${i === 1 ? 'bg-white/[0.05]' : ''}`}
            >
              <span className={`size-2.5 rounded-[3px] ${i === 1 ? a.solid : 'bg-white/10'}`} />
              <Bar className={i === 1 ? 'w-14 bg-white/20' : i % 2 ? 'w-10' : 'w-14'} />
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col gap-3.5 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1.5">
              <Bar className="h-2.5 w-28 bg-white/20" />
              <Bar className="h-1.5 w-16" />
            </div>
            <span className={`h-6 w-20 rounded-md ${a.soft}`} />
          </div>

          {/* Stat tiles */}
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-2 rounded-xl border border-line bg-white/[0.025] p-3">
                <Bar className="h-1.5 w-1/2" />
                <Bar className={`h-3 ${i === 0 ? 'w-3/4 bg-white/25' : 'w-2/3 bg-white/15'}`} />
                <svg viewBox="0 0 60 16" className="h-4 w-full" fill="none" aria-hidden="true">
                  <path
                    d={
                      i === 1
                        ? 'M0 10 L10 12 L20 7 L30 9 L40 5 L50 8 L60 4'
                        : 'M0 13 L10 11 L20 12 L30 7 L40 8 L50 4 L60 2'
                    }
                    stroke={i === 0 ? a.stroke : 'rgba(255,255,255,0.25)'}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="relative flex min-h-[96px] flex-1 flex-col rounded-xl border border-line bg-white/[0.02] p-3">
            <div className="mb-2 flex items-center justify-between">
              <Bar className="h-1.5 w-20" />
              <div className="flex gap-1.5">
                <span className={`h-1.5 w-6 rounded-full ${a.solid}`} />
                <span className="h-1.5 w-6 rounded-full bg-white/15" />
              </div>
            </div>
            <div className="relative flex flex-1 items-end gap-[6%] border-b border-line px-1">
              {/* gridlines */}
              <span className="absolute inset-x-0 top-1/4 border-t border-dashed border-white/[0.05]" />
              <span className="absolute inset-x-0 top-2/4 border-t border-dashed border-white/[0.05]" />
              <span className="absolute inset-x-0 top-3/4 border-t border-dashed border-white/[0.05]" />
              {BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className={`relative flex-1 rounded-t-[3px] ${h} ${i === BAR_HEIGHTS.length - 1 ? a.solid : 'bg-white/[0.09]'}`}
                />
              ))}
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 32 C 12 30, 18 24, 28 25 S 46 16, 56 18 S 74 8, 84 10 S 96 4, 100 3"
                  stroke={a.stroke}
                  strokeWidth="1.25"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Pipeline rows */}
          <div className="flex flex-col divide-y divide-line rounded-xl border border-line bg-white/[0.02]">
            {STAGES.map((w, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-2">
                <span className="size-5 shrink-0 rounded-full bg-white/10" />
                <Bar className={`shrink-0 ${i % 2 ? 'w-14' : 'w-20'}`} />
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <span className={`block h-full rounded-full ${w} ${i === 0 ? a.solid : 'bg-white/20'}`} />
                </span>
                <span className={`hidden h-4 w-12 shrink-0 rounded-full sm:block ${i === 0 ? a.soft : 'bg-white/[0.06]'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------- Chat -------------------------------- */

function Ticks() {
  return <CheckCheck aria-hidden="true" className="size-3.5 text-sky-400" strokeWidth={2.25} />
}

function Chat({ a }) {
  return (
    <div className="flex h-full flex-col bg-[#0b141a]/60">
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-line bg-white/[0.03] px-3 py-2.5">
        <ChevronLeft aria-hidden="true" className="size-4 text-fg-subtle" />
        <span className={`size-7 shrink-0 rounded-full ${a.soft} ring-1 ring-white/10`} />
        <div className="flex flex-col gap-1">
          <Bar className="h-2 w-24 bg-white/20" />
          <Bar className="h-1.5 w-12 bg-emerald-400/40" />
        </div>
      </div>

      {/* Thread */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3 [background-image:radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:14px_14px]">
        <span className="mx-auto rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-fg-subtle uppercase">
          Today
        </span>

        {/* Outgoing template message */}
        <div className="ml-auto w-[78%] max-w-[260px] overflow-hidden rounded-xl rounded-tr-sm border border-emerald-400/15 bg-emerald-900/40">
          <div className="flex flex-col gap-1.5 p-2.5">
            <span className="font-mono text-[9px] tracking-[0.12em] text-emerald-200/80 uppercase">Template</span>
            <Bar className="h-1.5 w-full bg-white/20" />
            <Bar className="h-1.5 w-4/5 bg-white/15" />
            <div className="flex items-center justify-end gap-1">
              <Bar className="h-1 w-6 bg-white/15" />
              <Ticks />
            </div>
          </div>
          <div className="grid grid-cols-2 divide-x divide-emerald-400/15 border-t border-emerald-400/15">
            <span className="flex h-6 items-center justify-center">
              <Bar className="h-1.5 w-10 bg-sky-300/40" />
            </span>
            <span className="flex h-6 items-center justify-center">
              <Bar className="h-1.5 w-10 bg-sky-300/40" />
            </span>
          </div>
        </div>

        {/* Incoming reply */}
        <div className="mr-auto flex max-w-[70%] flex-col gap-1 rounded-xl rounded-tl-sm bg-white/[0.07] px-3 py-2">
          <span className="text-[12px] leading-snug text-[#d5dae6]">Hi, I&apos;d like a quote</span>
          <Bar className="h-1 w-6 self-end bg-white/15" />
        </div>

        {/* Outgoing reply */}
        <div className="ml-auto flex max-w-[70%] flex-col gap-1 rounded-xl rounded-tr-sm bg-emerald-700/35 px-3 py-2">
          <span className="text-[12px] leading-snug text-[#e6f9ee]">Sure, sending it now</span>
          <span className="flex items-center justify-end gap-1">
            <Bar className="h-1 w-6 bg-white/15" />
            <Ticks />
          </span>
        </div>
      </div>

      {/* Composer */}
      <div className="flex items-center gap-2 border-t border-line px-3 py-2">
        <Paperclip aria-hidden="true" className="size-3.5 text-fg-subtle" />
        <span className="flex h-6 flex-1 items-center rounded-full bg-white/[0.05] px-3">
          <Bar className="h-1.5 w-1/3" />
        </span>
        <span className="flex size-6 items-center justify-center rounded-full bg-emerald-500/80">
          <Send aria-hidden="true" className="size-3 text-white" />
        </span>
      </div>
    </div>
  )
}

/* ------------------------------ Assistant ------------------------------ */

function Assistant({ a }) {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      {/* Prompt bar */}
      <div className="flex items-center gap-2.5 rounded-xl border border-line-strong bg-ink-950/70 px-3.5 py-2.5 shadow-[0_10px_30px_-12px_rgba(167,139,250,0.45)]">
        <Sparkles aria-hidden="true" className={`size-4 shrink-0 ${a.text}`} />
        <span className="truncate text-[13px] text-[#d5dae6]">Create a quotation for Acme…</span>
        <span className="ml-auto h-4 w-px shrink-0 animate-pulse bg-violet" />
      </div>

      {/* Generated quotation */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 rounded-xl border border-line bg-white/[0.025] p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`flex size-6 items-center justify-center rounded-md ${a.soft}`}>
              <FileText aria-hidden="true" className={`size-3.5 ${a.text}`} />
            </span>
            <span className="text-[12px] font-medium text-fg">Quotation</span>
          </div>
          <span className={`rounded-full px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] uppercase ${a.soft} ${a.text}`}>
            Draft
          </span>
        </div>

        <div className="flex flex-col divide-y divide-line">
          {['w-24', 'w-16', 'w-20'].map((w, i) => (
            <div key={i} className="flex items-center gap-3 py-1.5">
              <span className="size-1.5 shrink-0 rounded-full bg-white/20" />
              <Bar className={`h-1.5 ${w}`} />
              <Bar className="ml-auto h-1.5 w-6" />
              <Bar className="h-1.5 w-10 bg-white/15" />
            </div>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line-strong pt-2">
          <Bar className="h-1.5 w-10" />
          <Bar className={`h-2.5 w-16 ${a.solid}`} />
        </div>

        <div className="flex items-center gap-1.5">
          {[0, 1].map((i) => (
            <span key={i} className="flex items-center gap-1 rounded-md border border-line px-1.5 py-1">
              <FileText aria-hidden="true" className="size-2.5 text-fg-subtle" />
              <Bar className="h-1 w-8" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const COMPOSITIONS = { dashboard: Dashboard, chat: Chat, assistant: Assistant }

export default function ProjectVisual({ project, className = '' }) {
  const label = project.imageAlt || `${project.title} preview`
  const base = `relative h-full w-full overflow-hidden bg-ink-850 ${className}`

  if (project.image) {
    return (
      <div className={base}>
        <img
          src={project.image}
          alt={label}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-left-top"
        />
      </div>
    )
  }

  const Composition = COMPOSITIONS[project.visual] ?? Dashboard
  const a = ACCENT[project.tone] ?? ACCENT.indigo

  return (
    <div role="img" aria-label={label} className={`${base} select-none`}>
      <div aria-hidden="true" className="h-full w-full">
        <Composition a={a} />
      </div>
      <Hint />
    </div>
  )
}
