/** Shared easing curve used across the site. */
export const EASE = [0.22, 1, 0.36, 1]

/**
 * Stagger helpers for lists: put `variants={staggerParent}` + initial="hidden"
 * whileInView="show" on the parent and `variants={staggerChild}` on each child.
 */
export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

export const staggerChild = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}
