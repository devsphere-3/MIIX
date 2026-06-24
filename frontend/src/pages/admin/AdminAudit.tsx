import { useState } from 'react'

interface AuditEntry {
  id: string
  time: string
  user: string
  action: string
  module: string
  severity: 'info' | 'success' | 'warning' | 'error'
  ipAddress: string
}

const initialLogs: AuditEntry[] = [
  { id: 'AUD-001', time: '14:22:15', user: 'Capt. Hendra Kusuma', action: 'Modified user permissions for "manager" role', module: 'Role Management', severity: 'info', ipAddress: '192.168.1.100' },
  { id: 'AUD-002', time: '13:45:00', user: 'System', action: 'Automated backup completed successfully', module: 'System', severity: 'success', ipAddress: '127.0.0.1' },
  { id: 'AUD-003', time: '13:10:30', user: 'Ir. Hadi Prasetyo', action: 'Approved document DOC-007 revision', module: 'Documents', severity: 'info', ipAddress: '192.168.1.101' },
  { id: 'AUD-004', time: '12:55:45', user: 'System', action: 'Security scan completed - no threats detected', module: 'Security', severity: 'success', ipAddress: '127.0.0.1' },
  { id: 'AUD-005', time: '11:30:00', user: 'Capt. Hendra Kusuma', action: 'Updated system configuration - maintenance window', module: 'Settings', severity: 'warning', ipAddress: '192.168.1.100' },
  { id: 'AUD-006', time: '10:15:20', user: 'Budi Santoso', action: 'Failed login attempt from unknown IP', module: 'Auth', severity: 'error', ipAddress: '203.0.113.50' },
  { id: 'AUD-007', time: '09:45:00', user: 'System', action: 'Daily report generated and distributed', module: 'Reports', severity: 'info', ipAddress: '127.0.0.1' },
  { id: 'AUD-008', time: '08:30:10', user: 'Ahmad Fauzi', action: 'Submitted daily work report', module: 'Crew Portal', severity: 'info', ipAddress: '192.168.1.105' },
  { id: 'AUD-009', time: '07:55:00', user: 'System', action: 'User session cleanup completed', module: 'System', severity: 'info', ipAddress: '127.0.0.1' },
  { id: 'AUD-010', time: '07:00:00', user: 'System', action: 'System started successfully', module: 'System', severity: 'success', ipAddress: '127.0.0.1' },
]

export function AdminAudit() {
  const [logs] = useState<AuditEntry[]>(initialLogs)
  const [filter, setFilter] = useState<'all' | 'info' | 'success' | 'warning' | 'error'>('all')
  const [search, setSearch] = useState('')

  const filteredLogs = logs
    .filter((l) => filter === 'all' || l.severity === filter)
    .filter((l) => l.action.toLowerCase().includes(search.toLowerCase()) || l.user.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Audit Logs</h3>
          <p className="text-xs text-slate-500 mt-0.5">Track all system activities and changes</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500">{logs.length} entries</span>
          <button type="button" className="px-3 py-2 bg-navy-900 border border-navy-700 rounded-lg text-xs text-slate-400 hover:text-slate-300 transition-all inline-flex items-center gap-1.5">
            <i className="fa-solid fa-download text-[10px]" /> Export
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-1 bg-navy-900 border border-navy-700 rounded-xl p-1">
          {(['all', 'info', 'success', 'warning', 'error'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
                filter === f ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 text-xs" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search logs..." className="w-full bg-navy-900 border border-navy-700 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/30" />
        </div>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-navy-700">
                <th className="px-6 py-3 font-medium">Time</th>
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Action</th>
                <th className="px-6 py-3 font-medium">Module</th>
                <th className="px-6 py-3 font-medium">Severity</th>
                <th className="px-6 py-3 font-medium">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log, i) => (
                <tr key={log.id} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-all row-enter" style={{ animationDelay: `${i * 0.02}s` }}>
                  <td className="px-6 py-3 text-xs text-slate-400 font-mono">{log.time}</td>
                  <td className="px-6 py-3">
                    <span className="text-xs text-slate-300">{log.user}</span>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-400 max-w-md truncate">{log.action}</td>
                  <td className="px-6 py-3 text-xs text-slate-500">{log.module}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                      log.severity === 'error' ? 'bg-red-400/10 text-red-400 border border-red-400/20' :
                      log.severity === 'warning' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                      log.severity === 'success' ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' :
                      'bg-ocean-400/10 text-ocean-400 border border-ocean-400/20'
                    }`}>{log.severity}</span>
                  </td>
                  <td className="px-6 py-3 text-[10px] text-slate-600 font-mono">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}