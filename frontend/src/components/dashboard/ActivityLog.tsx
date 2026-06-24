import type { ActivityItem } from '../../types/dashboard'

interface ActivityLogProps {
  items: ActivityItem[]
}

export function ActivityLog({ items }: ActivityLogProps) {
  return (
    <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          Live Activity Log
          <span className="px-2.5 py-0.5 text-xs font-medium bg-emerald-900 text-emerald-400 rounded-full">
            LIVE
          </span>
        </h3>
      </div>

      <div className="space-y-[15px] text-sm max-h-[190px] overflow-y-auto pr-1">
        {items.map((act, index) => (
          <div key={`${act.time}-${act.action}-${index}`} className="flex gap-x-4 activity-item">
            <div className="font-mono text-xs text-zinc-500 w-11 flex-shrink-0 pt-0.5">
              {act.time}
            </div>
            <div>
              <div className="font-medium">{act.action}</div>
              <div className="text-xs text-zinc-400">{act.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
