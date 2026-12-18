import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { routes } from '@/routes'

function renderAtRoute(initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  const result = render(<RouterProvider router={router} />)
  return { ...result, router }
}

describe('App-Router Projects archive seam', () => {
  it('distinguishes Flagship Case Studies from lightweight external Projects using semantic links', () => {
    renderAtRoute(['/projects'])

    // Flagship Projects expose semantic links to their Case Studies
    const links = screen.getAllByRole('link')
    const hrefs = links.map((link) => link.getAttribute('href'))
    expect(hrefs).toContain('/projects/ventnote')
    expect(hrefs).toContain('/projects/investcount')
    expect(hrefs).toContain('/projects/spring-boot-exploration')

    // Lightweight Projects link externally, never to retired thin Case Study routes
    expect(hrefs).not.toContain('/projects/ventfit')
    expect(hrefs).not.toContain('/projects/react-tailwind-starter')
    expect(hrefs).toContain('https://play.google.com/store/apps/details?id=com.digiventure.ventfit')
    expect(hrefs).toContain('https://github.com/HellBus1/ts-react-tailwind-starter')
    expect(hrefs).toContain('https://investcount.mattrmost.com/')

    // Exactly 3 Case Study CTA links (only for the 3 Flagship Projects)
    const caseStudyLinks = screen.getAllByRole('link', { name: /case study/i })
    expect(caseStudyLinks).toHaveLength(3)
  })

  it('filters projects by search query, tech stack, platform, and year, and resets filters cleanly', async () => {
    const user = userEvent.setup()
    renderAtRoute(['/projects'])

    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 5 projects')

    // Filter by search
    const searchInput = screen.getByRole('textbox', { name: /search projects/i })
    await user.type(searchInput, 'InvestCount')
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 1 project')
    expect(screen.getByRole('heading', { level: 3, name: 'InvestCount' })).toBeInTheDocument()

    // Reset filters
    await user.click(screen.getByRole('button', { name: /reset filters/i }))
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 5 projects')

    // Filter by platform = android
    const platformSelect = screen.getByRole('combobox', { name: /filter by platform/i })
    await user.selectOptions(platformSelect, 'android')
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 2 projects')

    // Narrow further by tech stack = kotlin
    const stackSelect = screen.getByRole('combobox', { name: /filter by tech stack/i })
    await user.selectOptions(stackSelect, 'kotlin')
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 1 project')
    expect(screen.getByRole('heading', { level: 3, name: 'VentNote' })).toBeInTheDocument()

    // Filter to zero matches and recover via Clear filters
    const yearSelect = screen.getByRole('combobox', { name: /filter by year/i })
    await user.selectOptions(yearSelect, '2024')
    expect(screen.getByText(/no matching projects found/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /clear filters/i }))
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 5 projects')
  })

  it('uses semantic link for Home ProjectSection view-all CTA and links all 3 Flagship Case Studies', () => {
    renderAtRoute(['/'])

    const projectsSection = document.getElementById('projects-section')
    expect(projectsSection).not.toBeNull()

    const sectionQueries = within(projectsSection as HTMLElement)
    const viewAllLink = sectionQueries.getByRole('link', { name: /view all/i })
    expect(viewAllLink).toHaveAttribute('href', '/projects')

    const sectionHrefs = sectionQueries
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(sectionHrefs).toContain('/projects/ventnote')
    expect(sectionHrefs).toContain('/projects/investcount')
    expect(sectionHrefs).toContain('/projects/spring-boot-exploration')
  })

  it('redirects retired non-Case-Study project routes to /projects and renders 404 for unknown slugs', () => {
    const { router, unmount } = renderAtRoute(['/projects/ventfit'])
    expect(router.state.location.pathname).toBe('/projects')
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument()
    unmount()

    renderAtRoute(['/projects/nonexistent-slug'])
    expect(screen.getByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
  })
})
