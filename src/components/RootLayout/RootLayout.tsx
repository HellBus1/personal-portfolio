import ScrollToTop from '@/components/ScrollToTop/ScrollToTop'
import { useSEO } from '@/hooks/useSEO'

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  useSEO()

  return (
    <main className='w-full flex-1'>
      <ScrollToTop />
      {children}
    </main>
  )
}

export default RootLayout
