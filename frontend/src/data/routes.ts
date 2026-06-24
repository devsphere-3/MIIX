import type { RouteConfig } from '../types/auth'

export const routeConfig: RouteConfig[] = [
  // Guest / Public Routes
  { path: '/', module: 'landing', label: 'Home', icon: 'fa-home', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/company-profile', module: 'company-profile', label: 'Company Profile', icon: 'fa-building', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/about-us', module: 'about-us', label: 'About Us', icon: 'fa-info-circle', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/services', module: 'services', label: 'Services', icon: 'fa-cogs', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/fleet-info', module: 'fleet-info', label: 'Fleet', icon: 'fa-ship', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/portfolio', module: 'portfolio', label: 'Portfolio', icon: 'fa-briefcase', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/contact', module: 'contact', label: 'Contact', icon: 'fa-envelope', roles: ['guest', 'crew', 'office', 'admin'] },
  { path: '/news', module: 'news', label: 'News', icon: 'fa-newspaper', roles: ['guest', 'crew', 'office', 'admin'] },

  // Crew Dashboard Routes
  { path: '/crew-dashboard', module: 'overview', label: 'My Dashboard', icon: 'fa-tachometer-alt', roles: ['crew'] },
  { path: '/crew-dashboard/my-tasks', module: 'my-tasks', label: 'My Tasks', icon: 'fa-tasks', roles: ['crew'] },
  { path: '/crew-dashboard/schedule', module: 'work-schedule', label: 'Work Schedule', icon: 'fa-calendar-alt', roles: ['crew'] },
  { path: '/crew-dashboard/attendance', module: 'attendance', label: 'Attendance', icon: 'fa-clipboard-check', roles: ['crew'] },
  { path: '/crew-dashboard/assigned-vessel', module: 'assigned-vessel', label: 'My Vessel', icon: 'fa-ship', roles: ['crew'] },
  { path: '/crew-dashboard/safety-info', module: 'safety-info', label: 'Safety', icon: 'fa-shield-alt', roles: ['crew'] },
  { path: '/crew-dashboard/daily-reports', module: 'daily-reports', label: 'Daily Reports', icon: 'fa-file-alt', roles: ['crew'] },
  { path: '/crew-dashboard/announcements', module: 'announcements', label: 'Announcements', icon: 'fa-bullhorn', roles: ['crew'] },

  // Office Dashboard Routes
  { path: '/office', module: 'overview', label: 'Overview', icon: 'fa-compass', roles: ['office', 'admin'] },
  { path: '/office/construction', module: 'construction', label: 'Construction', icon: 'fa-hard-hat', roles: ['office', 'admin'] },
  { path: '/office/analytics', module: 'analytics', label: 'Analytics', icon: 'fa-chart-bar', roles: ['office', 'admin'] },
  { path: '/office/documents', module: 'documents', label: 'Documents', icon: 'fa-file-alt', roles: ['office', 'admin'] },
  { path: '/office/crew', module: 'crew-management', label: 'Crew', icon: 'fa-users', roles: ['office', 'admin'] },
  { path: '/office/assets', module: 'assets', label: 'Assets', icon: 'fa-tools', roles: ['office', 'admin'] },
  { path: '/office/safety', module: 'safety', label: 'Safety', icon: 'fa-shield-alt', roles: ['office', 'admin'] },

  // Admin Routes
  { path: '/admin', module: 'overview', label: 'Dashboard', icon: 'fa-tachometer-alt', roles: ['admin'] },
  { path: '/admin/users', module: 'user-management', label: 'User Management', icon: 'fa-user-cog', roles: ['admin'] },
  { path: '/admin/roles', module: 'role-management', label: 'Roles', icon: 'fa-user-tag', roles: ['admin'] },
  { path: '/admin/settings', module: 'system-settings', label: 'Settings', icon: 'fa-cog', roles: ['admin'] },
  { path: '/admin/audit', module: 'audit-logs', label: 'Audit Logs', icon: 'fa-history', roles: ['admin'] },

  // Auth Routes
  { path: '/login', module: 'overview', label: 'Login', icon: 'fa-sign-in-alt', roles: ['guest', 'crew', 'office', 'admin'] },
]

export function getModuleByPath(path: string): string {
  const route = routeConfig.find((r) => r.path === path)
  return route?.module || 'overview'
}

export function getRoutesForRole(role: string): RouteConfig[] {
  return routeConfig.filter((r) => r.roles.includes(role as any))
}

export function canAccess(role: string, path: string): boolean {
  const route = routeConfig.find((r) => r.path === path)
  if (!route) return false
  return route.roles.includes(role as any)
}

export function getDefaultDashboard(role: string): string {
  switch (role) {
    case 'admin': return '/admin'
    case 'office': return '/office'
    case 'crew': return '/crew-dashboard'
    default: return '/'
  }
}