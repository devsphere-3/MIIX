import { useState } from 'react'
import { useNavigate, Routes, Route, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { safetyIndicator } from '../data/dashboard'
import { CrewTasks } from './crew/CrewTasks'
import { CrewSchedule } from './crew/CrewSchedule'
import { CrewAttendance } from './crew/CrewAttendance'
import { CrewSafetyInfo } from './crew/CrewSafetyInfo'
import { CrewDailyReports } from './crew/CrewDailyReports'
import { CrewAnnouncements } from './crew/CrewAnnouncements'

const todayTasks = [
  { time: '07:00 - 09:00', task: 'Hull Assembly - Section B3 Welding', location: 'Dry Dock A', priority: 'high' },
  { time: '09:00 - 11:00', task: 'Quality Inspection - Welded Joints', location: 'QC Station', priority: 'high' },
  { time: '11:00 - 12:00', task: 'Safety Briefing & Toolbox Meeting', location: 'Conference Room', priority: 'medium' },
  { time: '13:00 - 15:00', task: 'Steel Plate Preparation for Section C1', location: 'Material Yard', priority: 'medium' },
  { time: '15:00 - 16:00', task: 'Equipment Maintenance Check', location: 'Workshop', priority: 'low' },
]

const schedule = [
  { day: 'Mon', shift: '07:00 - 16:00', type: 'Day', status: 'completed' },
  { day: 'Tue', shift: '07:00 - 16:00', type: 'Day', status: 'completed' },
  { day: 'Wed', shift: '07:00 - 16:00', type: 'Day', status: 'active' },
  { day: 'Thu', shift: '07:00 - 16:00', type: 'Day', status: 'upcoming' },
  { day: 'Fri', shift: '07:00 - 16:00', type: 'Day', status: 'upcoming' },
  { day: 'Sat', shift: '-', type: 'Off', status: 'off' },
  { day: 'Sun', shift: '-', type: 'Off', status: 'off' },
]

const announcements = [
  { title: 'Safety Drill This Friday', time: '2 hours ago', urgent: true },
  { title: 'PPE Compliance Reminder', time: '1 day ago', urgent: false },
  { title: 'New Welding Procedure Approved', time: '2 days ago', urgent: false },
]

const crewNavItems = [
  { key: 'overview', label: 'Dashboard', icon: 'fa-tachometer-alt', path: '/crew-dashboard' },
  { key: 'my-tasks', label: 'My Tasks', icon: 'fa-tasks', path: '/crew-dashboard/my-tasks' },
  { key: 'schedule', label: 'Work Schedule', icon: 'fa-calendar-alt', path: '/crew-dashboard/schedule' },
  { key: 'attendance', label: 'Attendance', icon: 'fa-clipboard-check', path: '/crew-dashboard/attendance' },
  { key: 'assigned-vessel', label: 'My Vessel', icon: 'fa-ship', path: '/crew-dashboard/assigned-vessel' },
  { key: 'safety-info', label: 'Safety Info', icon: 'fa-shield-alt', path: '/crew-dashboard/safety-info' },
  { key: 'daily-reports', label: 'Daily Reports', icon: 'fa-file-alt', path: '/crew-dashboard/daily-reports' },
  { key: 'announcements', label: 'Announcements', icon: 'fa-bullhorn', path: '/crew-dashboard/announcements' },
]

function CrewDashboardOverview() {
  return (
    <>
      {/* Quick Status */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Today's Shift</div>
          <div className="text-sm font-semibold text-sea-400">07:00 - 16:00</div>
          <div className="text-[10px] text-slate-600 mt-1">Day Shift</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Assigned Vessel</div>
          <div className="text-sm font-semibold text-ocean-400">MV Kota Hidayah</div>
          <div className="text-[10px] text-slate-600 mt-1">Dry Dock A</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Work Progress</div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-amber-400">68%</span>
            <div className="flex-1 h-1.5 bg-navy-900 rounded-full overflow-hidden">
              <div className="h-full bg-amber-400 rounded-full" style={{ width: '68%' }} />
            </div>
          </div>
          <div className="text-[10px] text-slate-600 mt-1">Hull Assembly Stage</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Safety Status</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-sea-400 pulse-dot" />
            <span className="text-sm font-semibold text-sea-400">{safetyIndicator.safetyComplianceScore}%</span>
          </div>
          <div className="text-[10px] text-slate-600 mt-1">{safetyIndicator.daysWithoutAccident} days safe</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Tasks */}
        <div className="lg:col-span-8 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <i className="fa-regular fa-clipboard text-sea-400" />
              Today's Tasks
            </h3>
            <span className="text-[10px] text-slate-500">5 tasks</span>
          </div>
          <div className="space-y-2">
            {todayTasks.map((task, i) => (
              <div key={i} className="bg-navy-900 border border-navy-700 rounded-xl p-4 hover:border-navy-600 transition-all">
                <div className="flex items-start gap-3">
                  <div className={`w-1.5 h-full min-h-[40px] rounded-full shrink-0 mt-0.5 ${task.priority === 'high' ? 'bg-red-400' : task.priority === 'medium' ? 'bg-amber-400' : 'bg-slate-500'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-slate-100">{task.task}</span>
                      <span className={`text-[10px] font-medium ${task.priority === 'high' ? 'text-red-400' : task.priority === 'medium' ? 'text-amber-400' : 'text-slate-500'}`}>{task.priority.toUpperCase()}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-500">
                      <span><i className="fa-regular fa-clock mr-1" />{task.time}</span>
                      <span><i className="fa-solid fa-location-dot mr-1" />{task.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <i className="fa-regular fa-calendar text-sea-400" /> This Week
            </h3>
            <div className="grid grid-cols-7 gap-1.5">
              {schedule.map((day, i) => (
                <div key={i} className={`text-center p-2 rounded-lg transition-all ${day.status === 'active' ? 'bg-sea-400/10 border border-sea-400/30' : day.status === 'completed' ? 'bg-navy-900 border border-navy-700' : day.status === 'off' ? 'bg-navy-950 border border-navy-800' : 'bg-navy-900 border border-navy-700'}`}>
                  <div className="text-[9px] text-slate-500 uppercase mb-1">{day.day}</div>
                  <div className={`text-[8px] font-semibold ${day.status === 'active' ? 'text-sea-400' : day.status === 'off' ? 'text-slate-600' : 'text-slate-400'}`}>{day.type}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <i className="fa-regular fa-bell text-sea-400" /> Announcements
            </h3>
            <div className="space-y-3">
              {announcements.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${a.urgent ? 'bg-red-400 pulse-dot' : 'bg-navy-500'}`} />
                  <div>
                    <div className={`text-xs font-medium ${a.urgent ? 'text-red-400' : 'text-slate-300'}`}>{a.title}</div>
                    <div className="text-[9px] text-slate-600 mt-0.5">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-shield-alt text-sea-400" /> Safety Alert
            </h3>
            <div className="bg-navy-900 border border-navy-700 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-sea-400 rounded-full pulse-dot" />
                <span className="text-xs font-medium text-sea-400">All Clear</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                {safetyIndicator.daysWithoutAccident} days without incident. Current PPE compliance: {safetyIndicator.ppeComplianceRate}%.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function CrewDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const routerLocation = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  return (
    <div className="min-h-screen bg-navy-950 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 border-r border-navy-800 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-sea-500/20 rounded-xl flex items-center justify-center border border-sea-500/30">
              <i className="fa-solid fa-ship text-sea-400 text-lg" />
            </div>
            <div>
              <div className="font-bold text-base text-slate-100">BhipDo</div>
              <div className="text-[8px] text-sea-400 font-semibold tracking-[2px] uppercase -mt-0.5">Crew Portal</div>
            </div>
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {crewNavItems.map((item) => (
            <button key={item.key} type="button" onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                routerLocation.pathname === item.path ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : 'text-slate-500 hover:text-slate-300 hover:bg-navy-800 border border-transparent'
              }`}>
              <i className={`fa-solid ${item.icon} text-xs w-5 text-center`} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-navy-800">
          <button type="button" onClick={() => { logout(); navigate('/login', { replace: true }) }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 hover:text-red-400 hover:bg-red-500/5 transition-all">
            <i className="fa-solid fa-right-from-bracket text-xs w-5 text-center" /> <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-navy-900/95 backdrop-blur-md border-b border-navy-800">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3">
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 bg-navy-800 rounded-xl flex items-center justify-center border border-navy-700">
                <i className="fa-solid fa-bars text-slate-400 text-sm" />
              </button>
              <div>
                <h2 className="text-sm font-semibold text-slate-100">Welcome, {user?.name?.split(' ')[0] || 'Crew'}</h2>
                <p className="text-[10px] text-slate-500">{user?.position || 'Team Member'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => navigate('/')} className="px-4 py-2 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-lg text-xs text-slate-400 hover:text-slate-300 transition-all">
                <i className="fa-solid fa-home mr-1.5" /> Home
              </button>
              <div className="relative">
                <button type="button" onClick={() => setShowProfileMenu(!showProfileMenu)} className="flex items-center gap-3 px-3 py-1.5 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-xl transition-all">
                  <div className="w-8 h-8 rounded-full bg-sea-500/20 flex items-center justify-center border border-sea-500/30">
                    <i className="fa-solid fa-user text-sea-400 text-xs" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-medium text-slate-100">{user?.name || 'User'}</div>
                    <div className="text-[9px] text-amber-400 uppercase tracking-wider">{user?.role}</div>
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

        <div className="p-4 sm:p-6 max-w-screen-2xl mx-auto">
          <Routes>
            <Route index element={<CrewDashboardOverview />} />
            <Route path="my-tasks" element={<CrewTasks />} />
            <Route path="schedule" element={<CrewSchedule />} />
            <Route path="attendance" element={<CrewAttendance />} />
            <Route path="assigned-vessel" element={<CrewDashboardOverview />} />
            <Route path="safety-info" element={<CrewSafetyInfo />} />
            <Route path="daily-reports" element={<CrewDailyReports />} />
            <Route path="announcements" element={<CrewAnnouncements />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}