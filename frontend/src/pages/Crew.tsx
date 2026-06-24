import { useState, useMemo } from 'react'
import { crewMembers, crewStats } from '../data/dashboard'

const attendanceColors: Record<string, string> = {
  present: 'text-sea-400 bg-sea-400/10 border-sea-400/30',
  absent: 'text-red-400 bg-red-400/10 border-red-400/30',
  leave: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
}

const departmentColors: Record<string, string> = {
  Engineering: 'text-ocean-400 bg-ocean-400/10 border-ocean-400/30',
  Production: 'text-sea-400 bg-sea-400/10 border-sea-400/30',
  Management: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
}

const vesselBtnColors = [
  'bg-sea-400/10 border-sea-400/30 text-sea-400',
  'bg-ocean-400/10 border-ocean-400/30 text-ocean-400',
  'bg-amber-400/10 border-amber-400/30 text-amber-400',
]

export function Crew() {
  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [selectedVessel, setSelectedVessel] = useState('all')

  const vesselNames = useMemo(() => {
    const names = new Set(crewMembers.map(m => m.assignedProject))
    return Array.from(names).filter(n => n !== 'All Projects')
  }, [])

  const filteredMembers = useMemo(() => {
    return crewMembers.filter((member) => {
      if (departmentFilter !== 'all' && member.department !== departmentFilter) return false
      if (selectedVessel !== 'all' && member.assignedProject !== selectedVessel && member.assignedProject !== 'All Projects') return false
      if (searchQuery && !member.name.toLowerCase().includes(searchQuery.toLowerCase()) && !member.position.toLowerCase().includes(searchQuery.toLowerCase())) return false
      return true
    })
  }, [departmentFilter, selectedVessel, searchQuery])

  const filteredStats = useMemo(() => {
    const total = filteredMembers.length
    const active = filteredMembers.filter(m => m.attendanceStatus === 'present').length
    const onLeave = filteredMembers.filter(m => m.attendanceStatus === 'leave').length
    const certified = filteredMembers.filter(m => m.certificationStatus === 'Certified').length
    return { total, active, onLeave, certPct: total > 0 ? Math.round((certified / total) * 100) : 0 }
  }, [filteredMembers])

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="section-header">Crew</h1>
          <p className="text-slate-400 text-sm mt-1">Manajemen Tenaga Kerja</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setSelectedVessel('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${
              selectedVessel === 'all'
                ? 'bg-sea-400/10 border-sea-400/30 text-sea-400'
                : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
            }`}
          >
            All Vessels
          </button>
          {vesselNames.map((vessel, i) => (
            <button
              key={vessel}
              type="button"
              onClick={() => setSelectedVessel(vessel)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${
                selectedVessel === vessel
                  ? vesselBtnColors[i % vesselBtnColors.length]
                  : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
              }`}
            >
              {vessel}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <StatCard label="Total" value={filteredStats.total} color="text-sea-400" />
        <StatCard label="Active" value={filteredStats.active} color="text-ocean-400" />
        <StatCard label="On Leave" value={filteredStats.onLeave} color="text-amber-400" />
        <StatCard label="Overtime" value={`${crewStats.overtimeHours}h`} color="text-amber-400" />
        <StatCard label="Certification" value={`${filteredStats.certPct}%`} color="text-red-400" />
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <button
          type="button"
          onClick={() => setDepartmentFilter('all')}
          className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all border ${
            departmentFilter === 'all'
              ? 'bg-sea-400/10 border-sea-400/30 text-sea-400'
              : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
          }`}
        >
          All Departments
        </button>
        {['Engineering', 'Production', 'Management'].map((dept) => (
          <button
            key={dept}
            type="button"
            onClick={() => setDepartmentFilter(dept)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all border ${
              departmentFilter === dept
                ? 'bg-sea-400/10 border-sea-400/30 text-sea-400'
                : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
            }`}
          >
            {dept}
          </button>
        ))}
        <div className="ml-auto relative">
          <input type="text" placeholder="Search crew..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-56 bg-navy-800 border border-navy-700 rounded-lg px-4 py-2 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sea-400/50 transition-all" />
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
        </div>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="table-header">Employee</th>
                <th className="table-header">Position</th>
                <th className="table-header">Department</th>
                <th className="table-header">Certification</th>
                <th className="table-header">Project</th>
                <th className="table-header">Shift</th>
                <th className="table-header">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="table-row">
                  <td className="table-cell">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-xs font-bold text-slate-300">
                        {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="font-medium text-slate-100">{member.name}</span>
                    </div>
                  </td>
                  <td className="table-cell text-slate-400">{member.position}</td>
                  <td className="table-cell">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium border ${departmentColors[member.department] || 'text-slate-400 bg-navy-800 border-navy-700'}`}>
                      {member.department}
                    </span>
                  </td>
                  <td className="table-cell">
                    <span className={`text-xs ${member.certificationStatus === 'Certified' ? 'text-sea-400' : 'text-amber-400'}`}>
                      {member.certificationStatus}
                    </span>
                  </td>
                  <td className="table-cell text-slate-400 text-xs">{member.assignedProject}</td>
                  <td className="table-cell text-slate-400 text-xs">{member.shiftSchedule}</td>
                  <td className="table-cell">
                    <span className={`status-badge ${attendanceColors[member.attendanceStatus]}`}>
                      <div className={`status-dot ${
                        member.attendanceStatus === 'present' ? 'bg-sea-400' :
                        member.attendanceStatus === 'absent' ? 'bg-red-400' : 'bg-amber-400'
                      }`} />
                      {member.attendanceStatus.charAt(0).toUpperCase() + member.attendanceStatus.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredMembers.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <i className="fa-solid fa-users-slash text-3xl mb-3" />
            <p className="text-sm">No crew members match your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-4">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className={`text-2xl font-bold tabular-nums ${color}`}>{value}</div>
    </div>
  )
}