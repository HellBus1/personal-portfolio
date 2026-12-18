import { IoArrowDownOutline, IoDownloadOutline, IoOpenOutline } from 'react-icons/io5'
import { SiLinkedin } from 'react-icons/si'
import { LINKEDIN_URL, RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '@/constants/contact'

const OverviewSection = () => {
  return (
    <section
      aria-labelledby='about-overview-heading'
      className='flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-10'
    >
      <div className='flex-1 text-center md:text-left'>
        <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-2 block'>
          About
        </span>
        <h1
          id='about-overview-heading'
          className='text-3xl sm:text-4xl md:text-5xl font-bold font-display text-neutral-content tracking-tight mb-5'
        >
          Syubban Fakhriya
        </h1>

        <div className='text-sm sm:text-base text-base-content space-y-3.5 leading-relaxed mb-7 max-w-2xl'>
          <p>
            I&apos;m a Software Engineer in Jakarta with{' '}
            <strong className='text-neutral-content font-semibold'>3+ years of experience</strong>{' '}
            building digital payment microservices at{' '}
            <strong className='text-neutral-content font-semibold'>PT. SMBC Indonesia</strong>. My
            day-to-day work centers on Java, Spring Boot, relational databases, and shipping
            reliable backend services under strict financial reliability standards.
          </p>
          <p>
            Beyond backend systems, I design and build full-stack React and TypeScript web
            applications as well as offline-first Android and Flutter utilities, and publish
            technical Articles on JVM performance and Spring transactions. I&apos;m open to senior
            software engineering roles and select freelance engagements.
          </p>
        </div>

        <div className='flex flex-wrap items-center justify-center md:justify-start gap-3'>
          <a
            href={LINKEDIN_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='btn-primary-custom'
          >
            <SiLinkedin size={16} aria-hidden='true' />
            <span>View LinkedIn Profile</span>
            <IoOpenOutline size={15} aria-hidden='true' />
          </a>

          <a href='#contact' className='btn-secondary-custom'>
            <span>Get in Touch</span>
            <IoArrowDownOutline size={15} aria-hidden='true' />
          </a>

          {RESUME_PDF_PATH && (
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className='btn-secondary-custom'
            >
              <IoDownloadOutline size={16} aria-hidden='true' />
              <span>Download Resume</span>
            </a>
          )}
        </div>
      </div>

      {/* Editorial Portrait Frame (no blur halo, no hover zoom) */}
      <div className='flex-shrink-0'>
        <div className='w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-base-content/15 bg-base-200 p-1'>
          <img
            src='/avatar.webp'
            alt='Syubban Fakhriya'
            width={512}
            height={512}
            className='w-full h-full object-cover rounded-xl'
            loading='eager'
            decoding='async'
            {...({ fetchpriority: 'high' } as Record<string, string>)}
          />
        </div>
      </div>
    </section>
  )
}

export default OverviewSection
