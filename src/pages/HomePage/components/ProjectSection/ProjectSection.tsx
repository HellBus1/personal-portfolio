import { Link } from 'react-router-dom'
import { IoArrowForward } from 'react-icons/io5'
import projectsDataRaw from '@/data/projects.json'
import { getFlagshipProjects, Project } from '@/model/project'
import { RouteName } from '@/constants/RouteName'
import ProjectItem from '@/pages/ProjectsPage/components/ProjectItem/ProjectItem'

const ALL_PROJECTS = projectsDataRaw as Project[]
const [LEAD_FLAGSHIP, ...SECONDARY_FLAGSHIPS] = getFlagshipProjects(ALL_PROJECTS).slice(0, 3)

const ProjectSection = () => {
  return (
    <section
      id='projects-section'
      aria-labelledby='home-projects-heading'
      className='w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 border-t border-base-content/15 scroll-mt-24'
    >
      {/* Section Header */}
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10'>
        <div>
          <span className='text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-2 block'>
            Flagship Projects
          </span>
          <h2
            id='home-projects-heading'
            className='text-3xl sm:text-4xl font-bold font-display text-neutral-content tracking-tight'
          >
            Case Studies
          </h2>
        </div>

        <Link
          to={RouteName.PROJECTS}
          className='inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-focus transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
        >
          <span>View all {ALL_PROJECTS.length} projects</span>
          <IoArrowForward
            size={16}
            aria-hidden='true'
            className='group-hover:translate-x-1 transition-transform'
          />
        </Link>
      </div>

      {/* Asymmetric Flagship Hierarchy: Lead Spotlight + 2-Column Row */}
      <div className='space-y-6'>
        {LEAD_FLAGSHIP && <ProjectItem project={LEAD_FLAGSHIP} variant='lead' />}

        {SECONDARY_FLAGSHIPS.length > 0 && (
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {SECONDARY_FLAGSHIPS.map((item) => (
              <ProjectItem key={item.id} project={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProjectSection
