import { RouterProvider } from 'react-router-dom'
import { createAppRouter } from '@/router'

const router = createAppRouter()

export function AppRoutes() {
  return <RouterProvider router={router} />
}
