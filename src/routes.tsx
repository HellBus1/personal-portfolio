import { RouteObject } from 'react-router-dom'
import { RouteName } from '@/constants/RouteName'
import OauthPage from '@/pages/LegalPages/VentNote/OauthPage'
import VentFitPage from '@/pages/LegalPages/VentFit/VentFitPage'
import VentNotePage from '@/pages/LegalPages/VentNote/VentNotePage'
import { portfolioRoutes } from '@/routes.portfolio'

/**
 * Synchronous route table used by SSR pre-rendering (`src/entry-server.tsx`) and tests.
 */
export const routes: RouteObject[] = [
  ...portfolioRoutes,
  {
    path: RouteName.VENTNOTE_PRIVACY_POLICY,
    element: <VentNotePage />
  },
  {
    path: RouteName.VENTNOTE_OAUTH_PRIVACY_POLICY,
    element: <OauthPage />
  },
  {
    path: RouteName.VENTFIT_PRIVACY_POLICY,
    element: <VentFitPage />
  }
]
