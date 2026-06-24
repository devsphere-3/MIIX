import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { AuthUser, LoginCredentials, UserRole } from '../types/auth'
import { authenticateUser } from '../data/auth'
import { getDefaultDashboard, canAccess } from '../data/routes'

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (credentials: LoginCredentials) => Promise<AuthUser | null>
  logout: () => void
  hasAccess: (path: string) => boolean
  getDashboardPath: () => string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'bhipdo_auth_user'

function loadStoredUser(): AuthUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
    return null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isAuthenticated = user !== null

  const login = useCallback(async (credentials: LoginCredentials): Promise<AuthUser | null> => {
    setIsLoading(true)
    setError(null)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const authenticatedUser = authenticateUser(credentials)

    if (authenticatedUser) {
      setUser(authenticatedUser)
      if (credentials.rememberMe) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authenticatedUser))
      }
      setIsLoading(false)
      return authenticatedUser
    } else {
      setError('Invalid username or password. Please try again.')
      setIsLoading(false)
      return null
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
    setError(null)
  }, [])

  const hasAccess = useCallback(
    (path: string): boolean => {
      const role: UserRole = user?.role || 'guest'
      return canAccess(role, path)
    },
    [user]
  )

  const getDashboardPath = useCallback((): string => {
    return getDefaultDashboard(user?.role || 'guest')
  }, [user])

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    }
  }, [user])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        error,
        login,
        logout,
        hasAccess,
        getDashboardPath,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}