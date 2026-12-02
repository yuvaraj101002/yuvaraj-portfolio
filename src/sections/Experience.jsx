import SectionHeading from '../components/SectionHeading'
import ExperienceTimeline from '../components/ExperienceTimeline'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[minmax(240px,1fr)_minmax(0,2.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="experience-heading" index="02" label="Experience" title="Where I've built" />
        </div>
        <div className="min-w-0">
          <ExperienceTimeline items={experience} />
        </div>
      </div>
    </section>
  )
}
