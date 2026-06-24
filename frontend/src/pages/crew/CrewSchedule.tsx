import { useState } from 'react'

interface ShiftSchedule {
  id: string
  date: string
  day: string
  shiftType: 'Day' | 'Night' | 'Off'
  startTime: string
  endTime: string
  location: string
  notes: string
}

const initialSchedule: ShiftSchedule[] = [
  { id: 'SCH-001', date: '2026-06-14', day: 'Monday', shiftType: 'Day', startTime: '07:00', endTime: '16:00', location: 'Dry Dock A', notes: 'Hull Assembly' },
  { id: 'SCH-002', date: '2026-06-15', day: 'Tuesday', shiftType: 'Day', startTime: '07:00', endTime: '16:00', location: 'Dry Dock A', notes: 'Welding Section B3' },
  { id: 'SCH-003', date: '2026-06-16', day: 'Wednesday', shiftType: 'Day', startTime: '07:00', endTime: '16:00', location: 'Dry Dock A', notes: 'Current Shift' },
  { id: 'SCH-004', date: '2026-06-17', day: 'Thursday', shiftType: 'Day', startTime: '07:00', endTime: '16:00', location: 'QC Station', notes: 'Inspection Duty' },
  { id: 'SCH-005', date: '2026-06-18', day: 'Friday', shiftType: 'Day', startTime: '07:00', endTime: '16:00', location: 'Workshop', notes: 'Equipment Maintenance' },
  { id: 'SCH-006', date: '2026-06-19', day: 'Saturday', shiftType: 'Off', startTime: '-', endTime: '-', location: '-', notes: 'Day Off' },
  { id: 'SCH-007', date: '2026-06-20', day: 'Sunday', shiftType: 'Off', startTime: '-', endTime: '-', location: '-', notes: 'Day Off' },
]

const weekSchedule = [
  { id: 'W001', date: '2026-06-16', day: 'Wed', type: 'Day', hours: '07:00-16:00', status: 'active' },
  { id: 'W002', date: '2026-06-17', day: 'Thu', type: 'Day', hours: '07:00-16:00', status: 'upcoming' },
  { id: 'W003', date: '2026-06-18', day: 'Fri', type: 'Day', hours: '07:00-16:00', status: 'upcoming' },
  { id: 'W004', date: '2026-06-19', day: 'Sat', type: 'Off', hours: '-', status: 'off' },
  { id: 'W005', date: '2026-06-20', day: 'Sun', type: 'Off', hours: '-', status: 'off' },
]

export function CrewSchedule() {
  const [schedules, setSchedules] = useState<ShiftSchedule[]>(initialSchedule)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<ShiftSchedule | null>(null)
  const [form, setForm] = useState<Partial<ShiftSchedule>>({})

  function handleSave() {
    if (editing) {
      setSchedules(schedules.map((s) => (s.id === editing.id ? { ...s, ...form } as ShiftSchedule : s)))
    } else {
      const newSchedule: ShiftSchedule = {
        id: `SCH-${String(schedules.length + 1).padStart(3, '0')}`,
        date: new Date().toISOString().split('T')[0],
        day: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
        shiftType: 'Day',
        startTime: '07:00',
        endTime: '16:00',
        location: '',
        notes: '',
        ...form,
      }
      setSchedules([...schedules, newSchedule])
    }
    setShowForm(false)
    setEditing(null)
    setForm({})
  }

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Work Schedule</h3>
          <p className="text-xs text-slate-500 mt-0.5">View and manage your shift schedule</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditing(null); setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-xs" /> Request Shift Change
        </button>
      </div>

      {/* Weekly Overview */}
      <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
        <h4 className="text-xs font-semibold text-slate-100 mb-4">This Week Overview</h4>
        <div className="grid grid-cols-5 gap-3">
          {weekSchedule.map((day) => (
            <div
              key={day.id}
              className={`text-center p-4 rounded-xl border transition-all ${
                day.status === 'active'
                  ? 'bg-sea-400/10 border-sea-400/30'
                  : day.status === 'off'
                  ? 'bg-navy-950 border-navy-800'
                  : 'bg-navy-900 border-navy-700'
              }`}
            >
              <div className="text-[10px] text-slate-500 uppercase mb-1">{day.day}</div>
              <div className={`text-lg font-bold tabular-nums ${
                day.status === 'active' ? 'text-sea-400' : day.status === 'off' ? 'text-slate-600' : 'text-slate-300'
              }`}>{day.type}</div>
              <div className="text-[9px] text-slate-600 mt-1">{day.hours}</div>
              {day.status === 'active' && (
                <div className="mt-2 w-1.5 h-1.5 bg-sea-400 rounded-full mx-auto pulse-dot" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Schedule List */}
      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-navy-700">
          <h4 className="text-xs font-semibold text-slate-100">Full Schedule</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-navy-700">
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Day</th>
                <th className="px-6 py-3 font-medium">Shift</th>
                <th className="px-6 py-3 font-medium">Hours</th>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium">Notes</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s, i) => (
                <tr key={s.id} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-all row-enter" style={{ animationDelay: `${i * 0.03}s` }}>
                  <td className="px-6 py-3 text-xs text-slate-300">{s.date}</td>
                  <td className="px-6 py-3 text-xs text-slate-300">{s.day}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      s.shiftType === 'Day' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                      s.shiftType === 'Night' ? 'bg-ocean-400/10 text-ocean-400 border border-ocean-400/20' :
                      'bg-slate-500/10 text-slate-500 border border-slate-500/20'
                    }`}>{s.shiftType}</span>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-500">{s.startTime} - {s.endTime}</td>
                  <td className="px-6 py-3 text-xs text-slate-500">{s.location}</td>
                  <td className="px-6 py-3 text-xs text-slate-600">{s.notes}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => { setEditing(s); setForm(s); setShowForm(true) }}
                        className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-ocean-400/30 hover:text-ocean-400 transition-all text-slate-500"
                      >
                        <i className="fa-solid fa-pen text-[9px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => { if (confirm('Delete this schedule?')) setSchedules(schedules.filter((x) => x.id !== s.id)) }}
                        className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-red-400/30 hover:text-red-400 transition-all text-slate-500"
                      >
                        <i className="fa-solid fa-trash text-[9px]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">{editing ? 'Edit Schedule' : 'Request Shift Change'}</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Date</label>
                    <input type="date" value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Shift Type</label>
                    <select value={form.shiftType || 'Day'} onChange={(e) => setForm({ ...form, shiftType: e.target.value as ShiftSchedule['shiftType'] })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                      <option value="Day">Day</option>
                      <option value="Night">Night</option>
                      <option value="Off">Off</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Start Time</label>
                    <input type="time" value={form.startTime || ''} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">End Time</label>
                    <input type="time" value={form.endTime || ''} onChange={(e) => setForm({ ...form, endTime: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Location</label>
                  <input type="text" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Notes</label>
                  <textarea value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-navy-700">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">Cancel</button>
                <button type="button" onClick={handleSave} className="flex-1 py-2.5 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all">{editing ? 'Update' : 'Submit Request'}</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}