export type UserRole = 'guest' | 'crew' | 'office' | 'admin'

export interface User {
  id: string
  username: string
  name: string
  email: string
  role: UserRole
  avatarUrl?: string
  department?: string
  position?: string
}

export interface AuthUser {
  id: string
  username: string
  name: string
  email: string
  role: UserRole
  avatarUrl: string
  department: string
  position: string
}

export interface LoginCredentials {
  username: string
  password: string
  rememberMe: boolean
}

export interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export type ModuleKey =
  | 'overview'
  | 'construction'
  | 'analytics'
  | 'documents'
  | 'crew-management'
  | 'assets'
  | 'safety'
  | 'notifications'
  | 'user-management'
  | 'role-management'
  | 'system-settings'
  | 'audit-logs'
  | 'my-tasks'
  | 'work-schedule'
  | 'attendance'
  | 'assigned-vessel'
  | 'safety-info'
  | 'daily-reports'
  | 'announcements'
  | 'landing'
  | 'company-profile'
  | 'about-us'
  | 'services'
  | 'fleet-info'
  | 'portfolio'
  | 'contact'
  | 'news'

export interface RouteConfig {
  path: string
  module: ModuleKey
  label: string
  icon: string
  roles: UserRole[]
}