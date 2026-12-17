import ReactDOMServer from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from './routes'

export {
  getNotFoundSEO,
  getPrerenderRoutes,
  getSitemapRoutes,
  resolveRouteHead,
  SITE_URL
} from './data/seoData'

export function render(url: string) {
  const router = createMemoryRouter(routes, {
    initialEntries: [url],
    initialIndex: 0
  })

  const html = ReactDOMServer.renderToString(<RouterProvider router={router} />)
  return { html }
}
