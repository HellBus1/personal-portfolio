interface FocusArea {
  index: string
  title: string
  audience: string
  description: string
}

const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01',
    title: 'Backend & Payment Systems',
    audience: 'Enterprise APIs & JVM Performance',
    description:
      'Building Java and Spring Boot services where @Transactional boundaries, SQL query plans, and JVM garbage collection tuning directly protect uptime and data integrity.'
  },
  {
    index: '02',
    title: 'Full-Stack Web Applications',
    audience: 'React, TypeScript & Static Pre-Rendering',
    description:
      'Delivering fast, accessible React and TypeScript interfaces — from financial calculators like InvestCount to SEO-ready static builds with WCAG AA dark and light themes.'
  },
  {
    index: '03',
    title: 'Pragmatic Mobile & Developer Tooling',
    audience: 'Kotlin, Jetpack Compose & Flutter',
    description:
      'Shipping offline-first Android apps (like VentNote on Google Play with Room SQLite and a ~2.95 MB footprint) alongside reusable TypeScript starter templates.'
  }
]

const EngineeringFocusSection = () => {
  return (
    <section
      aria-labelledby='about-focus-heading'
      className='pt-10 border-t border-base-content/15'
    >
      <div className='mb-6'>
        <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-1 block'>
          Engineering Focus
        </span>
        <h2
          id='about-focus-heading'
          className='text-2xl sm:text-3xl font-bold font-display text-neutral-content tracking-tight'
        >
          What I Build &amp; How I Work
        </h2>
      </div>

      <ol className='divide-y divide-base-content/15 border-y border-base-content/15'>
        {FOCUS_AREAS.map((area) => (
          <li
            key={area.index}
            className='py-6 grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-2 md:gap-8'
          >
            <div>
              <span className='font-mono text-xs font-semibold text-primary block mb-1'>
                {area.index}
              </span>
              <h3 className='text-base font-bold text-neutral-content'>{area.title}</h3>
              <p className='text-xs text-base-content/85 mt-0.5'>{area.audience}</p>
            </div>
            <p className='text-sm text-base-content leading-relaxed'>{area.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default EngineeringFocusSection
