import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './motion'

/**
 * Scroll-triggered fade/slide-in. Respects prefers-reduced-motion
 * (renders content immediately, no transform).
 *
 * <Reveal delay={0.1} as="li" y={16}>…</Reveal>
 */
export default function Reveal({ as = 'div', delay = 0, y = 24, once = true, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const Component = motion[as] ?? motion.div

  if (reduce) {
    return (
      <Component className={className} {...rest}>
        {children}
      </Component>
    )
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  )
}
