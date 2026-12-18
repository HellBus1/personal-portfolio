import projectsDataRaw from '@/data/projects.json'
import { getLightweightProjects, Project } from '@/model/project'
import ProjectItem from '@/pages/ProjectsPage/components/ProjectItem/ProjectItem'

const LIGHTWEIGHT_PROJECTS = getLightweightProjects(projectsDataRaw as Project[])

const MoreShippedWorkSection = () => {
  if (LIGHTWEIGHT_PROJECTS.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby='home-more-work-heading'
      className='w-full max-w-6xl mx-auto px-6 md:px-12 pb-16 md:pb-20'
    >
      <div className='pt-10 border-t border-base-content/15'>
        <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6'>
          <div>
            <span className='text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-1.5 block'>
              Utilities &amp; Starter Templates
            </span>
            <h2
              id='home-more-work-heading'
              className='text-xl sm:text-2xl font-bold font-display text-neutral-content tracking-tight'
            >
              More Shipped Work
            </h2>
          </div>
          <p className='text-xs sm:text-sm text-base-content/85'>
            Published apps and open-source starters linked directly to Google Play and GitHub.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
          {LIGHTWEIGHT_PROJECTS.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default MoreShippedWorkSection
