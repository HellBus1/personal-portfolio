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

describe('App-Router Articles seam', () => {
  it('renders only the three curated engineering Articles with verified Medium dates and safe external links', () => {
    renderAtRoute(['/articles'])

    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 3 articles')

    // All three curated engineering Articles are present with verified Medium dates
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Transactional: What Happens When the Process Fails\?/i
      })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Choosing a Garbage Collector in Spring Boot Effectively/i
      })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /React Native vs Flutter: Which Framework Reigns Supreme/i
      })
    ).toBeInTheDocument()

    // Dated 2023 ChatGPT productivity post is removed
    expect(screen.queryByText(/Boost Your Productivity with ChatGPT/i)).not.toBeInTheDocument()

    // Verified publication dates are rendered via semantic <time> elements
    const timeElements = document.querySelectorAll('article time[datetime]')
    expect(Array.from(timeElements).map((el) => el.getAttribute('datetime'))).toEqual([
      '2025-06-30',
      '2025-01-12',
      '2023-04-27'
    ])
    expect(screen.getByText('Jun 30, 2025')).toBeInTheDocument()
    expect(screen.getByText('Jan 12, 2025')).toBeInTheDocument()
    expect(screen.getByText('Apr 27, 2023')).toBeInTheDocument()

    // Every Article external link uses target="_blank" and rel="noopener noreferrer"
    const mediumLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('https://fakrii.medium.com/'))
    expect(mediumLinks).toHaveLength(3)
    for (const link of mediumLinks) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('filters articles by search query, category, and tag, and resets filters cleanly', async () => {
    const user = userEvent.setup()
    renderAtRoute(['/articles'])

    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 3 articles')

    // Filter by search query
    const searchInput = screen.getByRole('textbox', { name: /search articles/i })
    await user.type(searchInput, 'Garbage Collector')
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 1 article')
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Choosing a Garbage Collector in Spring Boot Effectively/i
      })
    ).toBeInTheDocument()

    // Reset filters
    await user.click(screen.getByRole('button', { name: /reset filters/i }))
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 3 articles')

    // Filter by category
    const categorySelect = screen.getByRole('combobox', { name: /filter by category/i })
    await user.selectOptions(categorySelect, 'Software Engineering')
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 2 articles')

    // Narrow further by tag
    const tagSelect = screen.getByRole('combobox', { name: /filter by tag/i })
    await user.selectOptions(tagSelect, 'jpa')
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 1 article')
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Transactional: What Happens When the Process Fails\?/i
      })
    ).toBeInTheDocument()

    // Combine filters to zero matches and recover via Clear filters
    await user.selectOptions(categorySelect, 'Mobile Engineering')
    expect(screen.getByText(/no matching articles found/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /clear filters/i }))
    expect(screen.getByText(/showing/i)).toHaveTextContent('Showing 3 articles')
  })

  it('uses a semantic link for the Home ArticleSection CTA and previews all 3 curated Articles', () => {
    renderAtRoute(['/'])

    const articlesSection = document.getElementById('articles-section')
    expect(articlesSection).not.toBeNull()

    const sectionQueries = within(articlesSection as HTMLElement)
    const viewAllLink = sectionQueries.getByRole('link', { name: /read all 3 articles/i })
    expect(viewAllLink).toHaveAttribute('href', '/articles')

    const mediumLinks = sectionQueries
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('https://fakrii.medium.com/'))
    expect(mediumLinks).toHaveLength(3)
  })
})
