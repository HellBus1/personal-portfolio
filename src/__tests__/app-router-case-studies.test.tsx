import { render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { routes } from '@/routes'

function renderAtRoute(initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  const result = render(<RouterProvider router={router} />)
  return { ...result, router }
}

describe('App-Router Flagship Case Studies seam', () => {
  it('renders VentNote Case Study grounded in HellBus1/VentNote without stale claims or duplicate <h1>', () => {
    renderAtRoute(['/projects/ventnote'])

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('VentNote')

    const breadcrumb = screen.getByRole('navigation', { name: /breadcrumb/i })
    expect(within(breadcrumb).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/projects'
    )
    expect(within(breadcrumb).getByText('VentNote')).toHaveAttribute('aria-current', 'page')

    // Grounded live repo facts
    const main = screen.getByRole('main')
    expect(main).toHaveTextContent(/Jetpack Compose/i)
    expect(main).toHaveTextContent(/Material 3/i)
    expect(main).toHaveTextContent(/Clean Architecture/i)
    expect(main).toHaveTextContent(/Room/i)
    expect(main).toHaveTextContent(/Hilt/i)
    expect(main).toHaveTextContent(/Coroutines/i)
    expect(main).toHaveTextContent(/2\.95\s*MB/i)
    expect(main).toHaveTextContent(/Rich Markdown Editor|Markdown/i)
    expect(main).toHaveTextContent(/Smart Tags|Custom Tag Manager/i)

    // Eliminated contradictions and unverified legacy claims
    expect(main).not.toHaveTextContent(/Android XML/i)
    expect(main).not.toHaveTextContent(/< 10MB/i)
    expect(main).not.toHaveTextContent(/Zero in production/i)
    expect(main).not.toHaveTextContent(/coming soon/i)

    // Closing Contact CTA band
    const ctaHeading = screen.getByRole('heading', {
      level: 2,
      name: /have a project or role in mind/i
    })
    const ctaSection = ctaHeading.closest('section')
    expect(ctaSection).not.toBeNull()
    expect(
      within(ctaSection as HTMLElement).getByRole('button', { name: /copy email/i })
    ).toBeInTheDocument()
  })

  it('renders InvestCount Case Study grounded in HellBus1/InvestCount with live URL and zero fallback copy', () => {
    renderAtRoute(['/projects/investcount'])

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('InvestCount')

    const main = screen.getByRole('main')
    expect(main).toHaveTextContent(/v1\.7\.1/i)
    expect(main).toHaveTextContent(/35/)
    expect(main).toHaveTextContent(/PPh Final/i)
    expect(main).toHaveTextContent(/LPS/i)
    expect(main).toHaveTextContent(/Budget Planner/i)
    expect(main).toHaveTextContent(/6\b.*guides?/i)
    expect(main).not.toHaveTextContent(/coming soon/i)

    const liveLinks = within(main)
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href') === 'https://investcount.mattrmost.com/')
    expect(liveLinks.length).toBeGreaterThanOrEqual(1)
    for (const link of liveLinks) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }

    expect(
      screen.getByRole('heading', { level: 2, name: /have a project or role in mind/i })
    ).toBeInTheDocument()
  })

  it('renders Spring Boot Exploration Case Study as a modular hub cross-linked to both 2025 Medium Articles', () => {
    renderAtRoute(['/projects/spring-boot-exploration'])

    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('Spring Boot Exploration')

    const main = screen.getByRole('main')
    expect(main).toHaveTextContent(/database-exploration/i)
    expect(main).toHaveTextContent(/garbage-collection-exploration/i)
    expect(main).not.toHaveTextContent(/coming soon/i)

    const transactionalLink = within(main)
      .getAllByRole('link')
      .find(
        (link) =>
          link.getAttribute('href') ===
          'https://fakrii.medium.com/transactional-what-happens-when-the-process-fails-161ac32e900c'
      )
    expect(transactionalLink).toBeDefined()
    expect(transactionalLink).toHaveAttribute('target', '_blank')
    expect(transactionalLink).toHaveAttribute('rel', 'noopener noreferrer')

    const gcLink = within(main)
      .getAllByRole('link')
      .find(
        (link) =>
          link.getAttribute('href') ===
          'https://fakrii.medium.com/choosing-a-garbage-collector-in-spring-boot-effectively-for-maximum-performance-to-prevent-downtime-3836a49a4e08'
      )
    expect(gcLink).toBeDefined()
    expect(gcLink).toHaveAttribute('target', '_blank')
    expect(gcLink).toHaveAttribute('rel', 'noopener noreferrer')

    expect(
      screen.getByRole('heading', { level: 2, name: /have a project or role in mind/i })
    ).toBeInTheDocument()
  })
})
