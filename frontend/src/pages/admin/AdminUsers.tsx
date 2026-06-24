import { useState } from 'react'
import { mockUsers } from '../../data/auth'
import type { AuthUser, UserRole } from '../../types/auth'

export function AdminUsers() {
  const [users, setUsers] = useState<AuthUser[]>(mockUsers)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<AuthUser | null>(null)
  const [form, setForm] = useState<Partial<AuthUser>>({})
  const [search, setSearch] = useState('')

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.username.toLowerCase().includes(search.toLowerCase())
  )

  function handleSave() {
    if (editing) {
      setUsers(users.map((u) => (u.id === editing.id ? { ...u, ...form } as AuthUser : u)))
    } else {
      const newUser: AuthUser = {
        id: `USR-${String(users.length + 1).padStart(3, '0')}`,
        username: form.username || 'user',
        name: form.name || 'New User',
        email: form.email || 'user@bhipdo.co.id',
        role: (form.role as UserRole) || 'crew',
        avatarUrl: '',
        department: form.department || '',
        position: form.position || '',
      }
      setUsers([...users, newUser])
    }
    setShowForm(false)
    setEditing(null)
    setForm({})
  }

  function handleDelete(id: string) {
    if (confirm('Delete this user?')) setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">User Management</h3>
          <p className="text-xs text-slate-500 mt-0.5">Manage system users and their roles</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditing(null); setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-xs" /> Add User
        </button>
      </div>

      <div className="relative max-w-xs mb-6">
        <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 text-xs" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="w-full bg-navy-900 border border-navy-700 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/30" />
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-navy-700">
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Username</th>
                <th className="px-6 py-3 font-medium">Role</th>
                <th className="px-6 py-3 font-medium">Department</th>
                <th className="px-6 py-3 font-medium">Position</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, i) => (
                <tr key={u.id} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-all row-enter" style={{ animationDelay: `${i * 0.03}s` }}>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-navy-700 to-navy-600 flex items-center justify-center border border-navy-600">
                        <span className="text-[9px] font-bold text-slate-300 uppercase">{u.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-100">{u.name}</div>
                        <div className="text-[9px] text-slate-600">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-400">{u.username}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider ${
                      u.role === 'admin' ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' :
                      u.role === 'office' ? 'bg-ocean-400/10 text-ocean-400 border border-ocean-400/20' :
                      'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                    }`}>{u.role}</span>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-500">{u.department}</td>
                  <td className="px-6 py-3 text-xs text-slate-500">{u.position}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => { setEditing(u); setForm(u); setShowForm(true) }} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-ocean-400/30 hover:text-ocean-400 transition-all text-slate-500">
                        <i className="fa-solid fa-pen text-[9px]" />
                      </button>
                      <button type="button" onClick={() => handleDelete(u.id)} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-red-400/30 hover:text-red-400 transition-all text-slate-500">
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

      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">{editing ? 'Edit User' : 'Add User'}</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Name</label>
                    <input type="text" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Username</label>
                    <input type="text" value={form.username || ''} onChange={(e) => setForm({ ...form, username: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Email</label>
                  <input type="email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Role</label>
                    <select value={form.role || 'crew'} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30">
                      <option value="crew">Crew</option>
                      <option value="office">Office</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Department</label>
                    <input type="text" value={form.department || ''} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Position</label>
                  <input type="text" value={form.position || ''} onChange={(e) => setForm({ ...form, position: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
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