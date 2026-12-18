import { getCaseStudyPath, Project } from '@/model/project'
import { IoArrowForward, IoCodeSlashOutline, IoOpenOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import { getStackIcon } from '@/theme'

interface ProjectItemProps {
  project: Project
  variant?: 'default' | 'lead'
  priority?: boolean
}

const FlagshipProjectCard = ({
  project,
  variant = 'default',
  priority = false
}: ProjectItemProps) => {
  const caseStudyPath = getCaseStudyPath(project.id)
  const hasSeparateSource = Boolean(project.project_link && project.project_link !== project.path)
  const isLead = variant === 'lead'

  return (
    <article
      className={`card-clean group overflow-hidden h-full ${
        isLead ? 'grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]' : 'flex flex-col'
      }`}
    >
      {/* Full Banner */}
      <div
        className={`relative w-full overflow-hidden bg-base-300 ${
          isLead
            ? 'h-56 sm:h-72 lg:h-full border-b lg:border-b-0 lg:border-r border-base-content/15'
            : 'h-48 sm:h-52 border-b border-base-content/15'
        }`}
      >
        <Link
          to={caseStudyPath}
          tabIndex={-1}
          aria-hidden='true'
          className='block w-full h-full focus:outline-none'
        >
          <img
            src={project.banner}
            alt=''
            width={project.bannerWidth}
            height={project.bannerHeight}
            className='w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-95'
            loading={priority ? 'eager' : 'lazy'}
            decoding='async'
            fetchpriority={priority ? 'high' : undefined}
          />
        </Link>

        <div className='absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none'>
          <span className='px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-base-100/90 text-primary border border-primary/35 backdrop-blur-sm'>
            Case Study
          </span>
          {project.year && (
            <span className='px-2 py-0.5 rounded text-xs font-mono font-semibold bg-base-100/90 text-neutral-content border border-base-content/20 backdrop-blur-sm'>
              {project.year}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`${isLead ? 'p-6 sm:p-8' : 'p-5'} flex flex-col flex-1`}>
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

        <h3
          className={`${
            isLead ? 'text-2xl sm:text-[1.65rem]' : 'text-lg'
          } font-bold font-display text-neutral-content mb-1.5`}
        >
          <Link
            to={caseStudyPath}
            className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            {project.name}
          </Link>
        </h3>

        {project.highlight && (
          <p className='text-xs font-mono text-primary mb-2.5'>{project.highlight}</p>
        )}

        <p className='text-sm text-base-content mb-5 flex-1 leading-relaxed'>
          {project.shortDescription}
        </p>

        <div className='flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-base-content/15 text-xs font-semibold'>
          <Link
            to={caseStudyPath}
            className='inline-flex items-center gap-1.5 text-primary hover:text-primary-focus transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            <span>
              Read Case Study<span className='sr-only'> for {project.name}</span>
            </span>
            <IoArrowForward size={14} aria-hidden='true' />
          </Link>

          <div className='flex items-center gap-3'>
            {hasSeparateSource && (
              <a
                href={project.project_link}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1 text-base-content hover:text-primary transition-colors py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
              >
                <IoCodeSlashOutline size={13} aria-hidden='true' />
                <span>
                  Source<span className='sr-only'> for {project.name}</span>
                </span>
              </a>
            )}
            {project.path && (
              <a
                href={project.path}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1 text-base-content hover:text-primary transition-colors py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
              >
                <span>
                  {project.externalLabel}
                  <span className='sr-only'> for {project.name}</span>
                </span>
                <IoOpenOutline size={13} aria-hidden='true' />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

const CompactProjectCard = ({ project }: ProjectItemProps) => {
  const hasSeparateSource = Boolean(project.project_link && project.project_link !== project.path)

  return (
    <article className='card-clean group flex flex-col sm:flex-row overflow-hidden h-full'>
      {/* Compact Thumbnail */}
      <a
        href={project.path}
        target='_blank'
        rel='noopener noreferrer'
        tabIndex={-1}
        aria-hidden='true'
        className='relative sm:w-44 shrink-0 h-36 sm:h-auto overflow-hidden bg-base-300 border-b sm:border-b-0 sm:border-r border-base-content/15 block focus:outline-none'
      >
        <img
          src={project.banner}
          alt=''
          width={project.bannerWidth}
          height={project.bannerHeight}
          className='w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-95'
          loading='lazy'
          decoding='async'
        />
      </a>

      {/* Compact Content */}
      <div className='p-4 sm:p-5 flex flex-col flex-1 min-w-0'>
        <div className='flex items-center justify-between gap-2 mb-2'>
          <div className='flex items-center gap-1.5 text-primary'>
            {project.stacks.slice(0, 4).map((stack) => (
              <span
                key={stack}
                className='p-1 rounded bg-base-300/80 text-primary border border-base-content/15'
                title={stack}
              >
                {getStackIcon(stack, 14)}
              </span>
            ))}
          </div>
          <span className='text-[11px] font-mono text-base-content/85'>
            {project.platform} · {project.year}
          </span>
        </div>

        <h3 className='text-base font-bold font-display text-neutral-content mb-1'>
          <a
            href={project.path}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            {project.name}
          </a>
        </h3>

        <p className='text-sm text-base-content mb-4 flex-1 leading-relaxed'>
          {project.shortDescription}
        </p>

        <div className='flex items-center justify-between gap-3 pt-3 border-t border-base-content/15 text-xs font-semibold'>
          <a
            href={project.path}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1.5 text-primary hover:text-primary-focus transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            <span>
              {project.externalLabel}
              <span className='sr-only'> for {project.name}</span>
            </span>
            <IoOpenOutline size={13} aria-hidden='true' />
          </a>

          {hasSeparateSource && (
            <a
              href={project.project_link}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1 text-base-content hover:text-primary transition-colors py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              <IoCodeSlashOutline size={13} aria-hidden='true' />
              <span>
                Source<span className='sr-only'> for {project.name}</span>
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

const ProjectItem = ({ project, variant = 'default', priority = false }: ProjectItemProps) =>
  project.hasCaseStudy ? (
    <FlagshipProjectCard project={project} variant={variant} priority={priority} />
  ) : (
    <CompactProjectCard project={project} />
  )

export default ProjectItem
