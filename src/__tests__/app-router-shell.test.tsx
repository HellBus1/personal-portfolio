import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ReactDOMServer from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from '@/routes'

function renderAtRoute(initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  const result = render(<RouterProvider router={router} />)
  return { ...result, router }
}

describe('App-Router shell, theme, and Legal Pages seam', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    document.head.innerHTML =
      '<meta name="theme-color" content="#0a0d14" /><meta name="color-scheme" content="dark light" />'
  })

  it('maintains SSR/client hydration parity on ThemeSwitcher and syncs data-theme, color-scheme, and theme-color on toggle', async () => {
    const user = userEvent.setup()

    // Even when a returning visitor has myLight persisted, SSR renders dark default cleanly
    localStorage.setItem('theme', 'myLight')
    const ssrRouter = createMemoryRouter(routes, { initialEntries: ['/'] })
    const ssrHtml = ReactDOMServer.renderToString(<RouterProvider router={ssrRouter} />)
    expect(ssrHtml).toContain('Switch to light theme')

    // Client mount syncs to persisted light theme without clobbering localStorage
    renderAtRoute(['/'])

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('myLight')
      expect(document.head.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
        '#fafaf9'
      )
      expect(
        document.head.querySelector('meta[name="color-scheme"]')?.getAttribute('content')
      ).toBe('light')
      expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument()
    })

    // Toggling switches cleanly back to dark and persists
    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }))

    await waitFor(() => {
      expect(localStorage.getItem('theme')).toBe('myDark')
      expect(document.documentElement.getAttribute('data-theme')).toBe('myDark')
      expect(document.head.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
        '#0a0d14'
      )
      expect(
        document.head.querySelector('meta[name="color-scheme"]')?.getAttribute('content')
      ).toBe('dark')
    })
  })

  it('highlights Projects in Navbar while viewing a Case Study and uses canonical LinkedIn in Footer', async () => {
    renderAtRoute(['/projects/ventnote'])

    const projectsLinks = screen.getAllByRole('link', { name: 'Projects' })
    expect(projectsLinks.some((link) => link.getAttribute('aria-current') === 'page')).toBe(true)

    const linkedinLink = screen.getByRole('link', { name: /linkedin profile/i })
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/syubban-fakhriya/')

    expect(screen.getByText(/^v\d+\.\d+\.\d+$/)).toBeInTheDocument()
  })

  it('renders all three Google Play Legal Pages with accessible navigation and mosmatter1@gmail.com intact', async () => {
    const legalRoutes = [
      '/ventnote-privacy-policy',
      '/ventnote-oauth-privacy-policy',
      '/ventfit-privacy-policy'
    ]

    for (const path of legalRoutes) {
      const { unmount } = renderAtRoute([path])
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      expect(screen.getByRole('navigation', { name: /breadcrumb/i })).toBeInTheDocument()
      const emailLinks = screen.getAllByRole('link', { name: /mosmatter1@gmail\.com/i })
      expect(emailLinks.length).toBeGreaterThanOrEqual(1)
      expect(emailLinks[0]).toHaveAttribute('href', 'mailto:mosmatter1@gmail.com')
      unmount()
    }
  })
})
