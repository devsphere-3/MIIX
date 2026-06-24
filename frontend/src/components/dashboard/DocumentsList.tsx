import type { DocumentItem } from '../../types/dashboard'

interface DocumentsListProps {
  items: DocumentItem[]
}

export function DocumentsList({ items }: DocumentsListProps) {
  return (
    <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-zinc-700 transition-all duration-300">
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <i className="fa-solid fa-folder-open text-emerald-400" />
        Doc Workflow
      </h3>
      <div className="space-y-4">
        {items.map((doc) => (
          <div key={doc.name} className="group cursor-default">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="group-hover:text-emerald-400 transition-colors duration-200">{doc.name}</span>
              <span className="text-emerald-400 font-medium">{doc.progress}%</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden group-hover:bg-zinc-700 transition-colors duration-300">
              <div
                className="h-2 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full progress-bar transition-all duration-700 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.4)]"
                style={{ width: `${doc.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}