import { Link } from 'react-router-dom'
import RootLayout from '@/components/RootLayout/RootLayout'
import OverviewSection from './OverviewSection/OverviewSection'
import ExperienceSection from './ExperienceSection/ExperienceSection'
import EngineeringFocusSection from './EngineeringFocusSection/EngineeringFocusSection'
import SkillsSection from './SkillsSection/SkillsSection'
import ContactSection from './ContactSection/ContactSection'

const AboutPage = () => {
  return (
    <RootLayout>
      <div className='w-full max-w-4xl mx-auto px-6 md:px-12 pt-28 pb-20'>
        {/* Breadcrumb */}
        <nav
          aria-label='Breadcrumb'
          className='flex items-center gap-2 text-xs text-base-content/85 mb-10'
        >
          <Link
            to='/'
            className='hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded'
          >
            Home
          </Link>
          <span aria-hidden='true'>/</span>
          <span aria-current='page' className='text-neutral-content font-semibold'>
            About
          </span>
        </nav>

        <div className='space-y-14 md:space-y-16'>
          <OverviewSection />
          <ExperienceSection />
          <EngineeringFocusSection />
          <SkillsSection />
          <ContactSection />
        </div>
      </div>
    </RootLayout>
  )
}

export default AboutPage
