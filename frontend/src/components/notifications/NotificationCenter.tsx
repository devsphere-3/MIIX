import { useState } from 'react'
import { notifications } from '../../data/dashboard'
import type { NotificationItem } from '../../types/dashboard'

const typeIcons: Record<string, string> = {
  deadline: 'fa-hourglass-end',
  inspection: 'fa-clipboard-check',
  document: 'fa-file-alt',
  maintenance: 'fa-tools',
  safety: 'fa-shield-alt',
  assignment: 'fa-user-plus',
}

const typeColors: Record<string, string> = {
  deadline: 'text-red-400',
  inspection: 'text-ocean-400',
  document: 'text-sea-400',
  maintenance: 'text-amber-400',
  safety: 'text-amber-400',
  assignment: 'text-ocean-400',
}

interface NotificationCenterProps {
  onClose: () => void
}

export function NotificationCenter({ onClose }: NotificationCenterProps) {
  const [items] = useState<NotificationItem[]>(notifications)
  const unreadCount = items.filter(n => !n.read).length

  return (
    <div
      className="fixed inset-0 bg-navy-950/80 flex items-center justify-center z-[150] backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-navy-800 rounded-2xl w-[95%] max-w-lg max-h-[80vh] border border-navy-700 m-4 flex flex-col">
        <div className="p-6 pb-4 border-b border-navy-700">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-xl text-slate-100 flex items-center gap-2">
              <i className="fa-regular fa-bell text-sea-400" />
              Notifications
            </h3>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 text-xs font-medium bg-sea-400/10 text-sea-400 rounded-full border border-sea-400/30">
                {unreadCount} unread
              </span>
            )}
          </div>
        </div>

        <div className="overflow-y-auto p-4 space-y-2 flex-1">
          {items.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 rounded-xl transition-all duration-200 border ${
                notif.read
                  ? 'bg-navy-900/30 border-transparent'
                  : 'bg-navy-900 border-sea-400/20'
              } hover:bg-navy-700/50 cursor-pointer group`}
            >
              <div className="flex gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-navy-700/50 ${
                  notif.read ? '' : 'border border-sea-400/20'
                }`}>
                  <i className={`fa-solid ${typeIcons[notif.type] || 'fa-bell'} ${typeColors[notif.type] || 'text-slate-400'} text-xs`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-100">{notif.message}</div>
                  <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                    {!notif.read && <span className="w-1.5 h-1.5 bg-sea-400 rounded-full" />}
                    {notif.time}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 pt-3 border-t border-navy-700 text-center">
          <button type="button" onClick={onClose}
            className="text-sm text-slate-400 hover:text-slate-300 transition-colors py-2 px-4 rounded-lg hover:bg-navy-700">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}