import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { ReactNode } from 'react'

interface RouteGuardProps {
  children: ReactNode
  requiredRoles?: string[]
  fallbackPath?: string
}

export function RouteGuard({ children, requiredRoles, fallbackPath = '/access-restricted' }: RouteGuardProps) {
  const { user } = useAuth()

  // If route requires specific roles
  if (requiredRoles && requiredRoles.length > 0) {
    const userRole = user?.role || 'guest'
    if (!requiredRoles.includes(userRole)) {
      return <Navigate to={fallbackPath} replace />
    }
  }

  return <>{children}</>
}