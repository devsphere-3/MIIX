import { useState } from 'react'
import { PhotoUploadButton } from '../../components/crew/PhotoUploadButton'
import { PhotoAnnotationEditor } from '../../components/crew/PhotoAnnotationEditor'
import { exportToPDF, exportToExcel, type TaskForExport } from '../../utils/exportReport'

/* ─── Types ─────────────────────────────────────────────── */
interface CrewTask {
  id: string
  title: string
  description: string
  location: string
  date: string
  time: string
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'in-progress' | 'completed'
  assignedBy: string
  notes: string
  photos: string[]          // annotated photo data-URLs
  dimension?: string        // dimensi pekerjaan (e.g. "1200 x 800 mm")
}

interface Vessel {
  id: string
  name: string
  icon: string
  dock: string
  color: string
}

/* ─── Static Data ────────────────────────────────────────── */
const vessels: Vessel[] = [
  { id: 'MKH', name: 'MV Kota Hidayah',  icon: 'fa-ship',   dock: 'Dry Dock A', color: 'sea' },
  { id: 'MHS', name: 'MV Hasanudin',     icon: 'fa-anchor', dock: 'Dry Dock B', color: 'ocean' },
  { id: 'MCD', name: 'MV Cendrawasih',  icon: 'fa-sailboat',dock: 'Slip Way 2', color: 'amber' },
]

const tasksByVessel: Record<string, CrewTask[]> = {
  MKH: [
    { id: 'TSK-001', title: 'Hull Assembly – Section B3 Welding', description: 'Complete welding of hull section B3 following approved WPS', location: 'Dry Dock A', date: '2026-06-21', time: '07:00 – 09:00', priority: 'high', status: 'in-progress', assignedBy: 'Site Supervisor', notes: 'Use welding procedure WPS-003', photos: [], dimension: '2400 × 1200 × 16 mm' },
    { id: 'TSK-002', title: 'Quality Inspection – Welded Joints', description: 'Inspect and document all welded joints on section B3', location: 'QC Station', date: '2026-06-21', time: '09:00 – 11:00', priority: 'high', status: 'pending', assignedBy: 'QC Inspector', notes: 'Bring inspection checklist', photos: [], dimension: '' },
    { id: 'TSK-003', title: 'Safety Briefing & Toolbox Meeting', description: 'Attend mandatory safety briefing before shift start', location: 'Conference Room', date: '2026-06-21', time: '11:00 – 12:00', priority: 'medium', status: 'pending', assignedBy: 'Safety Officer', notes: '', photos: [], dimension: '' },
    { id: 'TSK-004', title: 'Steel Plate Preparation', description: 'Prepare steel plates for section C1 cutting and forming', location: 'Material Yard', date: '2026-06-21', time: '13:00 – 15:00', priority: 'medium', status: 'pending', assignedBy: 'Logistics Team', notes: 'Use crane for plate handling', photos: [], dimension: '3000 × 1500 × 20 mm' },
    { id: 'TSK-005', title: 'Equipment Maintenance Check', description: 'Perform daily maintenance check on welding equipment', location: 'Workshop', date: '2026-06-21', time: '15:00 – 16:00', priority: 'low', status: 'completed', assignedBy: 'Maintenance Team', notes: 'Log all findings', photos: [], dimension: '' },
  ],
  MHS: [
    { id: 'TSK-101', title: 'Pipe Fitting – Engine Room', description: 'Install coolant piping in engine room section 2', location: 'Engine Room', date: '2026-06-21', time: '07:00 – 10:00', priority: 'high', status: 'pending', assignedBy: 'Chief Engineer', notes: '', photos: [], dimension: 'DN200 × 6000 mm' },
    { id: 'TSK-102', title: 'Electrical Wiring – Bridge Deck', description: 'Run navigation light cabling on bridge deck', location: 'Bridge Deck', date: '2026-06-21', time: '10:00 – 13:00', priority: 'medium', status: 'in-progress', assignedBy: 'Electrical Supervisor', notes: 'Check insulation rating', photos: [], dimension: '300 m cable run' },
  ],
  MCD: [
    { id: 'TSK-201', title: 'Deck Coating Application', description: 'Apply anti-slip epoxy coating on main deck', location: 'Main Deck', date: '2026-06-21', time: '06:00 – 10:00', priority: 'high', status: 'pending', assignedBy: 'Painting Contractor', notes: 'Weather must be dry', photos: [], dimension: '480 m²' },
    { id: 'TSK-202', title: 'Mooring Equipment Check', description: 'Inspect mooring winches and bollards', location: 'Forecastle', date: '2026-06-21', time: '13:00 – 14:30', priority: 'medium', status: 'pending', assignedBy: 'Deck Officer', notes: '', photos: [], dimension: '' },
  ],
}

