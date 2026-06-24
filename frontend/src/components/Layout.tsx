import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { Header } from './dashboard/Header'
import { ContactSupportModal } from './dashboard/ContactSupportModal'
import { NotificationCenter } from './notifications/NotificationCenter'
import { notifications } from '../data/dashboard'

export function Layout() {
  const [showContact, setShowContact] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <Header
        onContactSupport={() => setShowContact(true)}
        notificationCount={unreadCount}
      />

      {/* Notification Bell */}
      <button
        type="button"
        onClick={() => setShowNotifications(true)}
        className="fixed top-4 right-4 sm:right-44 z-40 w-10 h-10 bg-navy-800 hover:bg-navy-700 rounded-full flex items-center justify-center border border-navy-700 hover:border-sea-400/50 transition-all group"
      >
        <i className="fa-regular fa-bell text-slate-400 group-hover:text-sea-400 text-sm" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-sea-400 rounded-full text-[9px] font-bold flex items-center justify-center text-navy-950">
            {unreadCount}
          </span>
        )}
      </button>

      <main className="pb-12 px-2 sm:px-0">
        <Outlet />
      </main>

      {showContact && <ContactSupportModal onClose={() => setShowContact(false)} />}
      {showNotifications && <NotificationCenter onClose={() => setShowNotifications(false)} />}
    </div>
  )
}