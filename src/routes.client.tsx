import { matchRoutes, RouteObject } from 'react-router-dom'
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

function cloneRouteTree(routes: RouteObject[]): RouteObject[] {
  return routes.map((route): RouteObject => {
    if (route.index) {
      return { ...route }
    }
    return {
      ...route,
      ...(route.children ? { children: cloneRouteTree(route.children) } : {})
    }
  })
}

/**
 * Pre-resolves any matched `lazy` routes before `hydrateRoot` so direct loads to
 * pre-rendered code-split routes (such as Legal Pages) hydrate cleanly with zero flash.
 */
export async function resolveClientRoutes(pathname: string): Promise<RouteObject[]> {
  const resolvedRoutes = cloneRouteTree(clientRoutes)
  const matches = matchRoutes(resolvedRoutes, pathname) ?? []

  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy === 'function') {
        const loaded = await route.lazy()
        Object.assign(route, loaded)
        delete route.lazy
      }
    })
  )

  return resolvedRoutes
}
