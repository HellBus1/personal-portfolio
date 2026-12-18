import RootLayout from '@/components/RootLayout/RootLayout'
import OverviewSection from './components/OverviewSection/OverviewSection'
import ProjectSection from './components/ProjectSection/ProjectSection'
import MoreShippedWorkSection from './components/MoreShippedWorkSection/MoreShippedWorkSection'
import ServicesSection from './components/ServicesSection/ServicesSection'
import ArticleSection from './components/ArticleSection/ArticleSection'
import ContactCtaSection from './components/ContactCtaSection/ContactCtaSection'

const HomePage = () => {
  return (
    <RootLayout>
      <div className='w-full'>
        <OverviewSection />
        <ProjectSection />
        <MoreShippedWorkSection />
        <ServicesSection />
        <ArticleSection />
        <ContactCtaSection />
      </div>
    </RootLayout>
  )
}

export default HomePage
