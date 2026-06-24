import { AppImage } from '../AppImage'
import type { FleetItem } from '../../types/dashboard'

interface FleetListProps {
  items: FleetItem[]
  onViewDetail: (ship: FleetItem) => void
}

function statusColor(status: string) {
  if (status === 'At Port' || status === 'Sea Trials') return 'text-blue-400'
  if (status === 'Maintenance' || status === 'Outfitting') return 'text-orange-400'
  if (status === 'Keel Laying' || status === 'In Construction') return 'text-emerald-400'
  return 'text-emerald-400'
}

function statusBadgeBg(status: string) {
  if (status === 'At Port' || status === 'Sea Trials') return 'bg-blue-900/50 text-blue-300'
  if (status === 'Maintenance' || status === 'Outfitting') return 'bg-orange-900/50 text-orange-300'
  if (status === 'Keel Laying' || status === 'In Construction') return 'bg-emerald-900/50 text-emerald-300'
  return 'bg-emerald-900/50 text-emerald-300'
}

function progressColor(progress: number) {
  if (progress >= 80) return 'bg-emerald-500'
  if (progress >= 40) return 'bg-blue-500'
  return 'bg-orange-500'
}

export function FleetList({ items, onViewDetail }: FleetListProps) {
  return (
    <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-zinc-700 transition-colors duration-300">
      <h3 className="font-semibold mb-4 flex items-center gap-x-2.5">
        <i className="fa-solid fa-ship text-emerald-400" />
        <span>Fleet Status</span>
        <span className="ml-auto text-xs text-zinc-500 font-normal">{items.length} vessels</span>
      </h3>

      <div className="space-y-3">
        {items.map((ship) => (
          <div
            key={ship.name}
            className="fleet-item flex items-center gap-3 bg-zinc-800 rounded-2xl px-4 py-[13px] group cursor-pointer hover:bg-zinc-700/80 hover:scale-[1.01] transition-all duration-300 border border-transparent hover:border-zinc-600"
            onClick={() => onViewDetail(ship)}
          >
            <div className="relative shrink-0">
              <AppImage
                src={ship.imageUrl}
                alt={ship.name}
                rounded="xl"
                className="w-11 h-11"
              />
              <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-zinc-800 ${progressColor(ship.progress) === 'bg-emerald-500' ? 'bg-emerald-500' : progressColor(ship.progress) === 'bg-blue-500' ? 'bg-blue-500' : 'bg-orange-500'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate flex items-center gap-2">
                {ship.name}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${statusBadgeBg(ship.status)}`}>
                  {ship.status}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${progressColor(ship.progress)} rounded-full transition-all duration-500`}
                    style={{ width: `${ship.progress}%` }}
                  />
                </div>
                <span className={`text-xs font-medium ${statusColor(ship.status)}`}>
                  {ship.progress}%
                </span>
              </div>
            </div>
            <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center group-hover:bg-emerald-500/40 transition-colors">
                <i className="fa-solid fa-chevron-right text-emerald-400 text-xs" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}