/**
 * Fixed ambient layer behind all content: slow-drifting gradient blobs,
 * a faint dot grid fading out from the top, and a subtle noise + vignette.
 * Uses radial gradients (not CSS blur filters) and animates transform only.
 */

const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const blobs = [
  {
    className: '-top-[18%] -left-[12%] size-[70vmax] md:size-[56vmax]',
    color: 'rgb(99 102 241 / 0.16)', // indigo
    duration: '22s',
    delay: '0s',
  },
  {
    className: 'top-[8%] -right-[18%] size-[60vmax] md:size-[46vmax]',
    color: 'rgb(167 139 250 / 0.10)', // violet
    duration: '28s',
    delay: '-9s',
  },
  {
    className: 'top-[55%] left-[20%] size-[55vmax] md:size-[42vmax]',
    color: 'rgb(96 165 250 / 0.07)', // electric blue
    duration: '34s',
    delay: '-17s',
  },
]

export default function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient blobs */}
      {blobs.map((blob) => (
        <div
          key={blob.color}
          className={`absolute animate-float rounded-full motion-reduce:animate-none ${blob.className}`}
          style={{
            backgroundImage: `radial-gradient(closest-side, ${blob.color}, transparent)`,
            animationDuration: blob.duration,
            animationDelay: blob.delay,
          }}
        />
      ))}

      {/* Dot grid, faded toward the top */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgb(255 255 255 / 0.09) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 0%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 0%, transparent 70%)',
        }}
      />

      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
        style={{ backgroundImage: NOISE_SVG }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 120% 90% at 50% 40%, transparent 60%, rgb(7 10 20 / 0.6) 100%)',
        }}
      />
    </div>
  )
}
