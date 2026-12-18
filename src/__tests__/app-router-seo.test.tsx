import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from '@/routes'

function renderAtRoute(initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  const result = render(<RouterProvider router={router} />)
  return { ...result, router }
}

function getJsonLdScripts(): HTMLScriptElement[] {
  return Array.from(document.head.querySelectorAll('script[type="application/ld+json"]'))
}

describe('App-Router SEO seam', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
    document.title = ''
  })

  it('deduplicates pre-rendered JSON-LD on hydration and embeds #person in @graph when referenced', async () => {
    // Simulate pre-rendered SSG HTML already containing #route-jsonld before hydration
    const prerendered = document.createElement('script')
    prerendered.id = 'route-jsonld'
    prerendered.type = 'application/ld+json'
    prerendered.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite'
    })
    document.head.appendChild(prerendered)

    const { router } = renderAtRoute(['/about'])

    await waitFor(() => {
      const scripts = getJsonLdScripts()
      expect(scripts).toHaveLength(1)
      const parsed = JSON.parse(scripts[0].textContent || '{}')
      expect(parsed['@context']).toBe('https://schema.org')
      expect(Array.isArray(parsed['@graph'])).toBe(true)
      const graph = parsed['@graph'] as Record<string, unknown>[]
      expect(graph.some((node) => node['@id'] === 'https://mattrmost.com/#person')).toBe(true)
      expect(graph.some((node) => node['@type'] === 'ProfilePage')).toBe(true)
    })

    // Client-side navigation to a project route should still leave exactly one JSON-LD block
    await router.navigate('/projects/ventnote')

    await waitFor(() => {
      const scripts = getJsonLdScripts()
      expect(scripts).toHaveLength(1)
      const parsed = JSON.parse(scripts[0].textContent || '{}')
      const graph = parsed['@graph'] as Record<string, unknown>[]
      expect(graph.some((node) => node['@id'] === 'https://mattrmost.com/#person')).toBe(true)
      expect(graph.some((node) => node['@type'] === 'SoftwareApplication')).toBe(true)
    })
  })

  it('normalizes single and repeated trailing slashes in canonical and og:url without drift', async () => {
    const { router } = renderAtRoute(['/projects/'])

    await waitFor(() => {
      const canonical = document.head.querySelector('link[rel="canonical"]')
      const ogUrl = document.head.querySelector('meta[property="og:url"]')
      expect(canonical?.getAttribute('href')).toBe('https://mattrmost.com/projects')
      expect(ogUrl?.getAttribute('content')).toBe('https://mattrmost.com/projects')
    })

    await router.navigate('/about//')

    await waitFor(() => {
      const canonical = document.head.querySelector('link[rel="canonical"]')
      expect(canonical?.getAttribute('href')).toBe('https://mattrmost.com/about')
    })
  })

  it('resets og:image, keywords, JSON-LD, and robots cleanly across SPA transitions including Legal Pages and ?ref params', async () => {
    const { router } = renderAtRoute(['/projects/ventnote'])

    await waitFor(() => {
      expect(
        document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')
      ).toBe('https://mattrmost.com/data/assets/projects/ventnote_og.png')
      expect(
        document.head.querySelector('meta[property="og:image:width"]')?.getAttribute('content')
      ).toBe('1200')
      expect(
        document.head.querySelector('meta[property="og:image:height"]')?.getAttribute('content')
      ).toBe('630')
      expect(
        document.head.querySelector('meta[property="og:image:alt"]')?.getAttribute('content')
      ).toContain('VentNote')
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'index, follow'
      )
    })

    // Navigate to a Legal Page: must emit noindex, follow, clear stale VentNote og:image and JSON-LD
    await router.navigate('/ventnote-privacy-policy')

    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'noindex, follow'
      )
      expect(
        document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')
      ).toBe('https://mattrmost.com/og-image.png')
      expect(
        document.head.querySelector('meta[name="twitter:image"]')?.getAttribute('content')
      ).toBe('https://mattrmost.com/og-image.png')
      expect(
        document.head.querySelector('meta[property="og:image:width"]')?.getAttribute('content')
      ).toBe('1200')
      expect(
        document.head.querySelector('meta[property="og:image:height"]')?.getAttribute('content')
      ).toBe('630')
      expect(document.head.querySelector('meta[name="keywords"]')).toBeNull()
      expect(getJsonLdScripts()).toHaveLength(0)
    })

    // Navigate back to an indexable route with ?ref=, then without ?ref=
    await router.navigate('/about?ref=linkedin')

    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'noindex, follow'
      )
    })

    await router.navigate('/about')

    await waitFor(() => {
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'index, follow'
      )
    })
  })

  it('renders unknown 404 routes with a dedicated title, noindex follow, and recovers interactively to Home', async () => {
    const user = userEvent.setup()
    renderAtRoute(['/this-route-does-not-exist'])

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
      expect(document.title).toContain('Page Not Found')
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'noindex, follow'
      )
      expect(getJsonLdScripts()).toHaveLength(0)
    })

    await user.click(screen.getByRole('link', { name: /return to homepage/i }))

    await waitFor(() => {
      expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        'https://mattrmost.com/'
      )
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'index, follow'
      )
      expect(getJsonLdScripts()).toHaveLength(1)
    })
  })
})
