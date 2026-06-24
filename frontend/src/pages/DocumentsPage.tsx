import { useState, useMemo } from 'react'
import { projectDocuments as initialDocs } from '../data/dashboard'
import type { ProjectDocument } from '../types/dashboard'
import { useAuth } from '../context/AuthContext'
import { DocumentReviewModal } from '../components/documents/DocumentReviewModal'

type CategoryFilter = 'all' | 'engineering' | 'project' | 'compliance'
type StatusFilter = 'all' | 'approved' | 'pending' | 'rejected'

const categoryIcons: Record<string, string> = {
  engineering: 'fa-drafting-compass',
  project: 'fa-file-invoice',
  compliance: 'fa-shield-alt',
}

const statusConfig = {
  approved: { label: 'Approved', badge: 'text-sea-400 bg-sea-400/10 border-sea-400/30', dot: 'bg-sea-400', icon: 'fa-check-circle' },
  pending:  { label: 'Pending',  badge: 'text-amber-400 bg-amber-400/10 border-amber-400/30', dot: 'bg-amber-400', icon: 'fa-clock' },
  rejected: { label: 'Rejected', badge: 'text-red-400 bg-red-400/10 border-red-400/30', dot: 'bg-red-400', icon: 'fa-times-circle' },
}

const catColors: Record<string, string> = {
  engineering: 'text-ocean-400 bg-ocean-400/10 border-ocean-400/30',
  project:     'text-sea-400 bg-sea-400/10 border-sea-400/30',
  compliance:  'text-amber-400 bg-amber-400/10 border-amber-400/30',
}

