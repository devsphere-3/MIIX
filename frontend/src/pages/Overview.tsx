import { useState } from 'react'
import { fleet, kpiData, safetyIndicator, constructionDetail } from '../data/dashboard'
import { ShipDetailModal } from '../components/dashboard/ShipDetailModal'
import { WDRModal } from '../components/dashboard/WDRModal'
import type { FleetItem } from '../types/dashboard'
import type { WDRRecord } from '../types/dashboard'

const insights = [
  {
    type: 'positive',
    icon: 'fa-arrow-up',
    message: 'Productivity increased by 12% this week. Hull Assembly team is ahead of schedule.',
  },
  {
    type: 'warning',
    icon: 'fa-exclamation-triangle',
    message: 'Painting materials delivery delayed by 2 days. Estimated impact on Painting stage.',
  },
  {
    type: 'info',
    icon: 'fa-shield-alt',
    message: '128 days without Lost Time Injury. Safety compliance maintained at 96%.',
  },
]

const milestones = [
  { label: 'Hull Completion', date: '30 Jun 2026', progress: 68, status: 'on-track' },
  { label: 'Machinery Installation', date: '15 Aug 2026', progress: 35, status: 'on-track' },
  { label: 'Sea Trial', date: '01 Oct 2026', progress: 10, status: 'at-risk' },
  { label: 'Delivery Date', date: '15 Nov 2026', progress: 0, status: 'on-track' },
]

const latestUpdates = [
  { time: '14:22', action: 'WDR Submitted', detail: 'Chief Officer - Andi', urgent: false },
  { time: '13:45', action: 'Welding Inspection Passed', detail: 'Block B3 - QC Inspector', urgent: false },
  { time: '13:10', action: 'Material Delay Alert', detail: 'Paint shipment delayed 2 days', urgent: true },
  { time: '12:55', action: 'Quality Check Completed', detail: 'Hull section A-12 approved', urgent: false },
  { time: '11:30', action: 'Safety Briefing Done', detail: 'Toolbox meeting - all crews', urgent: false },
]

const projectReadiness = [
  { label: 'Ready', count: 4 },
  { label: 'In Review', count: 3 },
  { label: 'Pending', count: 5 },
  { label: 'Completed', count: 8 },
]

