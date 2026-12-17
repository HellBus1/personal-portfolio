import { SiGithub, SiLinkedin, SiMedium } from 'react-icons/si'
import { FaInstagram } from 'react-icons/fa'
import { IoArrowUp } from 'react-icons/io5'
import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, MEDIUM_URL } from '@/constants/contact'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className='w-full border-t border-base-content/15 bg-base-100/60 py-10 mt-auto'>
      <div className='w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6'>
        {/* Left: Identity & Socials */}
        <div className='flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left'>
          <div>
            <span className='font-display text-lg font-bold text-neutral-content tracking-tight'>
              Syubban Fakhriya
            </span>
            <p className='text-xs text-base-content/85 mt-0.5'>
              Software Engineer &amp; Content Writer
            </p>
          </div>

          <div className='hidden sm:block h-4 w-px bg-base-content/20 mx-2' />

          {/* Social Icons */}
          <div className='flex items-center gap-3 text-base-content'>
            <a
              href={GITHUB_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-primary transition-colors p-1.5 rounded-md hover:bg-base-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
              aria-label='GitHub profile'
            >
              <SiGithub size={16} aria-hidden='true' />
            </a>
            <a
              href={LINKEDIN_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-primary transition-colors p-1.5 rounded-md hover:bg-base-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
              aria-label='LinkedIn profile'
            >
              <SiLinkedin size={16} aria-hidden='true' />
            </a>
            <a
              href={MEDIUM_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-primary transition-colors p-1.5 rounded-md hover:bg-base-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
              aria-label='Medium publications'
            >
              <SiMedium size={16} aria-hidden='true' />
            </a>
            <a
              href={INSTAGRAM_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-primary transition-colors p-1.5 rounded-md hover:bg-base-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
              aria-label='Instagram profile'
            >
              <FaInstagram size={16} aria-hidden='true' />
            </a>
          </div>
        </div>

        {/* Right: Copyright, Version, Back to top */}
        <div className='flex items-center gap-4 text-xs text-base-content/85'>
          <span>© {currentYear} Syubban</span>
          <span className='px-2 py-0.5 rounded text-[11px] bg-base-200 border border-base-content/15 text-neutral-content font-mono'>
            v{__APP_VERSION__}
          </span>
          <button
            type='button'
            onClick={scrollToTop}
            className='flex items-center justify-center w-8 h-8 rounded-lg border border-base-content/15 bg-base-200/60 hover:bg-base-200 hover:text-primary text-neutral-content transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
            aria-label='Back to top'
            title='Scroll to top'
          >
            <IoArrowUp size={16} aria-hidden='true' />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
