import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PATHS } from './paths'
import { AppLayout } from '../layout/AppLayout'
import { DashboardPage } from '../pages/Dashboard/DashboardPage'
import { NotFoundPage } from '../pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'dashboard', element: <Navigate to={PATHS.dashboard} replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