/* ─── Color helpers ──────────────────────────────────────── */
const vesselColorMap: Record<string, string> = {
  sea:   'bg-sea-400/10 border-sea-400/30 text-sea-400',
  ocean: 'bg-ocean-400/10 border-ocean-400/30 text-ocean-400',
  amber: 'bg-amber-400/10 border-amber-400/30 text-amber-400',
}
const vesselRingMap: Record<string, string> = {
  sea:   'ring-sea-400/40',
  ocean: 'ring-ocean-400/40',
  amber: 'ring-amber-400/40',
}
const priorityColor: Record<string, string> = {
  high: 'bg-red-400', medium: 'bg-amber-400', low: 'bg-slate-500',
}
const statusLabel: Record<string, string> = {
  pending: 'Pending', 'in-progress': 'In Progress', completed: 'Completed',
}

/* ─── Export helpers ─────────────────────────────────────── */
function toExportFormat(tasks: CrewTask[]): TaskForExport[] {
  return tasks.map(t => ({ ...t }))
}

/* ═══════════════════════════════════════════════════════════
   Main Component
═══════════════════════════════════════════════════════════ */
export function CrewTasks() {
  /* vessel selection */
  const [selectedVesselId, setSelectedVesselId] = useState<string | null>(null)

  /* per-vessel task state */
  const [allTasks, setAllTasks] = useState<Record<string, CrewTask[]>>(tasksByVessel)

  /* filters */
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all')
  const [search, setSearch] = useState('')

  /* form modal */
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<CrewTask | null>(null)
  const [form, setForm] = useState<Partial<CrewTask>>({})

  /* photo annotation state */
  const [pendingPhotoTaskId, setPendingPhotoTaskId] = useState<string | null>(null)
  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null)
  const [showAnnotator, setShowAnnotator] = useState(false)

  /* photo viewer */
  const [viewingPhoto, setViewingPhoto] = useState<{ src: string; taskTitle: string } | null>(null)

  /* export loading */
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState<string | null>(null)

  /* derived */
  const vessel = vessels.find(v => v.id === selectedVesselId)
  const tasks = selectedVesselId ? (allTasks[selectedVesselId] ?? []) : []

  const filteredTasks = tasks
    .filter(t => filter === 'all' || t.status === filter)
    .filter(t => t.title.toLowerCase().includes(search.toLowerCase()))

  const completedCount = tasks.filter(t => t.status === 'completed').length
  const allTasksExportable = tasks.filter(t => t.status === 'completed')
  const canExport = allTasksExportable.length > 0

  /* ─── Handlers ─────────────────────────────────────────── */
  function updateTasks(vesselId: string, updater: (prev: CrewTask[]) => CrewTask[]) {
    setAllTasks(prev => ({ ...prev, [vesselId]: updater(prev[vesselId] ?? []) }))
  }

  function handleStatusChange(id: string, newStatus: CrewTask['status']) {
    if (!selectedVesselId) return
    const task = tasks.find(t => t.id === id)
    if (!task) return

    if (newStatus === 'completed' && task.photos.length === 0) {
      alert('⚠️ Foto bukti wajib dilampirkan sebelum menandai tugas sebagai Completed.\n\nSilakan upload dan anotasi foto terlebih dahulu.')
      return
    }
    updateTasks(selectedVesselId, prev =>
      prev.map(t => t.id === id ? { ...t, status: newStatus } : t)
    )
  }

  function handleSave() {
    if (!selectedVesselId) return
    if (editingTask) {
      updateTasks(selectedVesselId, prev =>
        prev.map(t => t.id === editingTask.id ? { ...t, ...form } as CrewTask : t)
      )
    } else {
      const newTask: CrewTask = {
        id: `TSK-${String(Date.now()).slice(-4)}`,
        title: form.title || 'Untitled Task',
        description: form.description || '',
        location: form.location || '',
        date: form.date || new Date().toISOString().slice(0, 10),
        time: form.time || '',
        priority: (form.priority as CrewTask['priority']) || 'medium',
        status: 'pending',
        assignedBy: form.assignedBy || '',
        notes: form.notes || '',
        photos: [],
      }
      updateTasks(selectedVesselId, prev => [...prev, newTask])
    }
    setShowForm(false)
    setEditingTask(null)
    setForm({})
  }

  function handleEdit(task: CrewTask) {
    setEditingTask(task)
    setForm(task)
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (!selectedVesselId) return
    if (confirm('Hapus tugas ini?')) {
      updateTasks(selectedVesselId, prev => prev.filter(t => t.id !== id))
    }
  }

  /* Photo flow: pick → annotate → save */
  function handleImageSelected(taskId: string, dataUrl: string) {
    setPendingPhotoTaskId(taskId)
    setRawImageSrc(dataUrl)
    setShowAnnotator(true)
  }

  function handleAnnotationSave(annotatedDataUrl: string) {
    if (!selectedVesselId || !pendingPhotoTaskId) return
    updateTasks(selectedVesselId, prev =>
      prev.map(t => t.id === pendingPhotoTaskId
        ? { ...t, photos: [...t.photos, annotatedDataUrl] }
        : t
      )
    )
    setShowAnnotator(false)
    setRawImageSrc(null)
    setPendingPhotoTaskId(null)
  }

  function handleDeletePhoto(taskId: string, photoIndex: number) {
    if (!selectedVesselId) return
    updateTasks(selectedVesselId, prev =>
      prev.map(t => t.id === taskId
        ? { ...t, photos: t.photos.filter((_, i) => i !== photoIndex) }
        : t
      )
    )
  }

  async function handleExportPDF() {
    if (!vessel || !canExport) return
    setExporting(true)
    setExportError(null)
    try {
      await exportToPDF(vessel.name, toExportFormat(tasks))
    } catch (e) {
      setExportError('Gagal mengekspor PDF. Coba lagi.')
      console.error(e)
    } finally {
      setExporting(false)
    }
  }

  function handleExportExcel() {
    if (!vessel || !canExport) return
    try {
      exportToExcel(vessel.name, toExportFormat(tasks))
    } catch (e) {
      setExportError('Gagal mengekspor Excel. Coba lagi.')
      console.error(e)
    }
  }

  /* ─── Vessel Selection Screen ───────────────────────────── */
  if (!selectedVesselId) {
    return (
      <div className="fade-in">
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-100">My Tasks</h3>
          <p className="text-xs text-slate-500 mt-0.5">Pilih kapal untuk melihat daftar tugas</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl">
          {vessels.map((v) => {
            const vTasks = allTasks[v.id] ?? []
            const done = vTasks.filter(t => t.status === 'completed').length
            const colorClass = vesselColorMap[v.color]
            const ringClass = vesselRingMap[v.color]
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVesselId(v.id)}
                className={`group relative bg-navy-800 border border-navy-700 rounded-2xl p-5 text-left hover:ring-2 ${ringClass} hover:border-transparent transition-all duration-200 card-hover`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass} border mb-4`}>
                  <i className={`fa-solid ${v.icon} text-lg`} />
                </div>
                <div className="font-semibold text-sm text-slate-100 mb-0.5">{v.name}</div>
                <div className="text-[10px] text-slate-500 mb-3">
                  <i className="fa-solid fa-anchor mr-1" />{v.dock}
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-600">{vTasks.length} tugas</span>
                  <span className={`font-medium ${colorClass.split(' ').find(c => c.startsWith('text-'))}`}>
                    {done} selesai
                  </span>
                </div>
                <i className="fa-solid fa-chevron-right absolute top-5 right-5 text-slate-700 group-hover:text-slate-400 transition-colors text-xs" />
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  /* ─── Task List Screen ──────────────────────────────────── */
  return (
    <div className="fade-in">
      {/* Breadcrumb + vessel badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setSelectedVesselId(null)}
            className="text-slate-500 hover:text-slate-300 transition-colors text-xs flex items-center gap-1"
          >
            <i className="fa-solid fa-chevron-left text-[9px]" /> My Tasks
          </button>
          <span className="text-slate-700">/</span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${vesselColorMap[vessel!.color]}`}>
            <i className={`fa-solid ${vessel!.icon} text-[10px]`} />
            {vessel!.name}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Export buttons — only shown when there are completed tasks */}
          {canExport && (
            <>
              <button
                type="button"
                onClick={handleExportExcel}
                className="px-3 py-2 bg-sea-500/10 hover:bg-sea-500/20 border border-sea-500/20 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-1.5"
              >
                <i className="fa-solid fa-file-excel text-[10px]" /> Export Excel
              </button>
              <button
                type="button"
                onClick={handleExportPDF}
                disabled={exporting}
                className="px-3 py-2 bg-ocean-400/10 hover:bg-ocean-400/20 border border-ocean-400/20 rounded-xl text-ocean-400 text-xs font-medium transition-all inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                {exporting
                  ? <><i className="fa-solid fa-spinner animate-spin text-[10px]" /> Generating…</>
                  : <><i className="fa-solid fa-file-pdf text-[10px]" /> Export PDF</>
                }
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => { setEditingTask(null); setForm({}); setShowForm(true) }}
            className="px-3 py-2 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-xs font-medium transition-all inline-flex items-center gap-1.5"
          >
            <i className="fa-solid fa-plus text-[10px]" /> New Task
          </button>
        </div>
      </div>

      {exportError && (
        <div className="mb-4 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5 text-xs text-red-400 flex items-center gap-2">
          <i className="fa-solid fa-triangle-exclamation" /> {exportError}
          <button type="button" onClick={() => setExportError(null)} className="ml-auto"><i className="fa-solid fa-xmark" /></button>
        </div>
      )}

      {/* Progress bar */}
      <div className="bg-navy-800 border border-navy-700 rounded-xl px-4 py-3 mb-5 flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[160px]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-slate-500">Progres Penyelesaian</span>
            <span className="text-[10px] font-semibold text-sea-400">
              {completedCount}/{tasks.length}
            </span>
          </div>
          <div className="h-1.5 bg-navy-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-sea-400 rounded-full transition-all duration-500"
              style={{ width: tasks.length ? `${(completedCount / tasks.length) * 100}%` : '0%' }}
            />
          </div>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-slate-500 shrink-0">
          <span><span className="text-amber-400 font-medium">{tasks.filter(t => t.status === 'in-progress').length}</span> in progress</span>
          <span><span className="text-slate-400 font-medium">{tasks.filter(t => t.status === 'pending').length}</span> pending</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex items-center gap-1 bg-navy-900 border border-navy-700 rounded-xl p-1 flex-wrap">
          {(['all', 'pending', 'in-progress', 'completed'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
                filter === f ? 'bg-sea-400/10 text-sea-400 border border-sea-400/20' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {statusLabel[f] ?? 'All'}
            </button>
          ))}
        </div>
        <div className="relative flex-1 min-w-[160px] max-w-xs">
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 text-xs" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari tugas..."
            className="w-full bg-navy-900 border border-navy-700 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/30"
          />
        </div>
      </div>

      {/* Task Cards */}
      <div className="space-y-3">
        {filteredTasks.map((task, i) => (
          <TaskCard
            key={task.id}
            task={task}
            index={i}
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onImageSelected={handleImageSelected}
            onDeletePhoto={handleDeletePhoto}
            onViewPhoto={(src) => setViewingPhoto({ src, taskTitle: task.title })}
          />
        ))}
        {filteredTasks.length === 0 && (
          <div className="text-center py-12 text-slate-600">
            <i className="fa-regular fa-clipboard text-3xl mb-3 block" />
            <p className="text-sm">Tidak ada tugas ditemukan</p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowForm(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-navy-800 border border-navy-700 rounded-2xl p-5 w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-slate-100">{editingTask ? 'Edit Tugas' : 'Tugas Baru'}</h3>
                <button type="button" onClick={() => setShowForm(false)} className="text-slate-500 hover:text-slate-300"><i className="fa-solid fa-xmark text-lg" /></button>
              </div>
              <div className="space-y-4">
                <FormField label="Judul"><input type="text" value={form.title||''} onChange={e=>setForm({...form,title:e.target.value})} className="form-input" /></FormField>
                <FormField label="Deskripsi"><textarea rows={3} value={form.description||''} onChange={e=>setForm({...form,description:e.target.value})} className="form-input resize-none" /></FormField>
                <div className="grid grid-cols-2 gap-4">
                  <FormField label="Lokasi"><input type="text" value={form.location||''} onChange={e=>setForm({...form,location:e.target.value})} className="form-input" /></FormField>
                  <FormField label="Prioritas">
                    <select value={form.priority||'medium'} onChange={e=>setForm({...form,priority:e.target.value as CrewTask['priority']})} className="form-input">
                      <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                    </select>
                  </FormField>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField label="Waktu"><input type="text" value={form.time||''} onChange={e=>setForm({...form,time:e.target.value})} placeholder="07:00 - 09:00" className="form-input" /></FormField>
                  <FormField label="Ditugaskan Oleh"><input type="text" value={form.assignedBy||''} onChange={e=>setForm({...form,assignedBy:e.target.value})} className="form-input" /></FormField>
                </div>
                <FormField label="Dimensi"><input type="text" value={form.dimension||''} onChange={e=>setForm({...form,dimension:e.target.value})} placeholder="e.g. 2400 × 1200 × 16 mm" className="form-input" /></FormField>
                <FormField label="Catatan"><textarea rows={2} value={form.notes||''} onChange={e=>setForm({...form,notes:e.target.value})} className="form-input resize-none" /></FormField>
              </div>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-navy-700">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">Batal</button>
                <button type="button" onClick={handleSave} className="flex-1 py-2.5 bg-sea-500/20 border border-sea-500/30 rounded-xl text-xs text-sea-400 hover:bg-sea-500/30 transition-all">{editingTask ? 'Update' : 'Buat Tugas'}</button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Annotator */}
      {showAnnotator && rawImageSrc && (
        <PhotoAnnotationEditor
          imageSrc={rawImageSrc}
          onSave={handleAnnotationSave}
          onCancel={() => { setShowAnnotator(false); setRawImageSrc(null); setPendingPhotoTaskId(null) }}
        />
      )}

      {/* Photo Viewer */}
      {viewingPhoto && (
        <div className="fixed inset-0 bg-black/85 z-[70] flex items-center justify-center p-4" onClick={() => setViewingPhoto(null)}>
          <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 truncate">{viewingPhoto.taskTitle}</span>
              <button type="button" onClick={() => setViewingPhoto(null)} className="text-slate-400 hover:text-white"><i className="fa-solid fa-xmark text-xl" /></button>
            </div>
            <img src={viewingPhoto.src} alt="Annotated" className="w-full rounded-xl max-h-[80vh] object-contain" />
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── TaskCard Sub-component ────────────────────────────── */
interface TaskCardProps {
  task: CrewTask
  index: number
  onStatusChange: (id: string, status: CrewTask['status']) => void
  onEdit: (task: CrewTask) => void
  onDelete: (id: string) => void
  onImageSelected: (taskId: string, dataUrl: string) => void
  onDeletePhoto: (taskId: string, idx: number) => void
  onViewPhoto: (src: string) => void
}

function TaskCard({ task, index, onStatusChange, onEdit, onDelete, onImageSelected, onDeletePhoto, onViewPhoto }: TaskCardProps) {
  const isInProgress = task.status === 'in-progress'
  const isCompleted = task.status === 'completed'

  return (
    <div
      className={`bg-navy-800 border rounded-xl p-4 transition-all row-enter ${
        isCompleted ? 'border-sea-400/20 bg-sea-400/5' : 'border-navy-700 hover:border-navy-600'
      }`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start gap-3">
        {/* Priority strip */}
        <div className={`w-1.5 shrink-0 rounded-full mt-1 self-stretch min-h-[44px] ${priorityColor[task.priority]}`} />

        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs font-semibold ${isCompleted ? 'line-through text-slate-400' : 'text-slate-100'}`}>{task.title}</span>
              <span className="text-[9px] text-slate-600 bg-navy-900 px-2 py-0.5 rounded">{task.id}</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
              {/* Camera/gallery — visible when in-progress or pending */}
              {!isCompleted && (
                <div className="flex items-center gap-1">
                  {isInProgress && (
                    <span className="text-[9px] text-amber-400/70 font-medium px-1">Foto:</span>
                  )}
                  <PhotoUploadButton onImageSelected={(url) => onImageSelected(task.id, url)} />
                </div>
              )}

              {/* Status selector */}
              <select
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value as CrewTask['status'])}
                className={`text-[10px] border rounded-lg px-2 py-1 focus:outline-none focus:border-sea-400/30 cursor-pointer transition-all ${
                  isCompleted
                    ? 'bg-sea-400/10 border-sea-400/20 text-sea-400'
                    : isInProgress
                    ? 'bg-amber-400/10 border-amber-400/20 text-amber-400'
                    : 'bg-navy-900 border-navy-700 text-slate-300'
                }`}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <button type="button" onClick={() => onEdit(task)} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-ocean-400/30 hover:text-ocean-400 transition-all text-slate-500">
                <i className="fa-solid fa-pen text-[10px]" />
              </button>
              <button type="button" onClick={() => onDelete(task.id)} className="w-7 h-7 bg-navy-900 border border-navy-700 rounded-lg flex items-center justify-center hover:border-red-400/30 hover:text-red-400 transition-all text-slate-500">
                <i className="fa-solid fa-trash text-[10px]" />
              </button>
            </div>
          </div>

          {/* Description */}
          <p className="text-[11px] text-slate-500 mb-2">{task.description}</p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-600">
            <span><i className="fa-regular fa-clock mr-1" />{task.time}</span>
            <span><i className="fa-solid fa-location-dot mr-1" />{task.location}</span>
            <span><i className="fa-regular fa-user mr-1" />{task.assignedBy}</span>
            {task.dimension && (
              <span className="text-ocean-400/70"><i className="fa-solid fa-ruler-combined mr-1" />{task.dimension}</span>
            )}
          </div>

          {/* Notes */}
          {task.notes && (
            <div className="mt-2 text-[10px] text-amber-400/80 bg-amber-400/5 border border-amber-400/10 rounded-lg px-3 py-1.5">
              <i className="fa-regular fa-note-sticky mr-1" />{task.notes}
            </div>
          )}

          {/* Photo validation warning */}
          {task.status !== 'completed' && task.photos.length === 0 && (
            <div className="mt-2 text-[10px] text-slate-600 flex items-center gap-1">
              <i className="fa-solid fa-circle-info text-[9px]" /> Foto bukti diperlukan untuk menyelesaikan tugas
            </div>
          )}

          {/* Photos thumbnails */}
          {task.photos.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {task.photos.map((src, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={src}
                    alt={`Foto ${idx+1}`}
                    onClick={() => onViewPhoto(src)}
                    className="w-16 h-16 rounded-lg object-cover border border-navy-700 cursor-pointer hover:border-sea-400/40 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => onDeletePhoto(task.id, idx)}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-white text-[8px] items-center justify-center hidden group-hover:flex"
                  >
                    <i className="fa-solid fa-xmark" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-[8px] text-center text-white rounded-b-lg py-0.5">
                    #{idx+1}
                  </div>
                </div>
              ))}
              <div className="text-[9px] text-sea-400 self-end mb-1">
                <i className="fa-solid fa-check-circle mr-0.5" />{task.photos.length} foto
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Small helpers ──────────────────────────────────────── */
function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  )
}

// Inject a global style for form inputs (avoids repeating Tailwind classes)
const style = document.createElement('style')
style.textContent = `.form-input{width:100%;background:#111827;border:1px solid #2D3748;border-radius:12px;padding:10px 16px;font-size:14px;color:#F8FAFC;outline:none}.form-input:focus{border-color:rgba(52,211,153,0.3)}`
if (!document.head.querySelector('[data-crew-tasks-style]')) {
  style.setAttribute('data-crew-tasks-style', '1')
  document.head.appendChild(style)
}
