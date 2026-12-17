import { ReactElement } from 'react'
import { IoArrowForwardOutline, IoMailOutline } from 'react-icons/io5'
import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si'
import CopyEmailButton from '@/components/CopyEmailButton/CopyEmailButton'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, MEDIUM_URL } from '@/constants/contact'

interface ContactChannel {
  name: string
  handle: string
  description: string
  href: string
  icon: ReactElement
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    name: 'LinkedIn',
    handle: 'in/syubban-fakhriya',
    description: 'Best for recruiting, engineering roles, and professional messages',
    href: LINKEDIN_URL,
    icon: <SiLinkedin size={18} aria-hidden='true' />
  },
  {
    name: 'GitHub',
    handle: '@HellBus1',
    description: 'Source code for Flagship Projects, experiments, and open-source tools',
    href: GITHUB_URL,
    icon: <SiGithub size={18} aria-hidden='true' />
  },
  {
    name: 'Medium',
    handle: '@fakrii',
    description: 'Technical Articles on Spring Boot transactions, JVM GC, and mobile',
    href: MEDIUM_URL,
    icon: <SiMedium size={18} aria-hidden='true' />
  }
]

const ContactSection = () => {
  return (
    <section
      id='contact'
      aria-labelledby='about-contact-heading'
      className='pt-10 border-t border-base-content/15 scroll-mt-24'
    >
      <div className='mb-6'>
        <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-1 block'>
          Contact
        </span>
        <h2
          id='about-contact-heading'
          className='text-2xl sm:text-3xl font-bold font-display text-neutral-content tracking-tight'
        >
          Get in Touch
        </h2>
      </div>

      <div className='grid gap-6 md:grid-cols-2'>
        {/* Primary Direct Email Card */}
        <div className='card-clean p-6 flex flex-col justify-between gap-6'>
          <div>
            <div className='flex items-center gap-2 text-primary mb-2'>
              <IoMailOutline size={18} aria-hidden='true' />
              <h3 className='text-base font-bold text-neutral-content'>Direct Email</h3>
            </div>
            <p className='text-sm text-base-content leading-relaxed mb-5'>
              Reach out directly for freelance backend/web/mobile engagements or senior software
              engineering roles. I typically reply within 24 hours.
            </p>

            <p className='font-mono text-sm sm:text-base font-semibold text-neutral-content bg-base-300 border border-base-content/15 rounded-lg px-3.5 py-2.5 mb-4 break-all'>
              {CONTACT_EMAIL}
            </p>

            <div className='flex flex-wrap items-start gap-3'>
              <CopyEmailButton email={CONTACT_EMAIL} />
              <a href={`mailto:${CONTACT_EMAIL}`} className='btn-secondary-custom min-h-[40px]'>
                <IoMailOutline size={16} aria-hidden='true' />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          <p className='pt-4 border-t border-base-content/15 text-xs text-base-content/85'>
            Based in Jakarta, Indonesia (UTC+7) · Remote-friendly
          </p>
        </div>

        {/* Direct Profiles */}
        <div className='card-clean p-6 flex flex-col justify-between'>
          <div>
            <h3 className='text-base font-bold text-neutral-content mb-4'>Direct Profiles</h3>
            <ul className='divide-y divide-base-content/15 border-y border-base-content/15'>
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.name}>
                  <a
                    href={channel.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center justify-between gap-4 py-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md'
                  >
                    <div className='flex items-start gap-3 min-w-0'>
                      <span className='mt-0.5 text-primary flex-shrink-0'>{channel.icon}</span>
                      <div className='min-w-0'>
                        <div className='flex items-center gap-2 flex-wrap'>
                          <span className='text-sm font-semibold text-neutral-content group-hover:text-primary transition-colors'>
                            {channel.name}
                          </span>
                          <span className='text-xs font-mono text-base-content/85'>
                            {channel.handle}
                          </span>
                        </div>
                        <p className='text-xs text-base-content/85 mt-0.5 leading-relaxed'>
                          {channel.description}
                        </p>
                      </div>
                    </div>
                    <IoArrowForwardOutline
                      size={16}
                      aria-hidden='true'
                      className='text-primary flex-shrink-0 transition-transform group-hover:translate-x-0.5'
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
