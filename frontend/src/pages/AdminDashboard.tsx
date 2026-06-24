import { useState } from 'react'
import { useNavigate, Routes, Route } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { mockUsers } from '../data/auth'
import { AdminUsers } from './admin/AdminUsers'
import { AdminRoles } from './admin/AdminRoles'
import { AdminSettings } from './admin/AdminSettings'
import { AdminAudit } from './admin/AdminAudit'

const adminNavItems = [
  { key: 'overview', label: 'Dashboard', icon: 'fa-tachometer-alt', path: '/admin' },
  { key: 'users', label: 'User Management', icon: 'fa-user-cog', path: '/admin/users' },
  { key: 'roles', label: 'Role Management', icon: 'fa-user-tag', path: '/admin/roles' },
  { key: 'settings', label: 'System Settings', icon: 'fa-cog', path: '/admin/settings' },
  { key: 'audit', label: 'Audit Logs', icon: 'fa-history', path: '/admin/audit' },
]

const auditLogs = [
  { time: '14:22:15', user: 'Capt. Hendra Kusuma', action: 'Modified user permissions for "manager" role', severity: 'info' },
  { time: '13:45:00', user: 'System', action: 'Automated backup completed successfully', severity: 'success' },
  { time: '13:10:30', user: 'Ir. Hadi Prasetyo', action: 'Approved document DOC-007 revision', severity: 'info' },
  { time: '12:55:45', user: 'System', action: 'Security scan completed - no threats detected', severity: 'success' },
  { time: '11:30:00', user: 'Capt. Hendra Kusuma', action: 'Updated system configuration - maintenance window', severity: 'warning' },
  { time: '10:15:20', user: 'Budi Santoso', action: 'Failed login attempt from unknown IP', severity: 'error' },
  { time: '09:45:00', user: 'System', action: 'Daily report generated and distributed', severity: 'info' },
]

const systemStats = [
  { label: 'Active Users', value: '5', icon: 'fa-users' },
  { label: 'Active Sessions', value: '4', icon: 'fa-globe' },
  { label: 'Storage Used', value: '2.4 GB', icon: 'fa-database' },
  { label: 'API Calls Today', value: '1,247', icon: 'fa-exchange-alt' },
  { label: 'System Uptime', value: '99.97%', icon: 'fa-chart-line' },
  { label: 'Pending Updates', value: '2', icon: 'fa-cloud-upload-alt' },
]

