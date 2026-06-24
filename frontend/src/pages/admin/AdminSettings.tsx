import { useState } from 'react'

export function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'BhipDo Shipyard Digital Hub',
    timezone: 'Asia/Jakarta',
    dateFormat: 'DD/MM/YYYY',
    language: 'English',
    maintenanceMode: false,
    autoBackup: true,
    emailNotifications: true,
    sessionTimeout: '30',
    maxLoginAttempts: '5',
    twoFactorAuth: false,
  })

  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">System Settings</h3>
          <p className="text-xs text-slate-500 mt-0.5">Configure system-wide preferences and security</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-save text-xs" />
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h4 className="text-xs font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-solid fa-globe text-sea-400" />
            General Settings
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Site Name</label>
              <input type="text" value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Timezone</label>
                <select value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                  <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                  <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                  <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Date Format</label>
                <select value={settings.dateFormat} onChange={(e) => setSettings({ ...settings, dateFormat: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Language</label>
              <select value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                <option value="English">English</option>
                <option value="Bahasa Indonesia">Bahasa Indonesia</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h4 className="text-xs font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-solid fa-shield-alt text-sea-400" />
            Security Settings
          </h4>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Session Timeout (min)</label>
                <input type="number" value={settings.sessionTimeout} onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Max Login Attempts</label>
                <input type="number" value={settings.maxLoginAttempts} onChange={(e) => setSettings({ ...settings, maxLoginAttempts: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
              </div>
            </div>

            {[
              { key: 'maintenanceMode' as const, label: 'Maintenance Mode', desc: 'Temporarily disable system access for maintenance' },
              { key: 'autoBackup' as const, label: 'Auto Backup', desc: 'Automatically create system backups daily' },
              { key: 'emailNotifications' as const, label: 'Email Notifications', desc: 'Send email notifications for system events' },
              { key: 'twoFactorAuth' as const, label: 'Two-Factor Auth', desc: 'Require 2FA for all user accounts' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between bg-navy-900 border border-navy-700 rounded-xl px-4 py-3">
                <div>
                  <div className="text-xs font-medium text-slate-100">{item.label}</div>
                  <div className="text-[9px] text-slate-600 mt-0.5">{item.desc}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings[item.key]}
                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-navy-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-sea-500/30 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:bg-sea-400" />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* System Info */}
        <div className="lg:col-span-2 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h4 className="text-xs font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-solid fa-info-circle text-sea-400" />
            System Information
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Version', value: 'v2.0.0' },
              { label: 'Build', value: '2026.06.14' },
              { label: 'Node', value: '18.x' },
              { label: 'Database', value: 'PostgreSQL 15' },
              { label: 'Server', value: 'Nginx 1.24' },
              { label: 'SSL', value: 'Active' },
              { label: 'Last Backup', value: '14 Jun 2026, 03:00' },
              { label: 'Uptime', value: '99.97%' },
            ].map((info, i) => (
              <div key={i} className="bg-navy-900 border border-navy-700 rounded-xl p-4">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">{info.label}</div>
                <div className="text-sm font-semibold text-slate-100">{info.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}