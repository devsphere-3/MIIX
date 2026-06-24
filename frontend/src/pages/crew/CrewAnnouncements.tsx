import { useState } from 'react'

interface Announcement {
  id: string
  title: string
  content: string
  author: string
  date: string
  time: string
  priority: 'high' | 'normal' | 'low'
  category: string
  read: boolean
}

const initialAnnouncements: Announcement[] = [
  { id: 'ANN-001', title: 'Safety Drill This Friday', content: 'Mandatory safety drill will be conducted this Friday at 10:00 AM. All personnel must report to their designated assembly points. This is a fire and emergency evacuation drill.', author: 'Safety Officer', date: '2026-06-14', time: '2 hours ago', priority: 'high', category: 'Safety', read: false },
  { id: 'ANN-002', title: 'PPE Compliance Reminder', content: 'Reminder that all personnel must wear complete PPE at all times in the shipyard area. Recent inspections have found some workers without proper safety equipment. Violations will result in disciplinary action.', author: 'HSE Department', date: '2026-06-13', time: '1 day ago', priority: 'high', category: 'Safety', read: false },
  { id: 'ANN-003', title: 'New Welding Procedure Approved', content: 'The new WPS-004 welding procedure for high-strength steel has been approved by classification society. All welders must review the updated procedure before commencing work on grade AH36 materials.', author: 'Engineering Dept', date: '2026-06-12', time: '2 days ago', priority: 'normal', category: 'Engineering', read: true },
  { id: 'ANN-004', title: 'Holiday Schedule - June', content: 'Please check the updated holiday schedule for June. There will be a collective leave on June 17-18 for national holidays. Plan your work accordingly.', author: 'HR Department', date: '2026-06-10', time: '4 days ago', priority: 'normal', category: 'HR', read: true },
  { id: 'ANN-005', title: 'Toolbox Meeting Schedule Change', content: 'Starting next week, toolbox meetings will be held at 07:30 AM instead of 07:00 AM to accommodate the new shift schedule. Attendance is mandatory.', author: 'Site Supervisor', date: '2026-06-08', time: '6 days ago', priority: 'low', category: 'Operations', read: true },
]

export function CrewAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Announcement | null>(null)
  const [form, setForm] = useState<Partial<Announcement>>({})
  const [filter, setFilter] = useState<'all' | 'high' | 'normal' | 'low'>('all')
  const [search, setSearch] = useState('')

  const filtered = announcements
    .filter((a) => filter === 'all' || a.priority === filter)
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase()))

  const unreadCount = announcements.filter((a) => !a.read).length

  function handleSave() {
    if (editing) {
      setAnnouncements(announcements.map((a) => (a.id === editing.id ? { ...a, ...form } as Announcement : a)))
    } else {
      const newAnn: Announcement = {
        id: `ANN-${String(announcements.length + 1).padStart(3, '0')}`,
        title: form.title || 'New Announcement',
        content: form.content || '',
        author: form.author || 'Administrator',
        date: new Date().toISOString().split('T')[0],
        time: 'Just now',
        priority: form.priority || 'normal',
        category: form.category || 'General',
        read: false,
      }
      setAnnouncements([newAnn, ...announcements])
    }
    setShowForm(false)
    setEditing(null)
    setForm({})
  }

  function toggleRead(id: string) {
    setAnnouncements(announcements.map((a) => (a.id === id ? { ...a, read: !a.read } : a)))
  }

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Announcements</h3>
          <p className="text-xs text-slate-500 mt-0.5">{unreadCount} unread announcements</p>
        </div>
        <button type="button" onClick={() => { setEditing(null); setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2">
          <i className="fa-solid fa-plus text-xs" /> New Announcement
        </button>
      </div>

      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-1 bg-navy-900 border border-navy-700 rounded-xl p-1">
          {(['all', 'high', 'normal', 'low'] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${filter === f ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : 'text-slate-500 hover:text-slate-300'}`}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 text-xs" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search announcements..." className="w-full bg-navy-900 border border-navy-700 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/30" />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((a, i) => (
          <div key={a.id} className={`bg-navy-800 border rounded-xl p-5 hover:border-navy-600 transition-all row-enter ${a.read ? 'border-navy-700' : 'border-sea-400/30'}`} style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${a.priority === 'high' ? 'bg-red-400 pulse-dot' : a.priority === 'normal' ? 'bg-ocean-400' : 'bg-slate-500'}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-100">{a.title}</span>
                    {!a.read && <span className="w-2 h-2 bg-sea-400 rounded-full" />}
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${a.priority === 'high' ? 'bg-red-400/10 text-red-400' : a.priority === 'normal' ? 'bg-ocean-400/10 text-ocean-400' : 'bg-slate-400/10 text-slate-400'}`}>{a.priority.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                    <span><i className="fa-regular fa-user mr-1" />{a.author}</span>
                    <span><i className="fa-regular fa-clock mr-1" />{a.time}</span>
                    <span className="px-1.5 py-0.5 bg-navy-900 rounded text-[8px]">{a.category}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 leading-relaxed">{a.content}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => toggleRead(a.id)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all text-[10px] ${a.read ? 'bg-navy-900 border border-navy-700 text-slate-500' : 'bg-sea-400/10 border border-sea-400/30 text-sea-400'}`}>
                  <i className={`fa-solid ${a.read ? 'fa-envelope' : 'fa-envelope-open'}`} />
                </button>
                <button type="button" onClick={() => { setEditing(a); setForm(a); setShowForm(true) }} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-ocean-400/30 hover:text-ocean-400 transition-all text-slate-500">
                  <i className="fa-solid fa-pen text-[9px]" />
                </button>
                <button type="button" onClick={() => { if (confirm('Delete?')) setAnnouncements(announcements.filter((x) => x.id !== a.id)) }} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-red-400/30 hover:text-red-400 transition-all text-slate-500">
                  <i className="fa-solid fa-trash text-[9px]" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-600">
            <i className="fa-regular fa-bell-slash text-3xl mb-3 block" />
            <p className="text-sm">No announcements</p>
          </div>
        )}
      </div>

      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">{editing ? 'Edit' : 'New'} Announcement</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Title</label>
                  <input type="text" value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Priority</label>
                    <select value={form.priority || 'normal'} onChange={(e) => setForm({ ...form, priority: e.target.value as Announcement['priority'] })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                      <option value="high">High</option>
                      <option value="normal">Normal</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Category</label>
                    <input type="text" value={form.category || ''} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Content</label>
                  <textarea value={form.content || ''} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={4} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Author</label>
                  <input type="text" value={form.author || ''} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-navy-700">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">Cancel</button>
                <button type="button" onClick={handleSave} className="flex-1 py-2.5 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all">{editing ? 'Update' : 'Create'}</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}