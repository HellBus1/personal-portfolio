import { IoBriefcaseOutline, IoCalendarOutline, IoLocationOutline } from 'react-icons/io5'

interface ExperienceRole {
  role: string
  company: string
  period: string
  tenure: string
  location: string
  summary: string
  highlights: string[]
  stack: string[]
}

const CURRENT_ROLE: ExperienceRole = {
  role: 'Software Engineer',
  company: 'PT. SMBC Indonesia',
  period: '2023 – Present',
  tenure: '3+ years',
  location: 'Jakarta, Indonesia',
  summary:
    'Building and maintaining mission-critical digital payment services and Java/Spring Boot microservices supporting enterprise banking transactions.',
  highlights: [
    'Design and maintain core digital payment processing pipelines with strict transactional integrity and high availability.',
    'Investigate and resolve database query bottlenecks, JPA transaction rollback edge cases, and JVM garbage collection latency.',
    'Deliver production releases in agile sprints alongside product, QA, and infrastructure teams under banking compliance controls.'
  ],
  stack: ['Java', 'Spring Boot', 'JPA / Hibernate', 'SQL', 'Microservices', 'Docker']
}

const ExperienceSection = () => {
  return (
    <section
      aria-labelledby='about-experience-heading'
      className='pt-10 border-t border-base-content/15'
    >
      <div className='mb-6'>
        <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-1 block'>
          Career
        </span>
        <h2
          id='about-experience-heading'
          className='text-2xl sm:text-3xl font-bold font-display text-neutral-content tracking-tight'
        >
          Experience
        </h2>
      </div>

      <article className='card-clean p-6 sm:p-8'>
        <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-base-content/15'>
          <div>
            <div className='flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-1'>
              <IoBriefcaseOutline size={14} aria-hidden='true' />
              <span>Current Role</span>
            </div>
            <h3 className='text-xl font-bold font-display text-neutral-content'>
              {CURRENT_ROLE.role}
            </h3>
            <p className='text-sm sm:text-base font-semibold text-primary mt-0.5'>
              {CURRENT_ROLE.company}
            </p>
          </div>

          <div className='flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs text-base-content/85'>
            <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-base-300 border border-base-content/15 font-medium text-neutral-content'>
              <IoCalendarOutline size={13} aria-hidden='true' className='text-primary' />
              <span>
                {CURRENT_ROLE.period} · {CURRENT_ROLE.tenure}
              </span>
            </span>
            <span className='inline-flex items-center gap-1.5 px-1'>
              <IoLocationOutline size={13} aria-hidden='true' />
              <span>{CURRENT_ROLE.location}</span>
            </span>
          </div>
        </div>

        <p className='text-sm sm:text-base text-base-content leading-relaxed mt-5 mb-5'>
          {CURRENT_ROLE.summary}
        </p>

        <div>
          <h4 className='text-xs font-semibold uppercase tracking-wider text-neutral-content mb-3'>
            Key Contributions
          </h4>
          <ul className='space-y-2.5 text-sm text-base-content list-disc pl-5 marker:text-primary'>
            {CURRENT_ROLE.highlights.map((item) => (
              <li key={item} className='leading-relaxed'>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul
          aria-label='Primary technologies at PT. SMBC Indonesia'
          className='flex flex-wrap gap-2 mt-6 pt-5 border-t border-base-content/15'
        >
          {CURRENT_ROLE.stack.map((tech) => (
            <li key={tech} className='tag-pill'>
              {tech}
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}

export default ExperienceSection
