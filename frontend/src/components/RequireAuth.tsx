import { type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

type RequireAuthProps = {
  isAuthed: boolean
  children: ReactNode
}

export function RequireAuth({ isAuthed, children }: RequireAuthProps) {
  const location = useLocation()
  if (!isAuthed) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }
  return children
}
