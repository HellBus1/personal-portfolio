import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { routes } from '@/routes'

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard')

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
  })

  it('renders grounded dual-audience hero without AI-portfolio clichés or vanity stat boxes', () => {
    renderAtRoute(['/'])

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)

    const main = screen.getByRole('main')
    expect(main).toHaveTextContent(/PT\. SMBC Indonesia/i)
    expect(main).toHaveTextContent(/3\+ years/i)
    expect(main).toHaveTextContent(/freelance/i)

    // No AI clichés: no pulsing dot, no blurred halo, no hover zoom, no vanity stat boxes
    expect(main.querySelector('.animate-pulse')).toBeNull()
    expect(main.querySelector('.blur-md')).toBeNull()
    expect(main.innerHTML).not.toContain('scale-105')
    expect(screen.queryByText(/2\+ Yrs/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Projects Built/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Articles Written/i)).not.toBeInTheDocument()

    // Canonical LinkedIn link in hero (never broken syubban-fakhriya)
    const linkedInLinks = within(main)
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href') === 'https://www.linkedin.com/in/syubban/')
    expect(linkedInLinks.length).toBeGreaterThanOrEqual(1)
    expect(main.innerHTML).not.toContain('syubban-fakhriya')
  })

  it('spotlights 3 Flagship Projects, a More Shipped Work strip for VentFit & ts-react-tailwind-starter, and 3 How I Can Help scopes', () => {
    renderAtRoute(['/'])

    // Flagship Projects section with Case Study links
    const projectsSection = document.getElementById('projects-section')
    expect(projectsSection).not.toBeNull()
    const flagship = within(projectsSection as HTMLElement)
    expect(flagship.getByRole('heading', { level: 3, name: 'VentNote' })).toBeInTheDocument()
    expect(flagship.getByRole('heading', { level: 3, name: 'InvestCount' })).toBeInTheDocument()
    expect(
      flagship.getByRole('heading', { level: 3, name: 'Spring Boot Exploration' })
    ).toBeInTheDocument()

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

    // "How I Can Help" freelance section with 3 grounded scopes
    const servicesHeading = screen.getByRole('heading', { level: 2, name: /how i can help/i })
    const servicesSection = servicesHeading.closest('section')
    expect(servicesSection).not.toBeNull()
    const services = within(servicesSection as HTMLElement)

    const scopeHeadings = services.getAllByRole('heading', { level: 3 })
    expect(scopeHeadings).toHaveLength(3)
    expect(servicesSection).toHaveTextContent(/Java/i)
    expect(servicesSection).toHaveTextContent(/Spring Boot/i)
    expect(servicesSection).toHaveTextContent(/React/i)
    expect(servicesSection).toHaveTextContent(/TypeScript/i)
    expect(servicesSection).toHaveTextContent(/Kotlin/i)
    expect(servicesSection).toHaveTextContent(/Flutter/i)
  })

  it('renders a closing Contact CTA band with Copy Email feedback, direct mailto, and About contact link', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()

    renderAtRoute(['/'])

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    })

    const ctaSection = document.getElementById('contact-section')
    expect(ctaSection).not.toBeNull()
    const cta = within(ctaSection as HTMLElement)

    expect(ctaSection).toHaveTextContent('hello@mattrmost.com')

    const mailtoLink = cta
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === 'mailto:hello@mattrmost.com')
    expect(mailtoLink).toBeDefined()

    const aboutContactLink = cta
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === '/about#contact')
    expect(aboutContactLink).toBeDefined()

    const copyButton = cta.getByRole('button', { name: /copy email/i })
    await user.click(copyButton)

    expect(writeText).toHaveBeenCalledWith('hello@mattrmost.com')
    expect(cta.getByRole('status')).toHaveTextContent(/copied/i)
  })
})