export function DocumentsPage() {
  const { user } = useAuth()
  const [docs, setDocs] = useState<ProjectDocument[]>(initialDocs)
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [vesselFilter, setVesselFilter] = useState('all')
  const [selectedDoc, setSelectedDoc] = useState<ProjectDocument | null>(null)

  const isOfficeOrAdmin = user?.role === 'office' || user?.role === 'admin'

  const vessels = useMemo(() => {
    const vs = Array.from(new Set(docs.map(d => d.vessel))).sort()
    return ['all', ...vs]
  }, [docs])

  const filtered = useMemo(() => docs.filter(doc => {
    if (catFilter !== 'all' && doc.category !== catFilter) return false
    if (statusFilter !== 'all' && doc.approvalStatus !== statusFilter) return false
    if (vesselFilter !== 'all' && doc.vessel !== vesselFilter) return false
    if (searchQuery && !doc.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !doc.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !doc.responsiblePerson.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  }), [docs, catFilter, statusFilter, vesselFilter, searchQuery])

  const counts = useMemo(() => ({
    all: docs.length,
    engineering: docs.filter(d => d.category === 'engineering').length,
    project: docs.filter(d => d.category === 'project').length,
    compliance: docs.filter(d => d.category === 'compliance').length,
    approved: docs.filter(d => d.approvalStatus === 'approved').length,
    pending: docs.filter(d => d.approvalStatus === 'pending').length,
    rejected: docs.filter(d => d.approvalStatus === 'rejected').length,
  }), [docs])

  function handleUpdate(updated: ProjectDocument) {
    setDocs(prev => prev.map(d => d.id === updated.id ? updated : d))
    setSelectedDoc(updated)
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-8 fade-in">

      {/* ── Page Header ─────────────────────────────────── */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="section-header">Documents</h1>
          <p className="text-slate-400 text-sm mt-1">Digital Repository Dokumen Proyek · {docs.length} total documents</p>
        </div>
        {/* Summary badges */}
        <div className="hidden md:flex items-center gap-2">
          {(['approved', 'pending', 'rejected'] as const).map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(prev => prev === s ? 'all' : s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                statusFilter === s ? statusConfig[s].badge : 'bg-navy-800 border-navy-700 text-slate-400 hover:border-navy-600'
              }`}
            >
              <i className={`fa-solid ${statusConfig[s].icon} text-[10px]`} />
              {counts[s]} {statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Filters Row ─────────────────────────────────── */}
      <div className="flex flex-wrap gap-3 mb-6 items-center">
        {/* Category tabs */}
        <div className="flex gap-1 bg-navy-800 border border-navy-700 rounded-xl p-1">
          {(['all', 'engineering', 'project', 'compliance'] as const).map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize flex items-center gap-1.5 ${
                catFilter === cat
                  ? 'bg-sea-400/10 border border-sea-400/30 text-sea-400'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              {cat !== 'all' && <i className={`fa-solid ${categoryIcons[cat]} text-[10px]`} />}
              {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              <span className="opacity-60">({cat === 'all' ? counts.all : counts[cat as keyof typeof counts]})</span>
            </button>
          ))}
        </div>

        {/* Vessel filter */}
        <select
          value={vesselFilter}
          onChange={e => setVesselFilter(e.target.value)}
          className="bg-navy-800 border border-navy-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-sea-400/50 transition-all"
        >
          {vessels.map(v => (
            <option key={v} value={v}>{v === 'all' ? 'All Vessels' : v}</option>
          ))}
        </select>

        {/* Search */}
        <div className="ml-auto relative">
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-56 bg-navy-800 border border-navy-700 rounded-lg px-4 py-2 pl-9 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sea-400/50 transition-all"
          />
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          {searchQuery && (
            <button type="button" onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
              <i className="fa-solid fa-times text-xs" />
            </button>
          )}
        </div>
      </div>

      {/* ── Table ───────────────────────────────────────── */}
      <div className="bg-navy-800 border border-navy-700 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="table-header">Document</th>
                <th className="table-header">Vessel</th>
                <th className="table-header">Uploaded</th>
                <th className="table-header">Progress</th>
                <th className="table-header">Status</th>
                <th className="table-header">Responsible</th>
                <th className="table-header">Comments</th>
                <th className="table-header"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc) => {
                const st = statusConfig[doc.approvalStatus]
                return (
                  <tr
                    key={doc.id}
                    className="table-row cursor-pointer hover:bg-navy-700/30 transition-colors row-enter"
                    onClick={() => setSelectedDoc(doc)}
                  >
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${catColors[doc.category]}`}>
                          <i className={`fa-solid ${categoryIcons[doc.category]} text-xs`} />
                        </div>
                        <div>
                          <p className="font-medium text-slate-100 leading-tight">{doc.name}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{doc.subCategory}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-cell text-slate-400 text-xs whitespace-nowrap">{doc.vessel}</td>
                    <td className="table-cell text-slate-400 text-xs whitespace-nowrap">{doc.uploadDate}</td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2 min-w-[80px]">
                        <div className="flex-1 progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${doc.progress}%`,
                              background: doc.progress === 100 ? '#34D399' : doc.progress >= 50 ? '#38BDF8' : '#F59E0B',
                            }}
                          />
                        </div>
                        <span className="text-xs text-slate-400 w-8 text-right">{doc.progress}%</span>
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className={`status-badge ${st.badge} flex items-center gap-1.5 w-fit`}>
                        <div className={`status-dot ${st.dot}`} />
                        {st.label}
                      </span>
                    </td>
                    <td className="table-cell text-slate-400 text-xs whitespace-nowrap">{doc.responsiblePerson}</td>
                    <td className="table-cell">
                      {doc.comments.length > 0 ? (
                        <span className="flex items-center gap-1 text-xs text-slate-400">
                          <i className="fa-regular fa-comment text-ocean-400" />
                          {doc.comments.length}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-600">—</span>
                      )}
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center gap-1">
                        {isOfficeOrAdmin && doc.approvalStatus === 'pending' && (
                          <span className="text-[10px] bg-amber-400/10 text-amber-400 border border-amber-400/20 px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                            Needs Review
                          </span>
                        )}
                        {isOfficeOrAdmin && doc.approvalStatus === 'rejected' && (
                          <span className="text-[10px] bg-red-400/10 text-red-400 border border-red-400/20 px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                            Rework
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={e => { e.stopPropagation(); setSelectedDoc(doc) }}
                          className="w-7 h-7 rounded-lg bg-navy-700 hover:bg-navy-600 flex items-center justify-center text-slate-400 hover:text-sea-400 transition-all"
                        >
                          <i className="fa-solid fa-arrow-right text-xs" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <i className="fa-regular fa-folder-open text-4xl mb-3 block" />
            <p className="text-sm">No documents match the current filters</p>
            <button type="button" onClick={() => { setCatFilter('all'); setStatusFilter('all'); setSearchQuery(''); setVesselFilter('all') }} className="mt-3 text-xs text-sea-400 hover:underline">
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Result count */}
      {filtered.length > 0 && (
        <p className="text-xs text-slate-500 mt-3">
          Showing {filtered.length} of {docs.length} documents
        </p>
      )}

      {/* ── Modal ───────────────────────────────────────── */}
      {selectedDoc && (
        <DocumentReviewModal
          document={selectedDoc}
          onClose={() => setSelectedDoc(null)}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  )
}
