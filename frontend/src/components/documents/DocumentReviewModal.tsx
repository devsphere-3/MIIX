import { useState, useRef, useEffect } from 'react'
import type { ProjectDocument, DocumentComment } from '../../types/dashboard'
import { useAuth } from '../../context/AuthContext'

interface Props {
  document: ProjectDocument
  onClose: () => void
  onUpdate: (updated: ProjectDocument) => void
}

const PROGRESS_OPTIONS = [0, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 85, 90, 95, 100]

const statusConfig = {
  approved: { label: 'Approved', color: 'text-sea-400', bg: 'bg-sea-400/10 border-sea-400/30', dot: 'bg-sea-400', icon: 'fa-check-circle' },
  pending:  { label: 'Pending',  color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/30', dot: 'bg-amber-400', icon: 'fa-clock' },
  rejected: { label: 'Rejected', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30', dot: 'bg-red-400', icon: 'fa-times-circle' },
}

const categoryConfig: Record<string, { icon: string; color: string }> = {
  engineering: { icon: 'fa-drafting-compass', color: 'text-ocean-400 bg-ocean-400/10 border-ocean-400/30' },
  project:     { icon: 'fa-file-invoice',     color: 'text-sea-400 bg-sea-400/10 border-sea-400/30' },
  compliance:  { icon: 'fa-shield-alt',        color: 'text-amber-400 bg-amber-400/10 border-amber-400/30' },
}

function ReworkSection({ onReject }: {
  onReject: (reason: string, editNote: string) => void
}) {
  const [reason, setReason] = useState('')
  const [editNote, setEditNote] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <div className="bg-red-400/5 border border-red-400/20 rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-2 text-red-400 text-sm font-semibold">
        <i className="fa-solid fa-rotate-left" />
        Request Rework
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">Rejection Reason <span className="text-red-400">*</span></label>
        <textarea
          value={reason}
          onChange={e => setReason(e.target.value)}
          rows={2}
          placeholder="Describe clearly what needs to be corrected..."
          className="w-full bg-navy-900 border border-navy-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-400/50 resize-none"
        />
      </div>
      <div>
        <label className="text-xs text-slate-400 mb-1 block">Specific Edit Instructions (optional)</label>
        <textarea
          value={editNote}
          onChange={e => setEditNote(e.target.value)}
          rows={2}
          placeholder="e.g. 'Revise valve numbering on line SW-CW-201 to match equipment list Rev.4'"
          className="w-full bg-navy-900 border border-navy-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-400/50 resize-none"
        />
      </div>
      {!confirmOpen ? (
        <button
          type="button"
          disabled={!reason.trim()}
          onClick={() => setConfirmOpen(true)}
          className="px-4 py-2 bg-red-400/10 hover:bg-red-400/20 border border-red-400/30 text-red-400 text-xs font-semibold rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <i className="fa-solid fa-rotate-left mr-2" />
          Submit Rejection & Request Rework
        </button>
      ) : (
        <div className="flex items-center gap-3 bg-red-400/10 border border-red-400/30 rounded-lg p-3">
          <span className="text-xs text-red-300 flex-1">Confirm reject and notify crew for rework?</span>
          <button type="button" onClick={() => setConfirmOpen(false)} className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1 rounded">Cancel</button>
          <button
            type="button"
            onClick={() => { onReject(reason, editNote); setConfirmOpen(false) }}
            className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-semibold"
          >
            Confirm Reject
          </button>
        </div>
      )}
    </div>
  )
}

export function DocumentReviewModal({ document: initialDoc, onClose, onUpdate }: Props) {
  const { user } = useAuth()
  const [doc, setDoc] = useState<ProjectDocument>(initialDoc)
  const [commentText, setCommentText] = useState('')
  const [activeTab, setActiveTab] = useState<'details' | 'review' | 'comments'>('details')
  const [progressEdit, setProgressEdit] = useState(doc.progress)
  const [showProgressDrop, setShowProgressDrop] = useState(false)
  const [approveConfirm, setApproveConfirm] = useState(false)
  const commentsEndRef = useRef<HTMLDivElement>(null)

  const isOfficeOrAdmin = user?.role === 'office' || user?.role === 'admin'
  const isCrew = user?.role === 'crew'
  const cfg = statusConfig[doc.approvalStatus]
  const catCfg = categoryConfig[doc.category]
  const now = new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', '')

  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [doc.comments])

  function pushUpdate(patch: Partial<ProjectDocument>) {
    const updated = { ...doc, ...patch }
    setDoc(updated)
    onUpdate(updated)
  }

  function handleAddComment() {
    if (!commentText.trim() || !user) return
    const newComment: DocumentComment = {
      id: `C${Date.now()}`,
      author: user.name,
      role: user.role as 'office' | 'admin' | 'crew',
      text: commentText.trim(),
      createdAt: now,
    }
    pushUpdate({ comments: [...doc.comments, newComment] })
    setCommentText('')
  }

  function handleApprove() {
    if (!user) return
    pushUpdate({
      approvalStatus: 'approved',
      reviewedBy: user.name,
      reviewedAt: now,
      progress: 100,
    })
    setApproveConfirm(false)
  }

  function handleReject(reason: string, editNote: string) {
    if (!user) return
    const rejectComment: DocumentComment = {
      id: `C${Date.now()}`,
      author: user.name,
      role: user.role as 'office' | 'admin' | 'crew',
      text: `❌ REJECTED — ${reason}${editNote ? `\n\n📝 Edit Instructions: ${editNote}` : ''}`,
      createdAt: now,
    }
    pushUpdate({
      approvalStatus: 'rejected',
      reviewedBy: user.name,
      reviewedAt: now,
      comments: [...doc.comments, rejectComment],
    })
    setActiveTab('comments')
  }

  function handleSetProgress(value: number) {
    pushUpdate({ progress: value })
    setProgressEdit(value)
    setShowProgressDrop(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-navy-800 border border-navy-700 rounded-2xl flex flex-col shadow-2xl fade-in overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-navy-700 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center border shrink-0 ${catCfg.color}`}>
              <i className={`fa-solid ${catCfg.icon} text-sm`} />
            </div>
            <div className="min-w-0">
              <h2 className="text-slate-100 font-semibold text-base leading-tight truncate">{doc.name}</h2>
              <p className="text-slate-400 text-xs mt-0.5">{doc.subCategory} · {doc.vessel}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-4">
            <span className={`status-badge ${cfg.bg} ${cfg.color} flex items-center gap-1.5 text-xs`}>
              <i className={`fa-solid ${cfg.icon} text-[10px]`} />
              {cfg.label}
            </span>
            <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg bg-navy-700 hover:bg-navy-600 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-all">
              <i className="fa-solid fa-times text-xs" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4 shrink-0">
          {(['details', 'review', 'comments'] as const).map(tab => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-medium rounded-lg capitalize transition-all ${
                activeTab === tab
                  ? 'bg-sea-400/10 border border-sea-400/30 text-sea-400'
                  : 'text-slate-400 hover:text-slate-300 hover:bg-navy-700'
              }`}
            >
              {tab === 'comments' ? `Comments (${doc.comments.length})` : tab}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">

          {/* ── DETAILS TAB ─────────────────────────────── */}
          {activeTab === 'details' && (
            <div className="space-y-5">
              <p className="text-sm text-slate-300 leading-relaxed">{doc.description}</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Submitted By', value: doc.submittedBy || '—', icon: 'fa-user' },
                  { label: 'Responsible', value: doc.responsiblePerson, icon: 'fa-user-tie' },
                  { label: 'Upload Date', value: doc.uploadDate, icon: 'fa-calendar-plus' },
                  { label: 'Last Revision', value: doc.lastRevision, icon: 'fa-rotate' },
                  { label: 'Reviewed By', value: doc.reviewedBy || 'Not yet reviewed', icon: 'fa-user-check' },
                  { label: 'Reviewed At', value: doc.reviewedAt || '—', icon: 'fa-clock' },
                ].map(item => (
                  <div key={item.label} className="bg-navy-900/60 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                      <i className={`fa-solid ${item.icon} text-[10px]`} />
                      {item.label}
                    </div>
                    <p className="text-sm text-slate-200 font-medium truncate">{item.value}</p>
                  </div>
                ))}
              </div>
              {/* Progress bar */}
              <div className="bg-navy-900/60 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-slate-400 font-medium">Document Progress</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-sea-400">{doc.progress}%</span>
                    {(isOfficeOrAdmin || isCrew) && (
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowProgressDrop(!showProgressDrop)}
                          className="text-xs text-slate-400 hover:text-sea-400 px-2 py-1 rounded border border-navy-700 hover:border-sea-400/30 transition-all flex items-center gap-1"
                        >
                          <i className="fa-solid fa-pen text-[9px]" />
                          Set
                        </button>
                        {showProgressDrop && (
                          <div className="absolute right-0 top-8 z-10 bg-navy-800 border border-navy-700 rounded-xl shadow-xl w-44 p-2 grid grid-cols-3 gap-1">
                            {PROGRESS_OPTIONS.map(v => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => handleSetProgress(v)}
                                className={`text-xs py-1.5 rounded-lg font-medium transition-all ${
                                  progressEdit === v
                                    ? 'bg-sea-400/20 text-sea-400 border border-sea-400/30'
                                    : 'text-slate-400 hover:bg-navy-700 hover:text-slate-200'
                                }`}
                              >
                                {v}%
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${doc.progress}%`,
                      background: doc.progress === 100 ? '#34D399' : doc.progress >= 50 ? '#38BDF8' : '#F59E0B',
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── REVIEW TAB ─────────────────────────────── */}
          {activeTab === 'review' && (
            <div className="space-y-4">
              {!isOfficeOrAdmin ? (
                <div className="text-center py-10 text-slate-500">
                  <i className="fa-solid fa-lock text-3xl mb-3 block" />
                  <p className="text-sm">Only Office / Admin can perform reviews</p>
                  {doc.approvalStatus === 'rejected' && (
                    <div className="mt-4 bg-red-400/5 border border-red-400/20 rounded-xl p-4 text-left">
                      <p className="text-xs text-red-300 font-semibold mb-2">
                        <i className="fa-solid fa-rotate-left mr-2" />
                        Rework Requested
                      </p>
                      {doc.comments.filter(c => c.text.startsWith('❌')).map(c => (
                        <div key={c.id} className="text-xs text-slate-300 whitespace-pre-line">{c.text.replace('❌ REJECTED — ', '')}</div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Current status */}
                  <div className="flex items-center gap-3 p-3 bg-navy-900/60 rounded-xl">
                    <span className="text-xs text-slate-400">Current Status:</span>
                    <span className={`status-badge ${cfg.bg} ${cfg.color} text-xs flex items-center gap-1.5`}>
                      <i className={`fa-solid ${cfg.icon} text-[10px]`} />
                      {cfg.label}
                    </span>
                    {doc.reviewedBy && (
                      <span className="text-xs text-slate-500 ml-auto">by {doc.reviewedBy} · {doc.reviewedAt}</span>
                    )}
                  </div>

                  {/* Approve */}
                  {doc.approvalStatus !== 'approved' && (
                    <div className="bg-sea-400/5 border border-sea-400/20 rounded-xl p-4 space-y-3">
                      <div className="flex items-center gap-2 text-sea-400 text-sm font-semibold">
                        <i className="fa-solid fa-check-circle" />
                        Approve Document
                      </div>
                      <p className="text-xs text-slate-400">
                        Approving marks this document as verified and notifies the submitter. Progress will be set to 100%.
                      </p>
                      {!approveConfirm ? (
                        <button
                          type="button"
                          onClick={() => setApproveConfirm(true)}
                          className="px-4 py-2 bg-sea-400/10 hover:bg-sea-400/20 border border-sea-400/30 text-sea-400 text-xs font-semibold rounded-lg transition-all"
                        >
                          <i className="fa-solid fa-check mr-2" />
                          Approve
                        </button>
                      ) : (
                        <div className="flex items-center gap-3 bg-sea-400/10 border border-sea-400/30 rounded-lg p-3">
                          <span className="text-xs text-sea-300 flex-1">Confirm approval of this document?</span>
                          <button type="button" onClick={() => setApproveConfirm(false)} className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1 rounded">Cancel</button>
                          <button type="button" onClick={handleApprove} className="text-xs bg-sea-400 hover:bg-sea-600 text-navy-950 px-3 py-1 rounded-lg font-bold">
                            Confirm
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Reject / Rework */}
                  {doc.approvalStatus !== 'rejected' && (
                    <ReworkSection onReject={handleReject} />
                  )}

                  {doc.approvalStatus === 'approved' && (
                    <div className="text-center py-6 text-sea-400">
                      <i className="fa-solid fa-circle-check text-3xl mb-2 block" />
                      <p className="text-sm font-medium">Document Approved</p>
                      <p className="text-xs text-slate-400 mt-1">Reviewed by {doc.reviewedBy} · {doc.reviewedAt}</p>
                    </div>
                  )}
                  {doc.approvalStatus === 'rejected' && (
                    <div className="space-y-3">
                      <div className="text-center py-4 text-red-400">
                        <i className="fa-solid fa-rotate-left text-2xl mb-2 block" />
                        <p className="text-sm font-medium">Rework Requested</p>
                        <p className="text-xs text-slate-400 mt-1">Waiting for crew to resubmit</p>
                      </div>
                      <ReworkSection onReject={handleReject} />
                      <button
                        type="button"
                        onClick={() => setApproveConfirm(true)}
                        className="w-full px-4 py-2 bg-sea-400/10 hover:bg-sea-400/20 border border-sea-400/30 text-sea-400 text-xs font-semibold rounded-lg transition-all"
                      >
                        <i className="fa-solid fa-check mr-2" />
                        Mark as Approved Instead
                      </button>
                      {approveConfirm && (
                        <div className="flex items-center gap-3 bg-sea-400/10 border border-sea-400/30 rounded-lg p-3">
                          <span className="text-xs text-sea-300 flex-1">Confirm approval?</span>
                          <button type="button" onClick={() => setApproveConfirm(false)} className="text-xs text-slate-400 px-2 py-1 rounded">Cancel</button>
                          <button type="button" onClick={handleApprove} className="text-xs bg-sea-400 text-navy-950 px-3 py-1 rounded-lg font-bold">Confirm</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ── COMMENTS TAB ─────────────────────────────── */}
          {activeTab === 'comments' && (
            <div className="space-y-4">
              {doc.comments.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <i className="fa-regular fa-comments text-3xl mb-3 block" />
                  <p className="text-sm">No comments yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {doc.comments.map((c) => {
                    const isRejectionComment = c.text.startsWith('❌')
                    const roleColors: Record<string, string> = {
                      admin: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
                      office: 'text-ocean-400 bg-ocean-400/10 border-ocean-400/30',
                      crew: 'text-sea-400 bg-sea-400/10 border-sea-400/30',
                    }
                    return (
                      <div
                        key={c.id}
                        className={`rounded-xl p-4 border ${isRejectionComment ? 'bg-red-400/5 border-red-400/20' : 'bg-navy-900/60 border-navy-700'}`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold capitalize ${roleColors[c.role]}`}>
                            {c.role}
                          </span>
                          <span className="text-sm font-medium text-slate-200">{c.author}</span>
                          <span className="ml-auto text-xs text-slate-500">{c.createdAt}</span>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{c.text}</p>
                      </div>
                    )
                  })}
                  <div ref={commentsEndRef} />
                </div>
              )}

              {/* Add comment */}
              <div className="bg-navy-900/60 border border-navy-700 rounded-xl p-4 space-y-3">
                <p className="text-xs text-slate-400 font-medium">
                  <i className="fa-solid fa-comment-pen mr-2" />
                  Add Comment
                  {isCrew && doc.approvalStatus === 'rejected' && (
                    <span className="ml-2 text-red-300">(Respond to rework request)</span>
                  )}
                </p>
                <textarea
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  rows={3}
                  placeholder={
                    isCrew
                      ? 'Respond to review notes, or provide update on rework...'
                      : 'Add review note or instruction for crew...'
                  }
                  className="w-full bg-navy-800 border border-navy-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sea-400/50 resize-none"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Posting as <span className="text-slate-300 font-medium">{user?.name}</span></span>
                  <button
                    type="button"
                    disabled={!commentText.trim()}
                    onClick={handleAddComment}
                    className="px-4 py-2 bg-sea-400/10 hover:bg-sea-400/20 border border-sea-400/30 text-sea-400 text-xs font-semibold rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <i className="fa-solid fa-paper-plane mr-2" />
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 px-6 py-4 border-t border-navy-700 flex items-center justify-between bg-navy-800/80">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <i className="fa-solid fa-hashtag text-[10px]" />
            <span className="font-mono">{doc.id}</span>
            <span>·</span>
            <span className="capitalize">{doc.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-navy-700 hover:bg-navy-600 border border-navy-600 text-slate-300 text-xs font-medium rounded-lg transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
