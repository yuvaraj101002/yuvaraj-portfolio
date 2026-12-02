import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  const featured = projects.find((p) => p.featured) ?? projects[0]
  const rest = projects.filter((p) => p !== featured)

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container-page flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          id="projects-title"
          index="04"
          label="Featured work"
          title="Real products, real problems"
        />

        {featured ? (
          <Reveal>
            <ProjectCard project={featured} variant="featured" />
          </Reveal>
        ) : null}

        {rest.length ? (
          <ul className="grid gap-5 md:grid-cols-2">
            {rest.map((project, i) => (
              <Reveal as="li" key={project.id} delay={i * 0.08} className="h-full">
                <ProjectCard project={project} variant="compact" />
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
