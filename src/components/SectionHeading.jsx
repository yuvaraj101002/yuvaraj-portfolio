import Reveal from './Reveal'

/**
 * Section eyebrow + H2 (+ optional description).
 * layout="stacked" (default) stacks content; layout="aside" is meant for a
 * left column next to content (see About / Experience).
 */
export default function SectionHeading({ index, label, title, description, id, className = '' }) {
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${className}`}>
      <span className="eyebrow">
        {index ? `${index} — ` : ''}
        {label}
      </span>
      <h2
        id={id}
        className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-fg-strong"
      >
        {title}
      </h2>
      {description ? <p className="text-base leading-relaxed text-fg-muted sm:text-lg">{description}</p> : null}
    </Reveal>
  )
}
