import { useState } from 'react'

interface AttendanceRecord {
  id: string
  date: string
  checkIn: string
  checkOut: string
  status: 'present' | 'late' | 'absent' | 'leave'
  shiftType: string
  notes: string
}

const initialRecords: AttendanceRecord[] = [
  { id: 'ATT-001', date: '2026-06-14', checkIn: '06:55', checkOut: '16:05', status: 'present', shiftType: 'Day', notes: '' },
  { id: 'ATT-002', date: '2026-06-13', checkIn: '06:50', checkOut: '16:10', status: 'present', shiftType: 'Day', notes: '' },
  { id: 'ATT-003', date: '2026-06-12', checkIn: '07:15', checkOut: '16:00', status: 'late', shiftType: 'Day', notes: 'Traffic delay' },
  { id: 'ATT-004', date: '2026-06-11', checkIn: '06:55', checkOut: '16:05', status: 'present', shiftType: 'Day', notes: '' },
  { id: 'ATT-005', date: '2026-06-10', checkIn: '-', checkOut: '-', status: 'leave', shiftType: '-', notes: 'Sick leave' },
]

export function CrewAttendance() {
  const [records, setRecords] = useState<AttendanceRecord[]>(initialRecords)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Partial<AttendanceRecord>>({})

  const present = records.filter((r) => r.status === 'present').length
  const late = records.filter((r) => r.status === 'late').length
  const absent = records.filter((r) => r.status === 'absent').length
  const leave = records.filter((r) => r.status === 'leave').length

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Attendance</h3>
          <p className="text-xs text-slate-500 mt-0.5">Track your attendance and time records</p>
        </div>
        <button
          type="button"
          onClick={() => { setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-xs" /> Submit Attendance
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-sea-400 tabular-nums">{present}</div>
          <div className="text-[10px] text-slate-500 mt-1">Present</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-amber-400 tabular-nums">{late}</div>
          <div className="text-[10px] text-slate-500 mt-1">Late</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-red-400 tabular-nums">{absent}</div>
          <div className="text-[10px] text-slate-500 mt-1">Absent</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-4 text-center">
          <div className="text-xl font-bold text-ocean-400 tabular-nums">{leave}</div>
          <div className="text-[10px] text-slate-500 mt-1">On Leave</div>
        </div>
      </div>

      {/* Records Table */}
      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-navy-700">
          <h4 className="text-xs font-semibold text-slate-100">Attendance Records</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-navy-700">
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Check In</th>
                <th className="px-6 py-3 font-medium">Check Out</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Shift</th>
                <th className="px-6 py-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r, i) => (
                <tr key={r.id} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-all row-enter" style={{ animationDelay: `${i * 0.03}s` }}>
                  <td className="px-6 py-3 text-xs text-slate-300">{r.date}</td>
                  <td className="px-6 py-3 text-xs text-slate-400">{r.checkIn}</td>
                  <td className="px-6 py-3 text-xs text-slate-400">{r.checkOut}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      r.status === 'present' ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' :
                      r.status === 'late' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                      r.status === 'absent' ? 'bg-red-400/10 text-red-400 border border-red-400/20' :
                      'bg-ocean-400/10 text-ocean-400 border border-ocean-400/20'
                    }`}>{r.status}</span>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-500">{r.shiftType}</td>
                  <td className="px-6 py-3 text-xs text-slate-600">{r.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">Submit Attendance</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Check In</label>
                    <input type="time" value={form.checkIn || ''} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Check Out</label>
                    <input type="time" value={form.checkOut || ''} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Status</label>
                  <select value={form.status || 'present'} onChange={(e) => setForm({ ...form, status: e.target.value as AttendanceRecord['status'] })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                    <option value="present">Present</option>
                    <option value="late">Late</option>
                    <option value="absent">Absent</option>
                    <option value="leave">On Leave</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Notes</label>
                  <textarea value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-navy-700">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">Cancel</button>
                <button type="button" onClick={() => {
                  const { id: _id, date: _date, ...formData } = form as AttendanceRecord
                  const newRecord: AttendanceRecord = {
                    id: `ATT-${String(records.length + 1).padStart(3, '0')}`,
                    date: new Date().toISOString().split('T')[0],
                    ...formData,
                    shiftType: formData.shiftType || 'Day',
                  }
                  setRecords([newRecord, ...records])
                  setShowForm(false)
                }} className="flex-1 py-2.5 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all">Submit</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}