import { useState } from 'react'

interface Role {
  id: string
  name: string
  description: string
  userCount: number
  modules: string[]
  permissions: string[]
}

const initialRoles: Role[] = [
  { id: 'ROL-001', name: 'Admin', description: 'Full system access and control', userCount: 1, modules: ['All Modules'], permissions: ['Read', 'Write', 'Delete', 'Manage Users', 'Configure System'] },
  { id: 'ROL-002', name: 'Office', description: 'Management and project oversight', userCount: 2, modules: ['Overview', 'Construction', 'Analytics', 'Documents', 'Crew', 'Assets', 'Safety'], permissions: ['Read', 'Write', 'Approve Documents'] },
  { id: 'ROL-003', name: 'Crew', description: 'Field personnel and technicians', userCount: 2, modules: ['My Tasks', 'Schedule', 'Attendance', 'Safety Info', 'Reports'], permissions: ['Read', 'Submit Reports', 'Update Tasks'] },
]

export function AdminRoles() {
  const [roles, setRoles] = useState<Role[]>(initialRoles)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Role | null>(null)
  const [form, setForm] = useState<Partial<Role>>({})

  function handleSave() {
    if (editing) {
      setRoles(roles.map((r) => (r.id === editing.id ? { ...r, ...form } as Role : r)))
    } else {
      const newRole: Role = {
        id: `ROL-${String(roles.length + 1).padStart(3, '0')}`,
        name: form.name || 'New Role',
        description: form.description || '',
        userCount: 0,
        modules: form.modules || [],
        permissions: form.permissions || [],
      }
      setRoles([...roles, newRole])
    }
    setShowForm(false)
    setEditing(null)
    setForm({})
  }

  return (
    <div className="fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Role Management</h3>
          <p className="text-xs text-slate-500 mt-0.5">Define and manage user roles and permissions</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditing(null); setForm({}); setShowForm(true) }}
          className="px-4 py-2.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-xs" /> New Role
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {roles.map((role, i) => (
          <div key={role.id} className="bg-navy-800 border border-navy-700 rounded-2xl p-6 hover:border-navy-600 transition-all row-enter" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  role.name === 'Admin' ? 'bg-sea-400/10 border-sea-400/30 text-sea-400' :
                  role.name === 'Office' ? 'bg-ocean-400/10 border-ocean-400/30 text-ocean-400' :
                  'bg-amber-400/10 border-amber-400/30 text-amber-400'
                }`}>
                  <i className={`fa-solid ${role.name === 'Admin' ? 'fa-crown' : role.name === 'Office' ? 'fa-briefcase' : 'fa-hard-hat'} text-lg`} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">{role.name}</h4>
                  <p className="text-[10px] text-slate-500">{role.userCount} user(s)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => { setEditing(role); setForm(role); setShowForm(true) }}
                className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-ocean-400/30 hover:text-ocean-400 transition-all text-slate-500"
              >
                <i className="fa-solid fa-pen text-[9px]" />
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mb-4">{role.description}</p>
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Permissions</div>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.map((p) => (
                  <span key={p} className="px-2 py-0.5 bg-navy-900 border border-navy-700 rounded text-[9px] text-slate-400">{p}</span>
                ))}
              </div>
            </div>
            <div className="mt-3">
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Modules</div>
              <div className="flex flex-wrap gap-1.5">
                {role.modules.map((m) => (
                  <span key={m} className="px-2 py-0.5 bg-sea-400/5 border border-sea-400/10 rounded text-[9px] text-sea-400">{m}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">{editing ? 'Edit Role' : 'New Role'}</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Role Name</label>
                  <input type="text" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">Description</label>
                  <textarea value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full bg-navy-900 border border-navy-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-sea-400/30 resize-none" />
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