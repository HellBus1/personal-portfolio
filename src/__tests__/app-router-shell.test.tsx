import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { hydrateRoot } from 'react-dom/client'
import ReactDOMServer from 'react-dom/server'
import { createMemoryRouter, RouteObject, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '@/routes'
import { clientRoutes, resolveClientRoutes } from '@/routes.client'

function collectRoutePaths(table: RouteObject[]): string[] {
  return table.flatMap((route) => [
    ...(route.path ? [route.path] : []),
    ...(route.children ? collectRoutePaths(route.children) : [])
  ])
}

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

  it('hydrates SSR HTML with zero hydration mismatch even when myLight is persisted, and syncs data-theme, color-scheme, and theme-color on toggle', async () => {
    const user = userEvent.setup()

    // Returning light-mode visitor: SSR renders dark default while localStorage has myLight
    localStorage.setItem('theme', 'myLight')
    const ssrRouter = createMemoryRouter(routes, { initialEntries: ['/'] })
    const ssrHtml = ReactDOMServer.renderToString(<RouterProvider router={ssrRouter} />)
    expect(ssrHtml).toContain('Switch to light theme')

    // Hydrate into a container seeded with the exact SSR HTML and assert zero hydration errors
    const container = document.createElement('div')
    container.innerHTML = ssrHtml
    document.body.appendChild(container)
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    const clientRouter = createMemoryRouter(routes, { initialEntries: ['/'] })
    let root: ReturnType<typeof hydrateRoot> | null = null
    try {
      await act(async () => {
        root = hydrateRoot(container, <RouterProvider router={clientRouter} />)
      })

      const hydrationErrors = errorSpy.mock.calls.filter((args) =>
        args.some((arg) => typeof arg === 'string' && /hydrat|did not match/i.test(arg))
      )
      expect(hydrationErrors).toHaveLength(0)

      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('myLight')
        expect(
          document.head.querySelector('meta[name="theme-color"]')?.getAttribute('content')
        ).toBe('#fafaf9')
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
        expect(
          document.head.querySelector('meta[name="theme-color"]')?.getAttribute('content')
        ).toBe('#0a0d14')
        expect(
          document.head.querySelector('meta[name="color-scheme"]')?.getAttribute('content')
        ).toBe('dark')
      })
    } finally {
      errorSpy.mockRestore()
      if (root) {
        await act(async () => {
          root?.unmount()
        })
      }
      container.remove()
    }
  })

  it('highlights Projects in Navbar while viewing a Case Study and uses canonical LinkedIn in Footer', async () => {
    renderAtRoute(['/projects/ventnote'])

    const projectsLinks = screen.getAllByRole('link', { name: 'Projects' })
    expect(projectsLinks.some((link) => link.getAttribute('aria-current') === 'page')).toBe(true)

    const linkedinLink = screen.getByRole('link', { name: /linkedin profile/i })
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/syubban/')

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

  it('keeps clientRoutes in parity with SSR routes and hydrates pre-rendered code-split Legal Pages without mismatch', async () => {
    expect(collectRoutePaths(clientRoutes)).toEqual(collectRoutePaths(routes))

    const targetPath = '/ventnote-privacy-policy'
    const ssrRouter = createMemoryRouter(routes, { initialEntries: [targetPath] })
    const ssrHtml = ReactDOMServer.renderToString(<RouterProvider router={ssrRouter} />)
    expect(ssrHtml).toContain('VentNote Privacy Policy')

    const container = document.createElement('div')
    container.innerHTML = ssrHtml
    document.body.appendChild(container)
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    const resolvedRoutes = await resolveClientRoutes(targetPath)
    const clientRouter = createMemoryRouter(resolvedRoutes, { initialEntries: [targetPath] })
    let root: ReturnType<typeof hydrateRoot> | null = null
    try {
      await act(async () => {
        root = hydrateRoot(container, <RouterProvider router={clientRouter} />)
      })

      const hydrationErrors = errorSpy.mock.calls.filter((args) =>
        args.some(
          (arg) => typeof arg === 'string' && /hydrat|did not match|HydrateFallback/i.test(arg)
        )
      )
      expect(hydrationErrors).toHaveLength(0)
      expect(
        screen.getByRole('heading', { level: 1, name: /^privacy policy$/i })
      ).toBeInTheDocument()
      expect(screen.getByText(/VentNote App • Effective March 26, 2023/)).toBeInTheDocument()
    } finally {
      errorSpy.mockRestore()
      if (root) {
        await act(async () => {
          root?.unmount()
        })
      }
      container.remove()
    }
  })
})
