import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { clientRoutes } from '@/routes.client'

const AppRouter = createBrowserRouter([...clientRoutes])

function App() {
  return <RouterProvider router={AppRouter} />
}

export default App
