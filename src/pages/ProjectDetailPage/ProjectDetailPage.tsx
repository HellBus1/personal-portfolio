import { ComponentPropsWithoutRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { IoArrowBackOutline, IoMailOutline, IoOpenOutline } from 'react-icons/io5'
import { SiGithub, SiLinkedin } from 'react-icons/si'
import CopyEmailButton from '@/components/CopyEmailButton/CopyEmailButton'
import RootLayout from '@/components/RootLayout/RootLayout'
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/constants/contact'
import projectsData from '@/data/projects.json'
import { Project } from '@/model/project'
import NotFoundPage from '@/pages/NotFoundPage/NotFoundPage'
import { getStackIcon } from '@/theme'

interface MdxComponentProps {
  components?: Record<string, React.ComponentType<Record<string, unknown>>>
}

// Eagerly import all project MDX modules so they are available synchronously during SSR
const projectModules = import.meta.glob<{ default: React.ComponentType<MdxComponentProps> }>(
  '../../content/projects/*.mdx',
  { eager: true }
)

const PROJECTS = projectsData as Project[]

const MdxAnchor = ({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) => {
  if (href && /^https?:\/\//i.test(href)) {
    return (
      <a {...props} href={href} target='_blank' rel='noopener noreferrer'>
        {children}
      </a>
    )
  }

  if (href && href.startsWith('/')) {
    return (
      <Link {...props} to={href}>
        {children}
      </Link>
    )
  }

  return (
    <a {...props} href={href}>
      {children}
    </a>
  )
}

const MdxTable = ({ children, className = '', ...props }: ComponentPropsWithoutRef<'table'>) => (
  <div
    tabIndex={0}
    className='overflow-x-auto my-6 rounded-xl border border-base-content/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
  >
    <table {...props} className={`my-0 border-0 rounded-none ${className}`.trim()}>
      {children}
    </table>
  </div>
)

const MdxPre = ({ children, className = '', ...props }: ComponentPropsWithoutRef<'pre'>) => (
  <pre
    {...props}
    tabIndex={0}
    className={`focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`.trim()}
  >
    {children}
  </pre>
)

const MDX_COMPONENTS = {
  a: MdxAnchor,
  table: MdxTable,
  pre: MdxPre
} as Record<string, React.ComponentType<Record<string, unknown>>>

const ProjectDetailPage = () => {
  const { projectId } = useParams<{ projectId: string }>()

  const candidate = PROJECTS.find((p) => p.id === projectId) || null

  if (!candidate) {
    return <NotFoundPage />
  }

  if (!candidate.hasCaseStudy) {
    return <Navigate to='/projects' replace />
  }

  const project = candidate
  const MDXContent = projectId
    ? projectModules[`../../content/projects/${projectId}.mdx`]?.default || null
    : null
  const hasSeparateLiveUrl = Boolean(project.path && project.path !== project.project_link)

  return (
    <RootLayout>
      <article className='w-full max-w-4xl mx-auto px-6 md:px-12 pt-28 pb-20'>
        {/* Breadcrumb & Archive Back Link */}
        <div className='flex flex-wrap items-center justify-between gap-4 mb-8'>
          <nav
            aria-label='Breadcrumb'
            className='flex items-center gap-2 text-xs text-base-content/85'
          >
            <Link
              to='/'
              className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              Home
            </Link>
            <span aria-hidden='true'>/</span>
            <Link
              to='/projects'
              className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              Projects
            </Link>
            <span aria-hidden='true'>/</span>
            <span
              aria-current='page'
              className='text-neutral-content font-semibold truncate max-w-[200px]'
            >
              {project.name}
            </span>
          </nav>

          <Link
            to='/projects'
            className='inline-flex items-center gap-1.5 text-xs text-base-content hover:text-primary transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            <IoArrowBackOutline size={15} aria-hidden='true' />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Hero Section */}
        <header className='mb-10'>
          <div className='flex flex-wrap items-center gap-2.5 mb-2.5'>
            <span className='text-xs font-semibold tracking-wider text-primary uppercase'>
              Flagship Case Study
            </span>
            {project.year && (
              <>
                <span aria-hidden='true' className='text-base-content/50'>
                  ·
                </span>
                <span className='text-xs font-mono text-base-content/85'>{project.year}</span>
              </>
            )}
          </div>

          <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold font-display text-neutral-content tracking-tight mb-4'>
            {project.name}
          </h1>

          <p className='text-base sm:text-lg text-base-content mb-5 leading-relaxed max-w-3xl'>
            {project.shortDescription}
          </p>

          {project.highlight && (
            <p className='text-xs sm:text-sm font-mono text-primary font-medium mb-6'>
              {project.highlight}
            </p>
          )}

          {/* Tech Stack Pills */}
          <ul aria-label='Technologies used' className='flex flex-wrap gap-2 mb-7'>
            {project.stacks.map((tech) => {
              const icon = getStackIcon(tech, 14)
              return (
                <li key={tech} className='tag-pill'>
                  {icon && <span className='text-primary'>{icon}</span>}
                  <span>{tech}</span>
                </li>
              )
            })}
          </ul>

          {/* Action Links */}
          <div className='flex flex-wrap items-center gap-3 mb-8'>
            {hasSeparateLiveUrl && (
              <a
                href={project.path}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-primary-custom'
              >
                <span>Open {project.externalLabel || 'Live Project'}</span>
                <IoOpenOutline size={16} aria-hidden='true' />
              </a>
            )}

            {project.project_link && (
              <a
                href={project.project_link}
                target='_blank'
                rel='noopener noreferrer'
                className={hasSeparateLiveUrl ? 'btn-secondary-custom' : 'btn-primary-custom'}
              >
                <SiGithub size={16} aria-hidden='true' />
                <span>Source Repository</span>
                <IoOpenOutline size={15} aria-hidden='true' />
              </a>
            )}
          </div>

          {/* Banner Image */}
          <figure className='rounded-xl overflow-hidden border border-base-content/15 bg-base-200'>
            <img
              src={project.banner}
              alt={`${project.name} Case Study banner`}
              width={project.bannerWidth}
              height={project.bannerHeight}
              className='w-full h-auto object-cover'
              loading='eager'
              decoding='async'
              {...({ fetchpriority: 'high' } as Record<string, string>)}
            />
          </figure>
        </header>

        {/* MDX Case Study Narrative */}
        <div className='border-t border-base-content/15 pt-10 prose'>
          {MDXContent ? (
            <MDXContent components={MDX_COMPONENTS} />
          ) : (
            <p className='text-sm text-base-content'>
              Explore the source repository and live links above for technical details.
            </p>
          )}
        </div>

        {/* Closing Contact CTA Band */}
        <section
          aria-labelledby='case-study-cta-heading'
          className='mt-14 pt-10 border-t border-base-content/15'
        >
          <div className='card-clean p-6 sm:p-8 flex flex-col gap-5'>
            <div>
              <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-1.5 block'>
                Work Together
              </span>
              <h2
                id='case-study-cta-heading'
                className='text-xl sm:text-2xl font-bold font-display text-neutral-content tracking-tight mb-2'
              >
                Have a project or role in mind?
              </h2>
              <p className='text-sm sm:text-base text-base-content leading-relaxed max-w-2xl'>
                I&apos;m open to senior software engineering roles and select freelance engagements
                across Java/Spring Boot backends, React/TypeScript web apps, and Kotlin/Flutter
                mobile apps.
              </p>
            </div>

            <CopyEmailButton
              email={CONTACT_EMAIL}
              trailingAction={
                <>
                  <a href={`mailto:${CONTACT_EMAIL}`} className='btn-secondary-custom min-h-[40px]'>
                    <IoMailOutline size={16} aria-hidden='true' />
                    <span>Send Email</span>
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn-secondary-custom min-h-[40px]'
                  >
                    <SiLinkedin size={15} aria-hidden='true' />
                    <span>LinkedIn</span>
                  </a>
                </>
              }
            />
          </div>
        </section>
      </article>
    </RootLayout>
  )
}

export default ProjectDetailPage
