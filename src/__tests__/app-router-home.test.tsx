import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { routes } from '@/routes'

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
const originalScrollIntoViewDescriptor = Object.getOwnPropertyDescriptor(
  Element.prototype,
  'scrollIntoView'
)

function renderAtRoute(initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  const result = render(<RouterProvider router={router} />)
  return { ...result, router }
}

describe('App-Router Homepage seam', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    if (originalClipboardDescriptor) {
      Object.defineProperty(navigator, 'clipboard', originalClipboardDescriptor)
    } else {
      delete (navigator as unknown as Record<string, unknown>).clipboard
    }
    if (originalScrollIntoViewDescriptor) {
      Object.defineProperty(Element.prototype, 'scrollIntoView', originalScrollIntoViewDescriptor)
    } else {
      delete (Element.prototype as unknown as Record<string, unknown>).scrollIntoView
    }
  })

  it('renders grounded dual-audience hero without vanity stat boxes and links canonical profiles', () => {
    renderAtRoute(['/'])

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)

    const main = screen.getByRole('main')
    expect(main).toHaveTextContent(/PT\. SMBC Indonesia/i)
    expect(main).toHaveTextContent(/3\+ years/i)
    expect(main).toHaveTextContent(/freelance/i)
    expect(main).toHaveTextContent(/senior/i)

    // No vanity stat boxes
    expect(screen.queryByText(/2\+ Yrs/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Projects Built/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Articles Written/i)).not.toBeInTheDocument()

    // Semantic hero jump CTAs
    const heroSection = h1s[0].closest('section') as HTMLElement
    const hero = within(heroSection)
    expect(hero.getByRole('link', { name: /explore flagship projects/i })).toHaveAttribute(
      'href',
      '#projects-section'
    )
    expect(hero.getByRole('link', { name: /get in touch/i })).toHaveAttribute(
      'href',
      '#contact-section'
    )

    // Canonical external profile links (never broken syubban-fakhriya)
    const heroLinks = hero.getAllByRole('link')
    expect(
      heroLinks.some((link) => link.getAttribute('href') === 'https://github.com/HellBus1')
    ).toBe(true)
    expect(
      heroLinks.some((link) => link.getAttribute('href') === 'https://www.linkedin.com/in/syubban/')
    ).toBe(true)
    expect(
      heroLinks.some((link) => link.getAttribute('href') === 'https://medium.com/@fakrii')
    ).toBe(true)

    const brokenLinkedInLinks = within(main)
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.includes('syubban-fakhriya'))
    expect(brokenLinkedInLinks).toHaveLength(0)
  })

  it('spotlights 3 Flagship Projects, a More Shipped Work strip with direct external links, and 3 How I Can Help scopes', () => {
    renderAtRoute(['/'])

    // Flagship Projects section with crawlable Case Study <Link>s and external links
    const projectsSection = document.getElementById('projects-section')
    expect(projectsSection).not.toBeNull()
    const flagship = within(projectsSection as HTMLElement)
    const flagshipLinks = flagship.getAllByRole('link')

    const expectedFlagshipRoutes = [
      {
        name: 'VentNote',
        caseStudyPath: '/projects/ventnote',
        externalUrl: 'https://github.com/HellBus1/VentNote'
      },
      {
        name: 'InvestCount',
        caseStudyPath: '/projects/investcount',
        externalUrl: 'https://investcount.mattrmost.com/'
      },
      {
        name: 'Spring Boot Exploration',
        caseStudyPath: '/projects/spring-boot-exploration',
        externalUrl: 'https://github.com/HellBus1/spring-playground'
      }
    ]

    for (const item of expectedFlagshipRoutes) {
      expect(flagship.getByRole('heading', { level: 3, name: item.name })).toBeInTheDocument()
      expect(flagshipLinks.some((link) => link.getAttribute('href') === item.caseStudyPath)).toBe(
        true
      )
      expect(flagshipLinks.some((link) => link.getAttribute('href') === item.externalUrl)).toBe(
        true
      )
    }

    // No retired internal project routes anywhere on /
    const allMainLinks = within(screen.getByRole('main')).getAllByRole('link')
    expect(
      allMainLinks.filter(
        (link) =>
          link.getAttribute('href') === '/projects/ventfit' ||
          link.getAttribute('href') === '/projects/react-tailwind-starter'
      )
    ).toHaveLength(0)

    // Compact "More Shipped Work" strip with direct external links
    const moreHeading = screen.getByRole('heading', { level: 2, name: /more shipped work/i })
    const moreSection = moreHeading.closest('section')
    expect(moreSection).not.toBeNull()
    const more = within(moreSection as HTMLElement)

    expect(more.getByRole('heading', { level: 3, name: 'VentFit' })).toBeInTheDocument()
    expect(
      more.getByRole('heading', { level: 3, name: 'ts-react-tailwind-starter' })
    ).toBeInTheDocument()

    const ventFitLink = more
      .getAllByRole('link')
      .find(
        (link) =>
          link.getAttribute('href') ===
          'https://play.google.com/store/apps/details?id=com.digiventure.ventfit'
      )
    expect(ventFitLink).toBeDefined()
    expect(ventFitLink).toHaveAttribute('target', '_blank')
    expect(ventFitLink).toHaveAttribute('rel', 'noopener noreferrer')

    const starterLink = more
      .getAllByRole('link')
      .find(
        (link) =>
          link.getAttribute('href') === 'https://github.com/HellBus1/ts-react-tailwind-starter'
      )
    expect(starterLink).toBeDefined()
    expect(starterLink).toHaveAttribute('target', '_blank')
    expect(starterLink).toHaveAttribute('rel', 'noopener noreferrer')

    // "How I Can Help" freelance section with 3 grounded scopes and no pricing tables
    const servicesHeading = screen.getByRole('heading', { level: 2, name: /how i can help/i })
    const servicesSection = servicesHeading.closest('section')
    expect(servicesSection).not.toBeNull()
    const services = within(servicesSection as HTMLElement)

    const scopeHeadings = services.getAllByRole('heading', { level: 3 })
    expect(scopeHeadings).toHaveLength(3)
    expect(services.queryByRole('table')).not.toBeInTheDocument()
    expect(servicesSection).toHaveTextContent(/Java/i)
    expect(servicesSection).toHaveTextContent(/Spring Boot/i)
    expect(servicesSection).toHaveTextContent(/React/i)
    expect(servicesSection).toHaveTextContent(/TypeScript/i)
    expect(servicesSection).toHaveTextContent(/Kotlin/i)
    expect(servicesSection).toHaveTextContent(/Flutter/i)
  })

  it('renders closing Contact CTA with Copy Email feedback and scrolls to #contact when following /about#contact', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const scrollIntoView = vi.fn()
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    Element.prototype.scrollIntoView = scrollIntoView

    const user = userEvent.setup()

    renderAtRoute(['/'])

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    })

    const ctaSection = document.getElementById('contact-section')
    expect(ctaSection).not.toBeNull()
    const cta = within(ctaSection as HTMLElement)

    expect(ctaSection).toHaveTextContent('mosmatter1@gmail.com')

    const mailtoLink = cta
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === 'mailto:mosmatter1@gmail.com')
    expect(mailtoLink).toBeDefined()

    const copyButton = cta.getByRole('button', { name: /copy email/i })
    await user.click(copyButton)

    expect(writeText).toHaveBeenCalledWith('mosmatter1@gmail.com')
    expect(cta.getByRole('status')).toHaveTextContent(/copied/i)

    // Navigating via /about#contact scrolls directly to #contact instead of resetting to top
    scrollTo.mockClear()
    const aboutContactLink = cta
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === '/about#contact')
    expect(aboutContactLink).toBeDefined()
    await user.click(aboutContactLink as HTMLElement)

    expect(document.getElementById('contact')).not.toBeNull()
    expect(scrollIntoView).toHaveBeenCalledTimes(1)
    expect(scrollTo).not.toHaveBeenCalled()
  })
})
