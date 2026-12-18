import { RouteObject } from 'react-router-dom'
import { RouteName } from '@/constants/RouteName'
import { portfolioRoutes } from '@/routes.portfolio'

/**
 * Client route table that code-splits non-critical Legal Pages via React Router's native `lazy`.
 */
export const clientRoutes: RouteObject[] = [
  ...portfolioRoutes,
  {
    path: RouteName.VENTNOTE_PRIVACY_POLICY,
    lazy: async () => {
      const { default: Component } = await import('@/pages/LegalPages/VentNote/VentNotePage')
      return { Component }
    }
  },
  {
    path: RouteName.VENTNOTE_OAUTH_PRIVACY_POLICY,
    lazy: async () => {
      const { default: Component } = await import('@/pages/LegalPages/VentNote/OauthPage')
      return { Component }
    }
  },
  {
    path: RouteName.VENTFIT_PRIVACY_POLICY,
    lazy: async () => {
      const { default: Component } = await import('@/pages/LegalPages/VentFit/VentFitPage')
      return { Component }
    }
  }
]
