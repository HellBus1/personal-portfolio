interface ServiceScope {
  index: string
  title: string
  summary: string
  stack: string[]
}

const SERVICE_SCOPES: ServiceScope[] = [
  {
    index: '01',
    title: 'Backend & Payment / API Systems',
    summary:
      'Architecting and stabilizing Java and Spring Boot microservices, REST APIs, database transaction boundaries, and JVM performance tuning for payment or data-critical workloads.',
    stack: ['Java', 'Spring Boot', 'JPA / Hibernate', 'PostgreSQL', 'Docker']
  },
  {
    index: '02',
    title: 'Web Applications & Interfaces',
    summary:
      'Building fast, accessible React and TypeScript web apps, including financial calculators, interactive dashboards, and SEO-ready static sites with WCAG AA dark and light themes.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite']
  },
  {
    index: '03',
    title: 'Mobile Applications',
    summary:
      'Shipping offline-first native Android applications and cross-platform Flutter utilities designed for small release footprints, clean architecture, and reliable local persistence.',
    stack: ['Kotlin', 'Jetpack Compose', 'Room SQLite', 'Flutter']
  }
]

const ServicesSection = () => {
  return (
    <section
      aria-labelledby='home-services-heading'
      className='w-full max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 border-t border-base-content/15'
    >
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10'>
        <div>
          <span className='text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-2 block'>
            Freelance &amp; Engineering Scopes
          </span>
          <h2
            id='home-services-heading'
            className='text-3xl sm:text-4xl font-bold font-display text-neutral-content tracking-tight'
          >
            How I Can Help
          </h2>
        </div>
        <p className='text-sm text-base-content max-w-md leading-relaxed'>
          Focused technical scopes grounded in production stacks I ship daily. Available for
          targeted freelance engagements and senior team roles.
        </p>
      </div>

      <ol className='divide-y divide-base-content/15 border-y border-base-content/15'>
        {SERVICE_SCOPES.map((scope) => (
          <li
            key={scope.index}
            className='py-7 grid grid-cols-1 lg:grid-cols-[4rem_18rem_1fr] gap-3 lg:gap-8 items-start'
          >
            <span aria-hidden='true' className='font-mono text-xs font-semibold text-primary pt-1'>
              {scope.index}
            </span>

            <h3 className='text-lg font-bold font-display text-neutral-content'>{scope.title}</h3>

            <div>
              <p className='text-sm sm:text-base text-base-content leading-relaxed mb-3.5'>
                {scope.summary}
              </p>
              <ul aria-label={`${scope.title} technologies`} className='flex flex-wrap gap-2'>
                {scope.stack.map((tech) => (
                  <li key={tech} className='tag-pill'>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default ServicesSection
