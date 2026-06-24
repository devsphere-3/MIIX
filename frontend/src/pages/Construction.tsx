import { useState } from 'react'
import { constructionDetails } from '../data/dashboard'
import type { ConstructionDetail } from '../types/dashboard'

const stageStatusColor: Record<string, string> = {
  completed: 'bg-sea-400',
  'in-progress': 'bg-ocean-400',
  pending: 'bg-navy-700',
}

const stageIcon: Record<string, string> = {
  completed: 'fa-check-circle text-sea-400',
  'in-progress': 'fa-spinner fa-spin text-ocean-400',
  pending: 'fa-clock text-slate-500',
}

const materialsPerVessel: Record<string, { steel: string; paint: string; cable: string; pipe: string }> = {
  'MV Kota Hidayah': { steel: '12,400 Tons', paint: '8,500 Liters', cable: '15,200 Meters', pipe: '3,800 Meters' },
  'MV Pelita Suarantara': { steel: '18,600 Tons', paint: '12,200 Liters', cable: '22,500 Meters', pipe: '5,600 Meters' },
  'MV Samudra Jaya': { steel: '3,200 Tons', paint: '1,800 Liters', cable: '4,100 Meters', pipe: '1,200 Meters' },
  'MV Dahai Express': { steel: '6,800 Tons', paint: '4,500 Liters', cable: '8,300 Meters', pipe: '2,100 Meters' },
}

export function Construction() {
  const [selectedVessel, setSelectedVessel] = useState('MV Kota Hidayah')
  const detail: ConstructionDetail = constructionDetails[selectedVessel] || constructionDetails['MV Kota Hidayah']
  const { vessel, currentProgress, currentStage, workersAssigned, remainingTasks, estimatedCompletion, stages } = detail
  const materials = materialsPerVessel[selectedVessel] || materialsPerVessel['MV Kota Hidayah']

  const vesselSelectorData = [
    { name: 'MV Kota Hidayah', progress: 68, color: 'bg-sea-400' },
    { name: 'MV Pelita Suarantara', progress: 92, color: 'bg-sea-400' },
    { name: 'MV Samudra Jaya', progress: 15, color: 'bg-amber-400' },
    { name: 'MV Dahai Express', progress: 45, color: 'bg-ocean-400' },
  ]

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="section-header">Construction</h1>
          <p className="text-slate-400 text-sm mt-1">Konstruksi & Reparasi Kapal</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {vesselSelectorData.map((vs) => (
            <button
              key={vs.name}
              type="button"
              onClick={() => setSelectedVessel(vs.name)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 border flex items-center gap-2 ${
                selectedVessel === vs.name
                  ? 'bg-sea-400/10 border-sea-400/30 text-sea-400'
                  : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${vs.color}`} />
              {vs.name}
              <span className="opacity-70">({vs.progress}%)</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <InfoItem label="Vessel Name" value={vessel.name} color="text-sea-400" />
          <InfoItem label="Owner" value={vessel.owner} />
          <InfoItem label="Vessel Type" value={vessel.type} />
          <InfoItem label="Dry Dock" value={vessel.dryDock} color="text-ocean-400" />
          <InfoItem label="Start Date" value={vessel.startDate} />
          <InfoItem label="Est. Completion" value={vessel.estimatedCompletion} color="text-amber-400" />
          <InfoItem label="Workers" value={`${workersAssigned}`} color="text-ocean-400" />
          <InfoItem label="Remaining Tasks" value={`${remainingTasks}`} color="text-amber-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                <i className="fa-solid fa-ruler-combined text-sea-400" />
                Construction Progress
              </h3>
              <div className="text-right">
                <div className="text-2xl font-bold text-sea-400 tabular-nums">{currentProgress}%</div>
                <div className="text-[10px] text-slate-500">Overall</div>
              </div>
            </div>
            <div className="progress-bar h-3">
              <div className="progress-bar-fill bg-sea-400 h-full" style={{ width: `${currentProgress}%` }} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <MetricBox label="Progress" value={`${currentProgress}%`} color="text-sea-400" />
              <MetricBox label="Stage" value={currentStage} color="text-ocean-400" size="sm" />
              <MetricBox label="Workers" value={`${workersAssigned}`} color="text-amber-400" />
              <MetricBox label="Est. Completion" value={estimatedCompletion} color="text-ocean-400" size="sm" />
            </div>
          </div>

          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <h3 className="text-base font-semibold text-slate-100 mb-5 flex items-center gap-2">
              <i className="fa-solid fa-list-check text-sea-400" />
              Construction Stages
            </h3>
            <div className="space-y-4">
              {stages.map((stage) => (
                <div key={stage.name} className="flex items-center gap-3">
                  <i className={`fa-solid ${stageIcon[stage.status] || 'fa-clock text-slate-500'} text-sm w-4`} />
                  <span className="text-sm text-slate-300 flex-1">{stage.name}</span>
                  <span className="text-xs text-slate-500 w-8 text-right">{stage.progress}%</span>
                  <div className="w-28 progress-bar">
                    <div className={`progress-bar-fill ${stageStatusColor[stage.status] || 'bg-navy-700'}`} style={{ width: `${stage.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <i className="fa-regular fa-circle-info text-sea-400" />
              Project Information
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Vessel', value: vessel.name, color: 'text-sea-400' },
                { label: 'Owner', value: vessel.owner },
                { label: 'Type', value: vessel.type },
                { label: 'Dry Dock', value: vessel.dryDock, color: 'text-ocean-400' },
                { label: 'Workers', value: `${workersAssigned}`, color: 'text-amber-400' },
                { label: 'Remaining', value: `${remainingTasks} tasks`, color: 'text-amber-400' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-navy-700 last:border-0">
                  <span className="text-sm text-slate-500">{item.label}</span>
                  <span className={`text-sm font-medium ${item.color || 'text-slate-300'}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6">
            <h3 className="text-base font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-cubes text-sea-400" />
              Materials Summary
            </h3>
            <div className="space-y-2">
              <MaterialRow label="Steel Used" value={materials.steel} color="text-sea-400" />
              <MaterialRow label="Paint Used" value={materials.paint} color="text-ocean-400" />
              <MaterialRow label="Cable Used" value={materials.cable} color="text-amber-400" />
              <MaterialRow label="Pipe Used" value={materials.pipe} color="text-red-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoItem({ label, value, color = 'text-slate-100' }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className={`text-base font-semibold ${color}`}>{value}</div>
    </div>
  )
}

function MetricBox({ label, value, color, size }: { label: string; value: string; color: string; size?: string }) {
  return (
    <div className="bg-navy-900 rounded-xl p-4 text-center border border-navy-700">
      <div className={`font-bold ${size === 'sm' ? 'text-sm' : 'text-xl'} ${color}`}>{value}</div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  )
}

function MaterialRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-navy-900 rounded-lg p-3 border border-navy-700">
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`text-base font-bold ${color}`}>{value}</div>
    </div>
  )
}