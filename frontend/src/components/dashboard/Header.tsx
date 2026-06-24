import { AppImage } from '../AppImage'
import { dummyUser } from '../../data/images'
import { useLocation, useNavigate } from 'react-router-dom'

interface HeaderProps {
  onContactSupport: () => void
  notificationCount?: number
  basePath?: string
}

const navItems = [
  { key: 'overview', label: 'Overview', icon: 'fa-compass' },
  { key: 'construction', label: 'Construction', icon: 'fa-hard-hat' },
  { key: 'documents', label: 'Documents', icon: 'fa-file-alt' },
  { key: 'analytics', label: 'Analytics', icon: 'fa-chart-bar' },
  { key: 'crew', label: 'Crew', icon: 'fa-users' },
  { key: 'assets', label: 'Assets', icon: 'fa-tools' },
  { key: 'safety', label: 'Safety', icon: 'fa-shield-alt' },
]

export function Header({ onContactSupport, notificationCount: _notificationCount = 0, basePath = '/office' }: HeaderProps) {
  const location = useLocation()
  const navigate = useNavigate()

  const activeKey = location.pathname.replace(basePath + '/', '').replace(basePath, '') || 'overview'

  return (
    <header className="border-b border-navy-700 bg-navy-900/95 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-screen-2xl mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-x-3">
          <div className="w-10 h-10 bg-sea-500/20 rounded-xl flex items-center justify-center border border-sea-500/30">
            <i className="fa-solid fa-ship text-sea-400 text-xl" />
          </div>
          <div>
            <span className="font-bold text-2xl tracking-tight text-slate-100">BhipDo</span>
            <span className="text-sea-400 text-[10px] font-semibold tracking-[2px] block -mt-1 uppercase">
              Shipyard DigitalHub
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                const path = item.key === 'overview' ? basePath : `${basePath}/${item.key}`
                navigate(path)
              }}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                activeKey === item.key
                  ? 'text-sea-400 bg-sea-400/10 border border-sea-400/20'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-navy-800 border border-transparent'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-xs ${activeKey === item.key ? 'text-sea-400' : 'text-slate-500'}`} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-x-4">
          <div className="flex items-center gap-x-3">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium text-slate-100">{dummyUser.name}</div>
              <div className="text-[10px] text-slate-500">{dummyUser.role}</div>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-navy-700 ring-offset-2 ring-offset-navy-900 hover:ring-sea-400/50 transition-all duration-300">
              <AppImage
                src={dummyUser.avatarUrl}
                alt={dummyUser.name}
                rounded="full"
                className="w-full h-full"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={onContactSupport}
            className="px-5 py-2.5 bg-sea-500/15 hover:bg-sea-500/25 transition-all font-medium rounded-lg text-sm flex items-center gap-x-2 border border-sea-500/30 hover:border-sea-500/50 text-sea-400"
          >
            <i className="fa-solid fa-headset text-xs" />
            <span>Get in Touch</span>
          </button>
        </div>
      </div>
    </header>
  )
}