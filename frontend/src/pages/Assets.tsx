import { useState } from 'react'
import { assetList } from '../data/dashboard'
import type { AssetCategory, AssetStatus } from '../types/dashboard'

const statusColors: Record<AssetStatus, string> = {
  'Operational': 'text-sea-400 bg-sea-400/10 border-sea-400/30',
  'Under Maintenance': 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  'Out of Service': 'text-red-400 bg-red-400/10 border-red-400/30',
  'On Standby': 'text-ocean-400 bg-ocean-400/10 border-ocean-400/30',
}

const categoryIcons: Record<AssetCategory, string> = {
  'Dock Facilities': 'fa-anchor',
  'Cranes': 'fa-truck-pickup',
  'Forklifts': 'fa-truck',
  'Welding Machines': 'fa-fire',
  'Air Compressors': 'fa-wind',
  'Inspection Equipment': 'fa-search',
}

const categories: AssetCategory[] = ['Dock Facilities', 'Cranes', 'Forklifts', 'Welding Machines', 'Air Compressors', 'Inspection Equipment']

export function Assets() {
  const [filterCategory, setFilterCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAssets = assetList.filter((asset) => {
    if (filterCategory !== 'all' && asset.category !== filterCategory) return false
    if (searchQuery && !asset.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-8">
      <div className="mb-8">
        <h1 className="section-header">Assets</h1>
        <p className="text-slate-400 text-sm mt-1">Monitoring Peralatan & Fasilitas</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <button
          type="button"
          onClick={() => setFilterCategory('all')}
          className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all border flex items-center gap-2 ${
            filterCategory === 'all'
              ? 'bg-sea-400/10 border-sea-400/30 text-sea-400'
              : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
          }`}
        >
          <i className="fa-solid fa-boxes text-xs" />
          All ({assetList.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all border flex items-center gap-2 ${
              filterCategory === cat
                ? 'bg-sea-400/10 border-sea-400/30 text-sea-400'
                : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600 hover:text-slate-300'
            }`}
          >
            <i className={`fa-solid ${categoryIcons[cat]} text-xs`} />
            {cat}
            <span className="opacity-70">({assetList.filter(a => a.category === cat).length})</span>
          </button>
        ))}
        <div className="ml-auto relative">
          <input type="text" placeholder="Search assets..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-56 bg-navy-800 border border-navy-700 rounded-lg px-4 py-2 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sea-400/50 transition-all" />
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAssets.map((asset) => (
          <div key={asset.id} className="bg-navy-800 border border-navy-700 rounded-xl p-5 hover:border-navy-600 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-navy-900 flex items-center justify-center border border-navy-700 text-ocean-400">
                <i className={`fa-solid ${categoryIcons[asset.category]} text-sm`} />
              </div>
              <span className={`status-badge ${statusColors[asset.status]}`}>
                <div className={`status-dot ${
                  asset.status === 'Operational' ? 'bg-sea-400' :
                  asset.status === 'Under Maintenance' ? 'bg-amber-400' :
                  asset.status === 'Out of Service' ? 'bg-red-400' : 'bg-ocean-400'
                }`} />
                {asset.status}
              </span>
            </div>
            <div className="text-sm font-medium text-slate-100 mb-1">{asset.name}</div>
            <div className="text-xs text-slate-500 mb-4">{asset.category}</div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Utilization</span>
                <span className="text-sea-400 font-medium">{asset.utilizationRate}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill bg-sea-400" style={{ width: `${asset.utilizationRate}%` }} />
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-500">Maintenance</span>
                <span className="text-slate-400">{asset.maintenanceSchedule}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Project</span>
                <span className="text-slate-400">{asset.assignedProject}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}