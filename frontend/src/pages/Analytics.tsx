import { analyticsMetrics, chartData } from '../data/dashboard'
import type { ChartData } from '../types/dashboard'

function BarChart({ data, title, icon }: { data: ChartData[]; title: string; icon: string }) {
  const maxVal = Math.max(...data.map(d => d.value))
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
      <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
        <i className={`fa-solid ${icon} text-sea-400`} />
        {title}
      </h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">{item.label}</span>
              <span className="text-slate-100 font-medium">{item.value}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{ width: `${(item.value / maxVal) * 100}%`, backgroundColor: item.color || '#34D399' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PieChart({ data, title, icon }: { data: ChartData[]; title: string; icon: string }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  let cumulativePercent = 0
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
      <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
        <i className={`fa-solid ${icon} text-sea-400`} />
        {title}
      </h3>
      <div className="flex items-center gap-6">
        <div className="relative w-28 h-28 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            {data.map((item) => {
              const percent = item.value / total
              const dashArray = percent * 251.33
              const dashOffset = -cumulativePercent * 251.33
              cumulativePercent += percent
              return (
                <circle key={item.label} cx="60" cy="60" r="40" fill="none" stroke={item.color || '#34D399'} strokeWidth="16"
                  strokeDasharray={`${dashArray} 251.33`} strokeDashoffset={dashOffset} strokeLinecap="round" />
              )
            })}
          </svg>
        </div>
        <div className="space-y-2 flex-1">
          {data.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color || '#34D399' }} />
              <span className="text-slate-400 flex-1">{item.label}</span>
              <span className="text-slate-100 font-medium">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LineChart({ data, title, icon }: { data: ChartData[]; title: string; icon: string }) {
  const maxVal = Math.max(...data.map(d => d.value))
  const minVal = Math.min(...data.map(d => d.value))
  const range = maxVal - minVal || 1
  const w = 100, h = 60
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((d.value - minVal) / range) * h * 0.8
    return `${x},${y}`
  }).join(' ')

  return (
    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
      <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
        <i className={`fa-solid ${icon} text-sea-400`} />
        {title}
      </h3>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-28 mb-3">
        <polyline points={points} fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * w
          const y = h - ((d.value - minVal) / range) * h * 0.8
          return <circle key={d.label} cx={x} cy={y} r="2" fill="#34D399" />
        })}
      </svg>
      <div className="flex justify-between text-[10px] text-slate-500">
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
      </div>
    </div>
  )
}

export function Analytics() {
  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-8">
      <div className="mb-8">
        <h1 className="section-header">Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Analisis Performa Proyek</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {analyticsMetrics.map((metric) => (
          <div key={metric.label} className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] text-slate-500 mb-1">{metric.label}</div>
                <div className="text-2xl font-bold text-slate-100 tabular-nums">
                  {metric.value}<span className="text-sm text-slate-500 font-normal ml-0.5">{metric.unit}</span>
                </div>
              </div>
              <div className={`flex items-center gap-1 text-xs ${
                metric.trend === 'up' ? 'text-sea-400' : metric.trend === 'down' ? 'text-red-400' : 'text-slate-500'
              }`}>
                <i className={`fa-solid fa-arrow-${metric.trend === 'up' ? 'up' : metric.trend === 'down' ? 'down' : 'right'}`} />
                <span>{metric.change}{metric.trend === 'stable' ? '' : '%'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart data={chartData.progressTrend} title="Progress Trend" icon="fa-chart-line" />
        <BarChart data={chartData.productivity} title="Productivity by Team" icon="fa-chart-bar" />
        <PieChart data={chartData.budgetUtilization} title="Budget Utilization" icon="fa-chart-pie" />
        <LineChart data={chartData.sCurve} title="S-Curve Progress" icon="fa-chart-line" />
      </div>

      <div className="mt-6 bg-navy-800 border border-navy-700 rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
          <i className="fa-solid fa-anchor text-sea-400" />
          Dock Occupancy
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Dry Dock A', usage: 85, project: 'MV Kota Hidayah', color: 'bg-sea-400' },
            { name: 'Dry Dock B', usage: 0, project: 'Under Maintenance', color: 'bg-red-400' },
            { name: 'Dry Dock C', usage: 60, project: 'MV Samudra Jaya', color: 'bg-ocean-400' },
          ].map((dock) => (
            <div key={dock.name} className="bg-navy-900 rounded-xl p-4 border border-navy-700">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{dock.name}</span>
                <span className={`font-medium ${dock.usage > 0 ? 'text-sea-400' : 'text-slate-500'}`}>{dock.usage}%</span>
              </div>
              <div className="progress-bar h-4">
                <div className={`progress-bar-fill h-full ${dock.color}`} style={{ width: `${dock.usage}%` }} />
              </div>
              <div className="text-xs text-slate-500 mt-2">{dock.project}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}