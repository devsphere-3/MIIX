import { useState } from 'react'

interface DailyReport {
  id: string
  date: string
  shiftType: string
  vesselName: string
  workCompleted: string
  issuesFound: string
  materialsUsed: string
  supervisor: string
  status: 'draft' | 'submitted' | 'approved'
  submittedAt: string
}

const initialReports: DailyReport[] = [
  { id: 'RPT-001', date: '2026-06-14', shiftType: 'Day', vesselName: 'MV Kota Hidayah', workCompleted: 'Completed welding of hull section B3 joints. 15 meters of weld completed. All passed visual inspection.', issuesFound: 'Minor porosity in 2 joints - reworked immediately.', materialsUsed: 'Welding rods E7018 (5kg), Grinding discs (3 pcs)', supervisor: 'Indra Lesmana', status: 'submitted', submittedAt: '14:30' },
  { id: 'RPT-002', date: '2026-06-13', shiftType: 'Day', vesselName: 'MV Kota Hidayah', workCompleted: 'Steel plate alignment for section C1. Prepared 8 plates for welding.', issuesFound: 'None', materialsUsed: 'Steel plates (8 pcs), Marking tools', supervisor: 'Indra Lesmana', status: 'approved', submittedAt: '15:00' },
  { id: 'RPT-003', date: '2026-06-12', shiftType: 'Day', vesselName: 'MV Kota Hidayah', workCompleted: 'Equipment maintenance check on welding machines. Calibrated 3 MIG welders.', issuesFound: 'Welding machine MIG-002 needed wire feed adjustment - completed.', materialsUsed: 'Calibration tools, Lubricant', supervisor: 'Indra Lesmana', status: 'approved', submittedAt: '14:45' },
  { id: 'RPT-004', date: '2026-06-11', shiftType: 'Night', vesselName: 'MV Samudra Jaya', workCompleted: 'Night shift hull inspection and touch-up welding.', issuesFound: 'Found 1 cracked weld on section A12 - reported for repair.', materialsUsed: 'Welding rods, Inspection tools', supervisor: 'Dwi Prasetyo', status: 'submitted', submittedAt: '23:30' },
]

