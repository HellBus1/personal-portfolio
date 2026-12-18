import { useMemo } from 'react'
import { createBrowserRouter, RouteObject, RouterProvider } from 'react-router-dom'
import { clientRoutes } from '@/routes.client'

interface AppProps {
  routes?: RouteObject[]
}

function App({ routes = clientRoutes }: AppProps) {
  const router = useMemo(() => createBrowserRouter([...routes]), [routes])
  return <RouterProvider router={router} />
}

export default App
