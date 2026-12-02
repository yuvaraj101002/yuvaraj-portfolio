import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { staggerParent, staggerChild } from '../components/motion'
import { skillCategories } from '../data/skills'

/* Static span maps per breakpoint (md = 2 cols, lg = 3 cols). */
const MD_SPAN = { 1: 'md:col-span-1', 2: 'md:col-span-2' }
const LG_SPAN = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' }

/**
 * Simulates grid auto-placement for `cols` columns and returns the column
 * span of each card. A 'full' card fills the remainder of a partially used
 * row (avoids an empty hole above it) or the whole row otherwise.
 */
function computeSpans(categories, cols) {
  let cursor = 0
  return categories.map(({ span }) => {
    let size
    if (span === 'full') {
      size = cursor > 0 ? cols - cursor : cols
    } else {
      size = Math.min(span === 2 ? 2 : 1, cols)
      if (cursor + size > cols) cursor = 0
    }
    cursor = (cursor + size) % cols
    return size
  })
}

export default function Skills() {
  const mdSpans = computeSpans(skillCategories, 2)
  const lgSpans = computeSpans(skillCategories, 3)

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-page flex flex-col gap-10 sm:gap-12">
        <SectionHeading id="skills-title" index="03" label="Skills" title="The toolkit I ship with" />

        <motion.ul
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        >
          {skillCategories.map((category, i) => (
            <motion.li
              key={category.id}
              variants={staggerChild}
              className={`col-span-1 min-w-0 ${MD_SPAN[mdSpans[i]]} ${LG_SPAN[lgSpans[i]]}`}
            >
              <SkillCard category={category} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
