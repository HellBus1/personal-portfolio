import { getCaseStudyPath, Project } from '@/model/project'
import { IoArrowForward, IoCodeSlashOutline, IoOpenOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import { getStackIcon } from '@/theme'

interface ProjectItemProps {
  project: Project
}

const ProjectItem = ({ project }: ProjectItemProps) => {
  const caseStudyPath = project.hasCaseStudy ? getCaseStudyPath(project.id) : null
  const hasSeparateSource = Boolean(project.project_link && project.project_link !== project.path)

  return (
    <article className='card-clean group flex flex-col h-full overflow-hidden'>
      {/* Banner */}
      <div className='relative h-48 sm:h-52 w-full overflow-hidden bg-base-300 border-b border-base-content/15'>
        {caseStudyPath ? (
          <Link
            to={caseStudyPath}
            tabIndex={-1}
            aria-hidden='true'
            className='block w-full h-full focus:outline-none'
          >
            <img
              src={project.banner}
              alt=''
              className='w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-95'
              loading='lazy'
            />
          </Link>
        ) : (
          <a
            href={project.path}
            target='_blank'
            rel='noopener noreferrer'
            tabIndex={-1}
            aria-hidden='true'
            className='block w-full h-full focus:outline-none'
          >
            <img
              src={project.banner}
              alt=''
              className='w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-95'
              loading='lazy'
            />
          </a>
        )}

        <div className='absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none'>
          {project.hasCaseStudy ? (
            <span className='px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-base-100/90 text-primary border border-primary/35 backdrop-blur-sm'>
              Case Study
            </span>
          ) : (
            <span className='px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-base-100/90 text-base-content border border-base-content/20 backdrop-blur-sm'>
              {project.platform}
            </span>
          )}

          {project.year && (
            <span className='px-2 py-0.5 rounded text-xs font-mono font-semibold bg-base-100/90 text-neutral-content border border-base-content/20 backdrop-blur-sm'>
              {project.year}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className='p-5 flex flex-col flex-1'>
        {/* Tech Stacks */}
        <div className='flex items-center gap-2 mb-3 text-primary'>
          {project.stacks.slice(0, 4).map((stack) => (
            <span
              key={stack}
              className='p-1.5 rounded bg-base-300/80 text-primary border border-base-content/15'
              title={stack}
            >
              {getStackIcon(stack, 15)}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className='text-lg font-bold font-display text-neutral-content mb-1.5'>
          {caseStudyPath ? (
            <Link
              to={caseStudyPath}
              className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              {project.name}
            </Link>
          ) : (
            <a
              href={project.path}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              {project.name}
            </a>
          )}
        </h3>

        {project.highlight && (
          <p className='text-xs font-mono text-primary mb-2.5'>{project.highlight}</p>
        )}

        {/* Description */}
        <p className='text-sm text-base-content mb-5 flex-1 leading-relaxed'>
          {project.shortDescription}
        </p>

        {/* Action Row */}
        <div className='flex items-center justify-between gap-3 pt-3.5 border-t border-base-content/15 text-xs font-semibold'>
          {caseStudyPath ? (
            <Link
              to={caseStudyPath}
              className='inline-flex items-center gap-1.5 text-primary hover:text-primary-focus transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              <span>Read Case Study</span>
              <IoArrowForward size={14} aria-hidden='true' />
            </Link>
          ) : (
            <a
              href={project.path}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 text-primary hover:text-primary-focus transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              <span>{project.externalLabel}</span>
              <IoOpenOutline size={14} aria-hidden='true' />
            </a>
          )}

          {caseStudyPath && project.path ? (
            <a
              href={project.path}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1 text-base-content hover:text-primary transition-colors py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              <span>{project.externalLabel}</span>
              <IoOpenOutline size={13} aria-hidden='true' />
            </a>
          ) : (
            !caseStudyPath &&
            hasSeparateSource && (
              <a
                href={project.project_link}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1 text-base-content hover:text-primary transition-colors py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
              >
                <IoCodeSlashOutline size={13} aria-hidden='true' />
                <span>Source</span>
              </a>
            )
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectItem
