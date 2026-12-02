import { lazy, Suspense } from 'react'
import App from './App.jsx'

// The admin page is a separate chunk, so portfolio visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))

export default function Root() {
  const isAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin'
  if (!isAdmin) return <App />
  return (
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>
  )
}
