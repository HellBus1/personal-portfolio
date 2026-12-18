import { Link } from 'react-router-dom'
import { IoArrowForwardOutline, IoMailOutline } from 'react-icons/io5'
import { SiLinkedin } from 'react-icons/si'
import CopyEmailButton from '@/components/CopyEmailButton/CopyEmailButton'
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/constants/contact'
import { RouteName } from '@/constants/RouteName'

const ContactCtaSection = () => {
  return (
    <section
      id='contact-section'
      aria-labelledby='home-contact-heading'
      className='w-full max-w-6xl mx-auto px-6 md:px-12 pt-4 pb-20 md:pb-24 scroll-mt-24'
    >
      <div className='card-clean p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8'>
        <div className='max-w-xl'>
          <span className='text-xs font-mono font-semibold tracking-wider text-primary uppercase mb-2 block'>
            Get in Touch
          </span>
          <h2
            id='home-contact-heading'
            className='text-2xl sm:text-3xl font-bold font-display text-neutral-content tracking-tight mb-3'
          >
            Open for select freelance engagements and senior engineering roles.
          </h2>
          <p className='text-sm sm:text-base text-base-content leading-relaxed mb-3'>
            Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className='font-mono font-semibold text-neutral-content underline decoration-primary/60 underline-offset-4 hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or connect on LinkedIn. Based in Jakarta (UTC+7) — I typically respond within 24 hours.
          </p>
        </div>

        <div className='flex flex-col items-start gap-3'>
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

          <Link
            to={`${RouteName.ABOUT}#contact`}
            className='inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-focus transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            <span>More contact details &amp; background on About</span>
            <IoArrowForwardOutline
              size={14}
              aria-hidden='true'
              className='group-hover:translate-x-0.5 transition-transform'
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ContactCtaSection
