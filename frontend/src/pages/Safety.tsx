import { safetyIndicator, safetyReports } from '../data/dashboard'

const typeColors: Record<string, string> = {
  Incident: 'text-red-400 bg-red-400/10 border-red-400/30',
  Hazard: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  Audit: 'text-ocean-400 bg-ocean-400/10 border-ocean-400/30',
  'Toolbox Meeting': 'text-sea-400 bg-sea-400/10 border-sea-400/30',
}

const statusColors: Record<string, string> = {
  Open: 'text-red-400 bg-red-400/10 border-red-400/30',
  'In Progress': 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  Closed: 'text-sea-400 bg-sea-400/10 border-sea-400/30',
}

export function Safety() {
  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-8">
      <div className="mb-8">
        <h1 className="section-header">Safety</h1>
        <p className="text-slate-400 text-sm mt-1">Keselamatan & Kesehatan Kerja (K3)</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Days Without Accident</div>
          <div className="text-2xl font-bold text-sea-400 tabular-nums">{safetyIndicator.daysWithoutAccident}</div>
          <div className="text-[10px] text-slate-500 mt-1">Days</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Safety Compliance</div>
          <div className="text-2xl font-bold text-ocean-400 tabular-nums">{safetyIndicator.safetyComplianceScore}%</div>
          <div className="text-[10px] text-slate-500 mt-1">Score</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">PPE Compliance</div>
          <div className="text-2xl font-bold text-amber-400 tabular-nums">{safetyIndicator.ppeComplianceRate}%</div>
          <div className="text-[10px] text-slate-500 mt-1">Rate</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Last Inspection</div>
          <div className="text-xl font-bold text-ocean-400">{safetyIndicator.lastInspectionResult}</div>
          <div className="text-[10px] text-slate-500 mt-1">Result</div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-xs text-slate-500 mb-1">Near Miss Cases</div>
          <div className="text-2xl font-bold text-red-400 tabular-nums">{safetyIndicator.nearMissReports}</div>
          <div className="text-[10px] text-slate-500 mt-1">This month</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-6 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-solid fa-chart-bar text-sea-400" />
            Safety Compliance Score
          </h3>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Safety Compliance</span>
                <span className="text-sea-400 font-medium">{safetyIndicator.safetyComplianceScore}%</span>
              </div>
              <div className="progress-bar h-3">
                <div className="progress-bar-fill bg-sea-400 h-full" style={{ width: `${safetyIndicator.safetyComplianceScore}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">PPE Compliance Rate</span>
                <span className="text-amber-400 font-medium">{safetyIndicator.ppeComplianceRate}%</span>
              </div>
              <div className="progress-bar h-3">
                <div className="progress-bar-fill bg-amber-400 h-full" style={{ width: `${safetyIndicator.ppeComplianceRate}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-regular fa-circle-check text-sea-400" />
            Safety Overview
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <MetricBox label="Days Without Accident" value={`${safetyIndicator.daysWithoutAccident}`} color="text-sea-400" />
            <MetricBox label="Safety Compliance" value={`${safetyIndicator.safetyComplianceScore}%`} color="text-ocean-400" />
            <MetricBox label="PPE Compliance" value={`${safetyIndicator.ppeComplianceRate}%`} color="text-amber-400" />
            <MetricBox label="Near Miss Reports" value={`${safetyIndicator.nearMissReports}`} color="text-red-400" />
          </div>
        </div>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="p-6 pb-3">
          <h3 className="text-sm font-semibold text-slate-100 mb-1 flex items-center gap-2">
            <i className="fa-regular fa-file-lines text-sea-400" />
            Safety Reports
          </h3>
          <p className="text-xs text-slate-500">Incident, Hazard, Audit & Toolbox Meeting Records</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="table-header">Type</th>
                <th className="table-header">Title</th>
                <th className="table-header">Date</th>
                <th className="table-header">Status</th>
                <th className="table-header">Assigned To</th>
              </tr>
            </thead>
            <tbody>
              {safetyReports.map((report) => (
                <tr key={report.id} className="table-row">
                  <td className="table-cell">
                    <span className={`status-badge ${typeColors[report.type] || 'text-slate-400 bg-navy-800 border-navy-700'}`}>
                      {report.type}
                    </span>
                  </td>
                  <td className="table-cell font-medium text-slate-100">{report.title}</td>
                  <td className="table-cell text-slate-400">{report.date}</td>
                  <td className="table-cell">
                    <span className={`status-badge ${statusColors[report.status] || 'text-slate-400 bg-navy-800 border-navy-700'}`}>
                      <div className={`status-dot ${report.status === 'Open' ? 'bg-red-400' : report.status === 'In Progress' ? 'bg-amber-400' : 'bg-sea-400'}`} />
                      {report.status}
                    </span>
                  </td>
                  <td className="table-cell text-slate-400">{report.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function MetricBox({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-navy-900 rounded-xl p-4 text-center border border-navy-700">
      <div className={`text-2xl font-bold ${color} tabular-nums`}>{value}</div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  )
}