function AdminDashboardContent() {
  const navigate = useNavigate()

  return (
    <>
      {/* System Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {systemStats.map((stat, i) => (
          <div key={i} className="bg-navy-800 border border-navy-700 rounded-xl p-4 hover:border-navy-600 transition-all">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-sea-500/10 rounded-lg flex items-center justify-center border border-sea-500/20">
                <i className={`fa-solid ${stat.icon} text-sea-400 text-sm`} />
              </div>
            </div>
            <div className="text-lg font-bold text-slate-100 tabular-nums">{stat.value}</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-users text-sea-400" /> User Accounts
            </h3>
            <button type="button" onClick={() => navigate('/admin/users')} className="text-[10px] text-sea-400 hover:text-sea-300 transition-colors">Manage Users</button>
          </div>
          <div className="space-y-2">
            {mockUsers.map((u) => (
              <div key={u.id} className="bg-navy-900 border border-navy-700 rounded-xl p-3 flex items-center gap-3 hover:border-navy-600 transition-all">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-700 to-navy-600 flex items-center justify-center border border-navy-600">
                  <span className="text-xs font-bold text-slate-300 uppercase">{u.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-slate-100">{u.name}</div>
                  <div className="text-[9px] text-slate-500">{u.department} · {u.position}</div>
                </div>
                <div className={`px-2 py-1 rounded text-[9px] font-semibold uppercase tracking-wider ${u.role === 'admin' ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : u.role === 'office' ? 'bg-ocean-400/10 text-ocean-400 border border-ocean-400/20' : 'bg-amber-400/10 text-amber-400 border border-amber-400/20'}`}>{u.role}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <i className="fa-solid fa-history text-sea-400" /> Recent Audit Logs
            </h3>
            <button type="button" onClick={() => navigate('/admin/audit')} className="text-[10px] text-sea-400 hover:text-sea-300 transition-colors">View All</button>
          </div>
          <div className="space-y-1">
            {auditLogs.slice(0, 5).map((log, i) => (
              <div key={i} className="bg-navy-900 border border-navy-700 rounded-xl p-3 flex items-start gap-3 hover:border-navy-600 transition-all">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${log.severity === 'error' ? 'bg-red-400' : log.severity === 'warning' ? 'bg-amber-400' : log.severity === 'success' ? 'bg-sea-400' : 'bg-ocean-400'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-100">{log.action}</span>
                  </div>
                  <div className="text-[9px] text-slate-500 mt-0.5">{log.user} · {log.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div className="mt-6 bg-navy-800 border border-navy-700 rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
          <i className="fa-solid fa-cog text-sea-400" /> System Modules
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { label: 'Overview Dashboard', icon: 'fa-compass', path: '/office', color: 'text-sea-400' },
            { label: 'Construction', icon: 'fa-hard-hat', path: '/office/construction', color: 'text-ocean-400' },
            { label: 'Analytics', icon: 'fa-chart-bar', path: '/office/analytics', color: 'text-amber-400' },
            { label: 'Documents', icon: 'fa-file-alt', path: '/office/documents', color: 'text-purple-400' },
            { label: 'Crew Management', icon: 'fa-users', path: '/office/crew', color: 'text-pink-400' },
            { label: 'Assets', icon: 'fa-tools', path: '/office/assets', color: 'text-sea-400' },
            { label: 'Safety', icon: 'fa-shield-alt', path: '/office/safety', color: 'text-sea-400' },
            { label: 'User Management', icon: 'fa-user-cog', path: '/admin/users', color: 'text-amber-400' },
            { label: 'Role Management', icon: 'fa-user-tag', path: '/admin/roles', color: 'text-ocean-400' },
            { label: 'Audit Logs', icon: 'fa-history', path: '/admin/audit', color: 'text-red-400' },
            { label: 'System Settings', icon: 'fa-cog', path: '/admin/settings', color: 'text-slate-400' },
            { label: 'Crew Portal', icon: 'fa-tachometer-alt', path: '/crew-dashboard', color: 'text-amber-400' },
          ].map((mod, i) => (
            <button key={i} type="button" onClick={() => navigate(mod.path)} className="bg-navy-900 border border-navy-700 rounded-xl p-4 hover:border-navy-600 hover:bg-navy-700/50 transition-all text-left group">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 bg-navy-800 rounded-lg flex items-center justify-center border border-navy-700 group-hover:border-navy-600">
                  <i className={`fa-solid ${mod.icon} ${mod.color} text-xs`} />
                </div>
              </div>
              <div className="text-[10px] font-medium text-slate-400 group-hover:text-slate-300 transition-colors">{mod.label}</div>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export function AdminDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const currentPath = window.location.pathname

  return (
    <div className="min-h-screen bg-navy-950 flex">
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 border-r border-navy-800 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-sea-500/20 rounded-xl flex items-center justify-center border border-sea-500/30">
              <i className="fa-solid fa-ship text-sea-400 text-lg" />
            </div>
            <div>
              <div className="font-bold text-base text-slate-100">BhipDo</div>
              <div className="text-[8px] text-sea-400 font-semibold tracking-[2px] uppercase -mt-0.5">Admin Panel</div>
            </div>
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {adminNavItems.map((item) => (
            <button key={item.key} type="button" onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${currentPath === item.path ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : 'text-slate-500 hover:text-slate-300 hover:bg-navy-800 border border-transparent'}`}>
              <i className={`fa-solid ${item.icon} text-xs w-5 text-center`} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-navy-800">
          <button type="button" onClick={() => navigate('/office')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-ocean-400 hover:bg-ocean-400/5 transition-all mb-1">
            <i className="fa-solid fa-compass text-xs w-5 text-center" /> <span>Office Dashboard</span>
          </button>
          <button type="button" onClick={() => { logout(); navigate('/login', { replace: true }) }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 hover:text-red-400 hover:bg-red-500/5 transition-all">
            <i className="fa-solid fa-right-from-bracket text-xs w-5 text-center" /> <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-navy-900/95 backdrop-blur-md border-b border-navy-800">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 bg-navy-800 rounded-xl flex items-center justify-center border border-navy-700">
                <i className="fa-solid fa-bars text-slate-400 text-sm" />
              </button>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">System Administration</h2>
                <p className="text-[10px] text-slate-500">Full system control and monitoring</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => navigate('/')} className="px-3 py-2 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-lg text-xs text-slate-400 hover:text-slate-300 transition-all">
                <i className="fa-solid fa-home mr-1.5" /> Home
              </button>
              <div className="relative">
                <button type="button" onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-3 px-3 py-1.5 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-xl transition-all">
                  <div className="w-8 h-8 rounded-full bg-sea-500/20 flex items-center justify-center border border-sea-500/30">
                    <i className="fa-solid fa-crown text-sea-400 text-xs" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-medium text-slate-100">{user?.name || 'Admin'}</div>
                    <div className="text-[9px] text-sea-400 uppercase tracking-wider">Admin</div>
                  </div>
                </button>
                {showProfileMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
                    <div className="absolute right-0 top-full mt-2 w-48 bg-navy-800 border border-navy-700 rounded-xl shadow-xl z-20 py-2">
                      <div className="px-4 py-2 border-b border-navy-700">
                        <div className="text-xs text-slate-400">{user?.name}</div>
                        <div className="text-[10px] text-slate-600">{user?.email}</div>
                      </div>
                      <button type="button" onClick={() => { logout(); navigate('/login', { replace: true }); setShowProfileMenu(false) }} className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-400 hover:bg-red-500/5 transition-all">
                        <i className="fa-solid fa-right-from-bracket" /> Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 max-w-screen-2xl mx-auto">
          <Routes>
            <Route index element={<AdminDashboardContent />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="roles" element={<AdminRoles />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="audit" element={<AdminAudit />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}