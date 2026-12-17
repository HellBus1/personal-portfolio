import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import projectsDataRaw from '@/data/projects.json'
import { getFlagshipProjects, getLightweightProjects, Project } from '@/model/project'
import RootLayout from '@/components/RootLayout/RootLayout'
import TitleSection from '@/pages/ProjectsPage/components/TitleSection/TitleSection'
import ProjectItem from '@/pages/ProjectsPage/components/ProjectItem/ProjectItem'
import {
  IoSearchOutline,
  IoCodeSlashOutline,
  IoPhonePortraitOutline,
  IoCalendarOutline,
  IoChevronDownOutline,
  IoCloseCircleOutline
} from 'react-icons/io5'

const ALL_PROJECTS = projectsDataRaw as Project[]

const ProjectsPage = () => {
  const [search, setSearch] = useState('')
  const [stack, setStack] = useState('')
  const [platform, setPlatform] = useState('')
  const [year, setYear] = useState('')

  const stacks = useMemo(
    () =>
      Array.from(new Set(ALL_PROJECTS.flatMap((p) => p.stacks.map((s) => s.toLowerCase())))).sort(),
    []
  )

  const years = useMemo(
    () =>
      Array.from(new Set(ALL_PROJECTS.map((p) => p.year).filter(Boolean))).sort((a, b) =>
        b.localeCompare(a)
      ),
    []
  )

  const platforms = useMemo(
    () => Array.from(new Set(ALL_PROJECTS.map((p) => p.platform).filter(Boolean))).sort(),
    []
  )

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return ALL_PROJECTS.filter((project) => {
      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        (project.highlight?.toLowerCase().includes(query) ?? false)

      const matchesStack = stack ? project.stacks.map((s) => s.toLowerCase()).includes(stack) : true
      const matchesPlatform = platform ? project.platform === platform : true
      const matchesYear = year ? project.year === year : true

      return matchesSearch && matchesStack && matchesPlatform && matchesYear
    })
  }, [search, stack, platform, year])

  const flagshipProjects = useMemo(() => getFlagshipProjects(ALL_PROJECTS), [])
  const lightweightProjects = useMemo(() => getLightweightProjects(ALL_PROJECTS), [])

  const hasActiveFilters = Boolean(search.trim() || stack || platform || year)

  const clearFilters = () => {
    setSearch('')
    setStack('')
    setPlatform('')
    setYear('')
  }

  return (
    <RootLayout>
      <div className='w-full max-w-6xl mx-auto px-6 md:px-12 pt-28 pb-20 min-h-[75vh] flex flex-col'>
        {/* Breadcrumb */}
        <nav
          aria-label='Breadcrumb'
          className='flex items-center gap-2 text-xs text-base-content/85 mb-8'
        >
          <Link
            to='/'
            className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            Home
          </Link>
          <span aria-hidden='true'>/</span>
          <span aria-current='page' className='text-neutral-content font-semibold'>
            Projects
          </span>
        </nav>

        <TitleSection />

        {/* Filter Controls Bar */}
        <div className='bg-base-200/70 border border-base-content/15 rounded-xl p-3.5 mb-10'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'>
            {/* Search Input */}
            <div className='relative'>
              <label htmlFor='projects-search' className='sr-only'>
                Search projects
              </label>
              <IoSearchOutline
                aria-hidden='true'
                className='absolute left-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={16}
              />
              <input
                id='projects-search'
                type='text'
                placeholder='Search projects...'
                className='w-full h-10 pl-9 pr-3 rounded-lg bg-base-100 border border-base-content/20 text-sm text-neutral-content placeholder:text-base-content/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Stack Select */}
            <div className='relative'>
              <label htmlFor='projects-stack' className='sr-only'>
                Filter by tech stack
              </label>
              <IoCodeSlashOutline
                aria-hidden='true'
                className='absolute left-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={16}
              />
              <select
                id='projects-stack'
                className='w-full h-10 pl-9 pr-9 rounded-lg bg-base-100 border border-base-content/20 text-sm text-neutral-content focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors appearance-none cursor-pointer'
                value={stack}
                onChange={(e) => setStack(e.target.value)}
              >
                <option value=''>All Tech</option>
                {stacks.map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
              <IoChevronDownOutline
                aria-hidden='true'
                className='absolute right-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={15}
              />
            </div>

            {/* Platform Select */}
            <div className='relative'>
              <label htmlFor='projects-platform' className='sr-only'>
                Filter by platform
              </label>
              <IoPhonePortraitOutline
                aria-hidden='true'
                className='absolute left-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={16}
              />
              <select
                id='projects-platform'
                className='w-full h-10 pl-9 pr-9 rounded-lg bg-base-100 border border-base-content/20 text-sm text-neutral-content focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors appearance-none cursor-pointer'
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                <option value=''>All Platforms</option>
                {platforms.map((p) => (
                  <option key={p} value={p}>
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </option>
                ))}
              </select>
              <IoChevronDownOutline
                aria-hidden='true'
                className='absolute right-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={15}
              />
            </div>

            {/* Year Select */}
            <div className='relative'>
              <label htmlFor='projects-year' className='sr-only'>
                Filter by year
              </label>
              <IoCalendarOutline
                aria-hidden='true'
                className='absolute left-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={16}
              />
              <select
                id='projects-year'
                className='w-full h-10 pl-9 pr-9 rounded-lg bg-base-100 border border-base-content/20 text-sm text-neutral-content focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors appearance-none cursor-pointer'
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value=''>All Years</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <IoChevronDownOutline
                aria-hidden='true'
                className='absolute right-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
                size={15}
              />
            </div>
          </div>

          {/* Results Counter & Reset */}
          <div className='flex items-center justify-between pt-3 mt-3 border-t border-base-content/15 text-xs text-base-content/85'>
            <span>
              Showing <strong className='text-neutral-content'>{filteredProjects.length}</strong>{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
            {hasActiveFilters && (
              <button
                type='button'
                onClick={clearFilters}
                className='inline-flex items-center gap-1 text-primary hover:text-primary-focus hover:underline font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
              >
                <IoCloseCircleOutline size={14} aria-hidden='true' />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Project Listings */}
        <div className='flex-1'>
          {filteredProjects.length === 0 ? (
            <div className='card-clean p-12 text-center flex flex-col items-center justify-center gap-3 min-h-[260px]'>
              <IoSearchOutline size={36} aria-hidden='true' className='text-base-content/70' />
              <h2 className='text-base font-bold text-neutral-content'>
                No matching projects found
              </h2>
              <p className='text-sm text-base-content max-w-sm'>
                Try relaxing your search query or removing filter constraints.
              </p>
              {hasActiveFilters && (
                <button
                  type='button'
                  onClick={clearFilters}
                  className='btn-secondary-custom text-xs mt-2'
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : hasActiveFilters ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {filteredProjects.map((project) => (
                <ProjectItem key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className='space-y-14'>
              {/* Flagship Projects with full Case Studies */}
              <section aria-labelledby='flagship-projects-heading'>
                <div className='flex items-baseline justify-between gap-4 mb-6'>
                  <div>
                    <h2
                      id='flagship-projects-heading'
                      className='text-xl sm:text-2xl font-bold font-display text-neutral-content tracking-tight'
                    >
                      Flagship Case Studies
                    </h2>
                    <p className='text-sm text-base-content mt-1'>
                      Deep dives covering problem context, architecture, trade-offs, and shipped
                      outcomes.
                    </p>
                  </div>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {flagshipProjects.map((project) => (
                    <ProjectItem key={project.id} project={project} />
                  ))}
                </div>
              </section>

              {/* Lightweight Projects */}
              <section
                aria-labelledby='more-projects-heading'
                className='pt-10 border-t border-base-content/15'
              >
                <div className='mb-6'>
                  <h2
                    id='more-projects-heading'
                    className='text-xl sm:text-2xl font-bold font-display text-neutral-content tracking-tight'
                  >
                    More Shipped Work
                  </h2>
                  <p className='text-sm text-base-content mt-1'>
                    Published utilities and open-source starter repositories linking directly to
                    storefront and source.
                  </p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {lightweightProjects.map((project) => (
                    <ProjectItem key={project.id} project={project} />
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </RootLayout>
  )
}

export default ProjectsPage
