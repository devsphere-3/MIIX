import type { FleetItem } from '../../types/dashboard'
import { AppImage } from '../AppImage'

interface ShipDetailModalProps {
  ship: FleetItem
  onClose: () => void
}

export function ShipDetailModal({ ship, onClose }: ShipDetailModalProps) {
  return (
    <div
      className="fixed inset-0 bg-navy-950/80 flex items-center justify-center z-[150] backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-navy-800 rounded-2xl w-[95%] max-w-4xl max-h-[90vh] overflow-y-auto border border-navy-700 m-4">
        {/* Header Image */}
        <div className="relative h-56 rounded-t-2xl overflow-hidden">
          <AppImage
            src={ship.imageUrl}
            alt={ship.name}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-800 via-navy-950/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-10 h-10 bg-navy-900/60 hover:bg-navy-900/80 rounded-full flex items-center justify-center transition-all border border-navy-700"
          >
            <i className="fa-solid fa-xmark text-slate-400 text-xl" />
          </button>
          <div className="absolute bottom-5 left-7">
            <div className="text-slate-100 text-3xl font-bold tracking-tight">{ship.name}</div>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sea-400 text-sm">{ship.status}</span>
              <span className="text-slate-500 text-sm">|</span>
              <span className="text-slate-300 text-sm">{ship.vesselType}</span>
              <span className="text-slate-500 text-sm">|</span>
              <span className="text-slate-300 text-sm">{ship.construction.shipyard}</span>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Construction Progress */}
          <div>
            <h4 className="text-lg font-semibold mb-3 flex items-center gap-2 text-slate-100">
              <i className="fa-solid fa-ruler-combined text-sea-400" />
              Construction Progress
            </h4>
            <div className="bg-navy-900 rounded-xl p-5 border border-navy-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-400 text-sm">{ship.construction.currentStage}</span>
                <span className="text-sea-400 font-bold text-lg">{ship.construction.stageProgress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill bg-sea-400" style={{ width: `${ship.construction.stageProgress}%` }} />
              </div>
            </div>
          </div>

          {/* Two Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Material Specifications */}
            <div className="bg-navy-900 rounded-xl p-5 border border-navy-700">
              <h4 className="font-semibold mb-4 flex items-center gap-2 text-slate-100">
                <i className="fa-solid fa-cubes text-ocean-400" />
                Material Specifications
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Hull</span>
                  <span className="text-right max-w-[60%] text-slate-300">{ship.material.hull}</span>
                </div>
                <div className="h-px bg-navy-700" />
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Deck</span>
                  <span className="text-right max-w-[60%] text-slate-300">{ship.material.deck}</span>
                </div>
                <div className="h-px bg-navy-700" />
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Machinery</span>
                  <span className="text-right max-w-[60%] text-slate-300">{ship.material.machinery}</span>
                </div>
                <div className="h-px bg-navy-700" />
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Capacity</span>
                  <span className="text-right font-medium text-sea-400">{ship.material.capacity}</span>
                </div>
              </div>
            </div>

            {/* Crew Composition */}
            <div className="bg-navy-900 rounded-xl p-5 border border-navy-700">
              <h4 className="font-semibold mb-4 flex items-center gap-2 text-slate-100">
                <i className="fa-solid fa-users text-sea-400" />
                Crew Composition
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-navy-800/50 rounded-xl p-3 text-center border border-navy-700">
                  <div className="text-2xl font-bold text-slate-100">{ship.crew.officers}</div>
                  <div className="text-xs text-slate-500 mt-1">Officers</div>
                </div>
                <div className="bg-navy-800/50 rounded-xl p-3 text-center border border-navy-700">
                  <div className="text-2xl font-bold text-ocean-400">{ship.crew.engineers}</div>
                  <div className="text-xs text-slate-500 mt-1">Engineers</div>
                </div>
                <div className="bg-navy-800/50 rounded-xl p-3 text-center border border-navy-700">
                  <div className="text-2xl font-bold text-sea-400">{ship.crew.crew}</div>
                  <div className="text-xs text-slate-500 mt-1">Crew</div>
                </div>
                <div className="bg-navy-800/50 rounded-xl p-3 text-center border border-navy-700">
                  <div className="text-2xl font-bold text-amber-400">{ship.crew.total}</div>
                  <div className="text-xs text-slate-500 mt-1">Total</div>
                </div>
              </div>
            </div>
          </div>

          {/* Construction Timeline */}
          <div>
            <h4 className="font-semibold mb-4 flex items-center gap-2 text-slate-100">
              <i className="fa-solid fa-timeline text-sea-400" />
              Construction Timeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-navy-900 rounded-xl p-4 border-l-4 border-ocean-400 border border-navy-700">
                <div className="text-xs text-slate-500 mb-1">Keel Laying</div>
                <div className="font-semibold text-ocean-400">{ship.construction.keelLaying}</div>
              </div>
              <div className="bg-navy-900 rounded-xl p-4 border-l-4 border-sea-400 border border-navy-700">
                <div className="text-xs text-slate-500 mb-1">Launched</div>
                <div className="font-semibold text-sea-400">{ship.construction.launched}</div>
              </div>
              <div className="bg-navy-900 rounded-xl p-4 border-l-4 border-amber-400 border border-navy-700">
                <div className="text-xs text-slate-500 mb-1">Delivery</div>
                <div className="font-semibold text-amber-400">{ship.construction.delivery}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}