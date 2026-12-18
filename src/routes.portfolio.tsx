import { RouteObject } from 'react-router-dom'
import AboutPage from '@/pages/AboutPage/AboutPage'
import ArticlesPage from '@/pages/ArticlesPage/ArticlesPage'
import HomePage from '@/pages/HomePage/HomePage'
import NotFoundPage from '@/pages/NotFoundPage/NotFoundPage'
import ProjectDetailPage from '@/pages/ProjectDetailPage/ProjectDetailPage'
import ProjectsPage from '@/pages/ProjectsPage/ProjectsPage'
import Root from '@/pages/Root'
import { RouteName } from '@/constants/RouteName'

export const portfolioRoutes: RouteObject[] = [
  {
    path: RouteName.HOME,
    element: <Root />,
    children: [
      {
        path: RouteName.HOME,
        element: <HomePage />
      },
      {
        path: RouteName.PROJECTS,
        element: <ProjectsPage />
      },
      {
        path: '/projects/:projectId',
        element: <ProjectDetailPage />
      },
      {
        path: RouteName.ARTICLES,
        element: <ArticlesPage />
      },
      {
        path: RouteName.ABOUT,
        element: <AboutPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
]