export function Overview() {
  const [showShipDetail, setShowShipDetail] = useState<FleetItem | null>(null)
  const [showWDR, setShowWDR] = useState(false)
  const activeVessel = fleet[0]
  const topVessels = fleet.slice(0, 3)

  function handleWDRSubmit(_record: WDRRecord) {
    setShowWDR(false)
  }

  const projectStatus = kpiData.averageCompletion >= 70 ? 'On Schedule' : kpiData.averageCompletion >= 40 ? 'Ahead of Schedule' : 'Delayed'
  const statusColor = projectStatus === 'On Schedule' ? 'text-sea-400' : projectStatus === 'Ahead of Schedule' ? 'text-ocean-400' : 'text-red-400'

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-8">
      {/* Primary KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-2">Progress</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-sea-400 tabular-nums">{kpiData.averageCompletion}%</span>
          </div>
          <div className="progress-bar mt-3">
            <div className="progress-bar-fill bg-sea-400" style={{ width: `${kpiData.averageCompletion}%` }} />
          </div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-2">Active Workers</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-ocean-400 tabular-nums">{kpiData.totalWorkers}</span>
          </div>
          <div className="text-xs text-slate-500 mt-3">
            <span className="text-sea-400">142</span> on site · <span className="text-amber-400">10</span> on leave
          </div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-2">Safety</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-sea-400 tabular-nums">{safetyIndicator.safetyComplianceScore}%</span>
          </div>
          <div className="text-xs text-slate-500 mt-3">
            <span className="text-sea-400">{safetyIndicator.daysWithoutAccident} days</span> without accident
          </div>
        </div>
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-2">Remaining Tasks</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-amber-400 tabular-nums">{constructionDetail.remainingTasks}</span>
          </div>
          <div className="text-xs text-slate-500 mt-3">
            <span className="text-slate-400">{constructionDetail.workersAssigned} workers</span> assigned
          </div>
        </div>
      </div>

      {/* Hero + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-7 bg-navy-800 border border-navy-700 rounded-2xl p-7">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Active Construction</div>
              <h2 className="text-2xl font-bold text-slate-100 tracking-tight">{activeVessel.name}</h2>
              <p className="text-slate-400 text-sm mt-1">{activeVessel.construction.shipyard} · {activeVessel.vesselType}</p>
            </div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-sea-400/30 ${statusColor}`}>
              <div className={`w-2 h-2 rounded-full ${projectStatus === 'On Schedule' ? 'bg-sea-400 pulse-dot' : projectStatus === 'Ahead of Schedule' ? 'bg-ocean-400' : 'bg-red-400'}`} />
              {projectStatus}
            </div>
          </div>

          <div className="bg-navy-900 rounded-xl p-5 mb-4 border border-navy-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              <div>
                <div className="text-xs text-slate-500 mb-1">Phase</div>
                <div className="text-sm font-semibold text-sea-400">{constructionDetail.currentStage}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Progress</div>
                <div className="text-xl font-bold text-slate-100 tabular-nums">{activeVessel.progress}%</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Workforce</div>
                <div className="text-sm font-semibold text-ocean-400">{constructionDetail.workersAssigned} workers</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Est. Completion</div>
                <div className="text-sm font-semibold text-amber-400">{constructionDetail.estimatedCompletion}</div>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Overall Progress</span>
              <span className="text-sea-400 font-semibold">{activeVessel.progress}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill bg-sea-400" style={{ width: `${activeVessel.progress}%` }} />
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-navy-700 mt-5 pt-5 border-t border-navy-700">
            <div className="text-center">
              <div className="text-lg font-bold text-slate-100 tabular-nums">{activeVessel.crew.total}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">Crew</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-100 tabular-nums">{activeVessel.construction.stageProgress}%</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">Stage Done</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-100 tabular-nums">{activeVessel.construction.keelLaying}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">Keel Laying</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-navy-800 border border-navy-700 rounded-2xl p-7">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-2 h-2 bg-sea-400 rounded-full pulse-dot" />
            <h3 className="text-sm font-semibold text-slate-100">Today's Insight</h3>
            <span className="text-[10px] text-slate-500 ml-auto">Auto-generated</span>
          </div>
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div key={i} className="bg-navy-900 border border-navy-700 rounded-xl p-4 flex gap-3 items-start">
                <div className={`w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 border border-navy-700 ${insight.type === 'warning' ? 'text-amber-400' : 'text-sea-400'}`}>
                  <i className={`fa-solid ${insight.icon} text-sm`} />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{insight.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-4 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-regular fa-clipboard text-sea-400" />
            Project Readiness
          </h3>
          <div className="space-y-4">
            {projectReadiness.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${
                  item.label === 'Ready' ? 'bg-sea-400' :
                  item.label === 'In Review' ? 'bg-ocean-400' :
                  item.label === 'Pending' ? 'bg-amber-400' : 'bg-slate-500'
                }`} />
                <span className="text-sm text-slate-400 flex-1">{item.label}</span>
                <span className="text-lg font-bold text-slate-100 tabular-nums">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-navy-700">
            <div className="flex justify-between text-xs text-slate-500 mb-2">
              <span>Overall Readiness</span>
              <span className="text-sea-400 font-semibold">72%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill bg-sea-400" style={{ width: '72%' }} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <i className="fa-regular fa-bell text-sea-400" />
              Latest Updates
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowWDR(true)}
                className="px-3 py-1.5 bg-sea-500/10 hover:bg-sea-500/20 border border-sea-500/20 rounded-xl text-[10px] text-sea-400 font-medium transition-all inline-flex items-center gap-1.5"
              >
                <i className="fa-solid fa-file-lines text-[9px]" /> WDR
              </button>
              <span className="text-[10px] text-slate-500">Today</span>
            </div>
          </div>
          <div className="space-y-3.5">
            {latestUpdates.map((update, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${update.urgent ? 'bg-red-400 pulse-dot' : 'bg-navy-600'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium ${update.urgent ? 'text-red-400' : 'text-slate-100'}`}>
                      {update.action}
                    </span>
                    <span className="text-[10px] text-slate-500 ml-auto">{update.time}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{update.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-navy-800 border border-navy-700 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-slate-100 mb-5 flex items-center gap-2">
            <i className="fa-regular fa-flag text-sea-400" />
            Upcoming Milestones
          </h3>
          <div className="space-y-4">
            {milestones.map((ms, i) => {
              const cfg = ms.status === 'on-track' ? { color: 'text-sea-400', dot: 'bg-sea-400' } : { color: 'text-red-400', dot: 'bg-red-400' }
              return (
                <div key={i} className="relative pl-5 pb-4 border-l border-navy-700 last:pb-0 last:border-transparent">
                  <div className={`absolute -left-[4px] top-0 w-2 h-2 rounded-full ${cfg.dot}`} />
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-100">{ms.label}</span>
                    <span className={`text-[10px] font-medium ${cfg.color}`}>{ms.status === 'on-track' ? 'On Track' : 'At Risk'}</span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">{ms.date}</div>
                  <div className="progress-bar">
                    <div className={`progress-bar-fill ${cfg.dot}`} style={{ width: `${ms.progress}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Active Projects */}
      <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-ship text-sea-400" />
            Active Projects
          </h3>
          <span className="text-xs text-slate-500">{fleet.length} total projects</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topVessels.map((ship) => {
            const barColor = ship.progress >= 80 ? 'bg-sea-400' : ship.progress >= 40 ? 'bg-ocean-400' : 'bg-amber-400'
            const textColor = ship.progress >= 80 ? 'text-sea-400' : ship.progress >= 40 ? 'text-ocean-400' : 'text-amber-400'

            return (
              <button
                key={ship.name}
                type="button"
                onClick={() => setShowShipDetail(ship)}
                className="bg-navy-900 border border-navy-700 rounded-xl p-5 hover:border-navy-600 transition-all duration-200 text-left group w-full"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-sm font-semibold text-slate-100 group-hover:text-sea-400 transition-colors">{ship.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{ship.vesselType}</div>
                  </div>
                  <div className="status-badge border-sea-400/30 text-sea-400 bg-sea-400/10">
                    <div className="status-dot bg-sea-400" />
                    {ship.status}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-500">Progress</span>
                  <span className={`font-semibold ${textColor}`}>{ship.progress}%</span>
                  <div className="flex-1 progress-bar">
                    <div className={`progress-bar-fill ${barColor}`} style={{ width: `${ship.progress}%` }} />
                  </div>
                </div>
                <div className="mt-3 text-[10px] text-slate-600">
                  {ship.construction.shipyard} · {ship.construction.currentStage}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {showShipDetail && (
        <ShipDetailModal ship={showShipDetail} onClose={() => setShowShipDetail(null)} />
      )}

      {showWDR && (
        <WDRModal onClose={() => setShowWDR(false)} onSubmit={handleWDRSubmit} />
      )}
    </div>
  )
}