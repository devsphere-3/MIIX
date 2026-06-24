import { useState } from 'react'

interface SafetyReport {
  id: string
  title: string
  type: 'Incident' | 'Hazard' | 'Audit' | 'Toolbox Meeting'
  date: string
  status: 'Open' | 'In Progress' | 'Closed'
  assignedTo: string
  description: string
}

interface PPEItem {
  name: string
  status: 'available' | 'requested' | 'issued'
  quantity: number
}

const safetyReports: SafetyReport[] = [
  { id: 'SAF-001', title: 'Slip Hazard in Dry Dock A', type: 'Hazard', date: '02 Jun 2026', status: 'Closed', assignedTo: 'Safety Officer', description: 'Wet surface near welding area' },
  { id: 'SAF-002', title: 'Unsecured Welding Cable', type: 'Hazard', date: '28 May 2026', status: 'Closed', assignedTo: 'Site Supervisor', description: 'Cable across walkway' },
  { id: 'SAF-003', title: 'Monthly Safety Audit - May', type: 'Audit', date: '25 May 2026', status: 'In Progress', assignedTo: 'QA/QC Manager', description: 'Comprehensive safety inspection' },
  { id: 'SAF-004', title: 'Working at Height Safety', type: 'Toolbox Meeting', date: '01 Jun 2026', status: 'Closed', assignedTo: 'Safety Officer', description: 'Safety briefing for elevated work' },
  { id: 'SAF-005', title: 'Chemical Spill Near Paint Booth', type: 'Incident', date: '03 Jun 2026', status: 'Open', assignedTo: 'Safety Officer', description: 'Spill contained, investigation ongoing' },
]

const ppeItems: PPEItem[] = [
  { name: 'Safety Helmet', status: 'available', quantity: 45 },
  { name: 'Safety Glasses', status: 'available', quantity: 60 },
  { name: 'Welding Shield', status: 'issued', quantity: 15 },
  { name: 'Safety Harness', status: 'available', quantity: 25 },
  { name: 'Steel Toe Boots', status: 'requested', quantity: 10 },
  { name: 'Gloves (Welding)', status: 'available', quantity: 80 },
]

export function CrewSafetyInfo() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Partial<SafetyReport>>({})
  const [reports, setReports] = useState<SafetyReport[]>(safetyReports)

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Safety Information</h3>
          <p className="text-xs text-slate-500 mt-0.5">Report hazards and track safety compliance</p>
        </div>
        <button
          type="button"
          onClick={() => { setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-xs" /> Report Hazard
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Days Safe</div>
          <div className="text-xl font-bold text-sea-400">128</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Open Reports</div>
          <div className="text-xl font-bold text-amber-400">{reports.filter((r) => r.status === 'Open').length}</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Compliance</div>
          <div className="text-xl font-bold text-sea-400">96%</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">PPE Ready</div>
          <div className="text-xl font-bold text-ocean-400">{ppeItems.filter((p) => p.status === 'available').length}/{ppeItems.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Safety Reports */}
        <div className="lg:col-span-8 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h4 className="text-xs font-semibold text-slate-100 mb-4">Safety Reports</h4>
          <div className="space-y-2">
            {reports.map((r, i) => (
              <div key={r.id} className="bg-navy-900 border border-navy-700 rounded-xl p-4 hover:border-navy-600 transition-all row-enter" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                      r.status === 'Open' ? 'bg-red-400 pulse-dot' : r.status === 'In Progress' ? 'bg-amber-400' : 'bg-sea-400'
                    }`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-100">{r.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{r.description}</div>
                      <div className="flex items-center gap-3 mt-2 text-[9px] text-slate-600">
                        <span className={`px-1.5 py-0.5 rounded ${
                          r.type === 'Incident' ? 'bg-red-400/10 text-red-400' :
                          r.type === 'Hazard' ? 'bg-amber-400/10 text-amber-400' :
                          r.type === 'Audit' ? 'bg-ocean-400/10 text-ocean-400' :
                          'bg-sea-400/10 text-sea-400'
                        }`}>{r.type}</span>
                        <span>{r.date}</span>
                        <span>{r.assignedTo}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                    r.status === 'Closed' ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' :
                    r.status === 'In Progress' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                    'bg-red-400/10 text-red-400 border border-red-400/20'
                  }`}>{r.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PPE Status */}
        <div className="lg:col-span-4 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h4 className="text-xs font-semibold text-slate-100 mb-4">PPE Inventory</h4>
          <div className="space-y-3">
            {ppeItems.map((ppe, i) => (
              <div key={i} className="bg-navy-900 border border-navy-700 rounded-xl p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-300">{ppe.name}</span>
                  <span className={`text-[9px] font-medium ${
                    ppe.status === 'available' ? 'text-sea-400' :
                    ppe.status === 'requested' ? 'text-amber-400' : 'text-ocean-400'
                  }`}>{ppe.status}</span>
                </div>
                <div className="text-[10px] text-slate-500">Qty: {ppe.quantity}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">Report Hazard</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Title</label>
                  <input type="text" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Type</label>
                  <select value={form.type || 'Hazard'} onChange={(e) => setForm({ ...form, type: e.target.value as SafetyReport['type'] })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                    <option value="Hazard">Hazard</option>
                    <option value="Incident">Incident</option>
                    <option value="Near Miss">Near Miss</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Description</label>
                  <textarea value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-navy-700">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">Cancel</button>
                <button type="button" onClick={() => {
                  const newReport: SafetyReport = {
                    id: `SAF-${String(reports.length + 1).padStart(3, '0')}`,
                    title: form.title || 'Untitled',
                    type: (form.type as SafetyReport['type']) || 'Hazard',
                    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                    status: 'Open',
                    assignedTo: 'Safety Officer',
                    description: form.description || '',
                  }
                  setReports([newReport, ...reports])
                  setShowForm(false)
                }} className="flex-1 py-2.5 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all">Submit Report</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}