export function CrewDailyReports() {
  const [reports, setReports] = useState<DailyReport[]>(initialReports)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<DailyReport | null>(null)
  const [form, setForm] = useState<Partial<DailyReport>>({})
  const [filter, setFilter] = useState<'all' | 'draft' | 'submitted' | 'approved'>('all')
  const [search, setSearch] = useState('')

  const filteredReports = reports
    .filter((r) => filter === 'all' || r.status === filter)
    .filter((r) => r.vesselName.toLowerCase().includes(search.toLowerCase()) || r.workCompleted.toLowerCase().includes(search.toLowerCase()))

  const totalReports = reports.length
  const submitted = reports.filter((r) => r.status === 'submitted').length
  const approved = reports.filter((r) => r.status === 'approved').length

  function handleSave() {
    if (editing) {
      setReports(reports.map((r) => (r.id === editing.id ? { ...r, ...form } as DailyReport : r)))
    } else {
      const newReport: DailyReport = {
        id: `RPT-${String(reports.length + 1).padStart(3, '0')}`,
        date: new Date().toISOString().split('T')[0],
        shiftType: form.shiftType || 'Day',
        vesselName: form.vesselName || '',
        workCompleted: form.workCompleted || '',
        issuesFound: form.issuesFound || '',
        materialsUsed: form.materialsUsed || '',
        supervisor: form.supervisor || '',
        status: 'draft',
        submittedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }
      setReports([newReport, ...reports])
    }
    setShowForm(false)
    setEditing(null)
    setForm({})
  }

  function handleEdit(report: DailyReport) {
    setEditing(report)
    setForm(report)
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (confirm('Delete this report?')) setReports(reports.filter((r) => r.id !== id))
  }

  function handleStatusChange(id: string, status: DailyReport['status']) {
    setReports(reports.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Daily Reports</h3>
          <p className="text-xs text-slate-500 mt-0.5">Submit and manage your daily work reports</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditing(null); setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-xs" /> New Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-slate-100 tabular-nums">{totalReports}</div>
          <div className="text-[10px] text-slate-500 mt-1">Total Reports</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-amber-400 tabular-nums">{submitted}</div>
          <div className="text-[10px] text-slate-500 mt-1">Pending Review</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-sea-400 tabular-nums">{approved}</div>
          <div className="text-[10px] text-slate-500 mt-1">Approved</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-1 bg-navy-900 border border-navy-700 rounded-xl p-1">
          {(['all', 'draft', 'submitted', 'approved'] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${filter === f ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : 'text-slate-500 hover:text-slate-300'}`}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 text-xs" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reports..." className="w-full bg-navy-900 border border-navy-700 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/30" />
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-3">
        {filteredReports.map((r, i) => (
          <div key={r.id} className="bg-navy-800 border border-navy-700 rounded-xl p-5 hover:border-navy-600 transition-all row-enter" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  r.status === 'approved' ? 'bg-sea-400/10 border-sea-400/30 text-sea-400' :
                  r.status === 'submitted' ? 'bg-amber-400/10 border-amber-400/30 text-amber-400' :
                  'bg-slate-400/10 border-slate-400/30 text-slate-400'
                }`}>
                  <i className={`fa-solid ${r.status === 'approved' ? 'fa-check-circle' : r.status === 'submitted' ? 'fa-paper-plane' : 'fa-file'}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-100">{r.vesselName}</span>
                    <span className="text-[9px] text-slate-600 bg-navy-900 px-2 py-0.5 rounded">{r.id}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-0.5">
                    <span>{r.date} · {r.shiftType} Shift</span>
                    <span>Supervisor: {r.supervisor}</span>
                    <span>Submitted: {r.submittedAt}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <select value={r.status} onChange={(e) => handleStatusChange(r.id, e.target.value as DailyReport['status'])}
                  className="text-[10px] bg-navy-900 border border-navy-700 rounded-lg px-2 py-1 text-slate-300 focus:outline-none focus:border-sea-400/30 cursor-pointer">
                  <option value="draft">Draft</option>
                  <option value="submitted">Submitted</option>
                  <option value="approved">Approved</option>
                </select>
                <button type="button" onClick={() => handleEdit(r)} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-ocean-400/30 hover:text-ocean-400 transition-all text-slate-500">
                  <i className="fa-solid fa-pen text-[9px]" />
                </button>
                <button type="button" onClick={() => handleDelete(r.id)} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-red-400/30 hover:text-red-400 transition-all text-slate-500">
                  <i className="fa-solid fa-trash text-[9px]" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 pt-3 border-t border-navy-700">
              <div>
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">Work Completed</div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{r.workCompleted}</p>
              </div>
              <div>
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">Issues Found</div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{r.issuesFound}</p>
              </div>
              <div>
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">Materials Used</div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{r.materialsUsed}</p>
              </div>
            </div>
          </div>
        ))}
        {filteredReports.length === 0 && (
          <div className="text-center py-12 text-slate-600">
            <i className="fa-regular fa-file-alt text-3xl mb-3 block" />
            <p className="text-sm">No reports found</p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">{editing ? 'Edit Report' : 'New Daily Report'}</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Vessel Name</label>
                    <select value={form.vesselName || 'MV Kota Hidayah'} onChange={(e) => setForm({ ...form, vesselName: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                      <option value="MV Kota Hidayah">MV Kota Hidayah</option>
                      <option value="MV Pelita Suarantara">MV Pelita Suarantara</option>
                      <option value="MV Samudra Jaya">MV Samudra Jaya</option>
                      <option value="MV Dahai Express">MV Dahai Express</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Shift Type</label>
                    <select value={form.shiftType || 'Day'} onChange={(e) => setForm({ ...form, shiftType: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                      <option value="Day">Day</option>
                      <option value="Night">Night</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Supervisor Name</label>
                  <input type="text" value={form.supervisor || ''} onChange={(e) => setForm({ ...form, supervisor: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Work Completed</label>
                  <textarea value={form.workCompleted || ''} onChange={(e) => setForm({ ...form, workCompleted: e.target.value })} rows={3} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Issues Found</label>
                  <textarea value={form.issuesFound || ''} onChange={(e) => setForm({ ...form, issuesFound: e.target.value })} rows={2} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Materials Used</label>
                  <textarea value={form.materialsUsed || ''} onChange={(e) => setForm({ ...form, materialsUsed: e.target.value })} rows={2} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-navy-700">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">Cancel</button>
                <button type="button" onClick={handleSave} className="flex-1 py-2.5 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all">{editing ? 'Update' : 'Submit Report'}</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}