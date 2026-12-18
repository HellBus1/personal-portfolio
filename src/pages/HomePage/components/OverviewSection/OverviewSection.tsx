import { IoArrowDownOutline, IoMailOutline } from 'react-icons/io5'
import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si'
import { GITHUB_URL, LINKEDIN_URL, MEDIUM_URL } from '@/constants/contact'

const OverviewSection = () => {
  return (
    <section
      aria-labelledby='home-hero-heading'
      className='pt-28 pb-16 md:pt-36 md:pb-24 w-full max-w-6xl mx-auto px-6 md:px-12'
    >
      <div className='grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17rem] items-center lg:items-start gap-12 lg:gap-16'>
        {/* Left Column: Editorial Positioning & Actions */}
        <div className='flex flex-col items-center lg:items-start text-center lg:text-left'>
          <p className='text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-4'>
            Software Engineer · PT. SMBC Indonesia · Jakarta (UTC+7)
          </p>

          <h1
            id='home-hero-heading'
            className='text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold font-display text-neutral-content tracking-tight leading-[1.12] mb-6'
          >
            Building <span className='text-primary'>resilient payment backends</span> and reliable
            web &amp; mobile apps.
          </h1>

          <p className='text-base sm:text-lg text-base-content max-w-2xl leading-relaxed mb-8'>
            I&apos;m{' '}
            <strong className='text-neutral-content font-semibold'>Syubban Fakhriya</strong>, a
            Software Engineer with{' '}
            <strong className='text-neutral-content font-semibold'>3+ years of experience</strong>{' '}
            building digital payment microservices in Java and Spring Boot at{' '}
            <strong className='text-neutral-content font-semibold'>PT. SMBC Indonesia</strong>,
            alongside React/TypeScript web applications and Kotlin/Flutter mobile utilities.
            Available for select freelance engagements and senior software engineering roles.
          </p>

          {/* Action CTAs */}
          <div className='flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full'>
            <a href='#projects-section' className='btn-primary-custom'>
              <span>Explore Flagship Projects</span>
              <IoArrowDownOutline size={16} aria-hidden='true' />
            </a>

            <a href='#contact-section' className='btn-secondary-custom'>
              <IoMailOutline size={16} aria-hidden='true' />
              <span>Get in Touch</span>
            </a>

            {/* Direct Profile Links */}
            <div className='flex items-center gap-1.5 pl-1 sm:pl-3 text-base-content'>
              <a
                href={GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='p-2 rounded-lg hover:bg-base-200 hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                aria-label='GitHub profile'
              >
                <SiGithub size={18} aria-hidden='true' />
              </a>
              <a
                href={LINKEDIN_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='p-2 rounded-lg hover:bg-base-200 hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                aria-label='LinkedIn profile'
              >
                <SiLinkedin size={18} aria-hidden='true' />
              </a>
              <a
                href={MEDIUM_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='p-2 rounded-lg hover:bg-base-200 hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                aria-label='Medium articles'
              >
                <SiMedium size={18} aria-hidden='true' />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Portrait Frame (no blur halo, no hover zoom) */}
        <figure className='flex flex-col items-center lg:items-start gap-3 justify-self-center lg:justify-self-end'>
          <div className='w-44 h-44 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-2xl overflow-hidden border border-base-content/15 bg-base-200 p-1.5'>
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
          <figcaption className='text-xs text-base-content/85 text-center lg:text-left leading-relaxed'>
            <span className='block font-semibold text-neutral-content'>
              PT. SMBC Indonesia · 3+ years
            </span>
            <span className='font-mono'>Java · Spring Boot · React · Kotlin</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default OverviewSection
