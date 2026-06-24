import { useState } from 'react'
import type { WDRRecord, WDRMaterialItem } from '../../types/dashboard'
import { wdrRecords } from '../../data/dashboard'

/* ─── Props ───────────────────────────────────────────────── */
interface WDRModalProps {
  onClose: () => void
  onSubmit: (record: WDRRecord) => void
  /** Pre-fill with existing record for edit/view mode */
  initialRecord?: WDRRecord
  mode?: 'create' | 'view'
}

/* ─── Helpers ─────────────────────────────────────────────── */
const vessels = ['MV Kota Hidayah', 'MV Hasanudin', 'MV Cendrawasih', 'MV Pelita Suarantara', 'MV Samudra Jaya', 'MV Dahai Express']

const statusColors: Record<string, string> = {
  draft:     'bg-slate-500/10 text-slate-400 border-slate-500/20',
  submitted: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
  approved:  'bg-sea-400/10 text-sea-400 border-sea-400/20',
}

function emptyRecord(): Omit<WDRRecord, 'id' | 'createdAt'> {
  return {
    wdrNo: `WDR-${Date.now().toString().slice(-6)}`,
    vessel: vessels[0],
    trade: '',
    jobCode: '',
    started: '',
    completed: '',
    location: '',
    jobDescription: '',
    structureOutfitting: '',
    scopeOfWork: '',
    cropRenew: '',
    materials: [{ material: '', dimension: '', qty: '' }],
    preparedBy: '',
    checkedBy: '',
    approvedBy: '',
    status: 'draft',
  }
}

/* ─── Sub-components ──────────────────────────────────────── */
function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[10px] text-slate-500 uppercase tracking-wider mb-1.5 font-medium">
      {children}
    </label>
  )
}

function Input({ value, onChange, placeholder, readOnly }: { value: string; onChange?: (v: string) => void; placeholder?: string; readOnly?: boolean }) {
  return (
    <input
      type="text"
      value={value}
      readOnly={readOnly}
      onChange={e => onChange?.(e.target.value)}
      placeholder={placeholder}
      className={`w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/40 transition-all ${readOnly ? 'cursor-default opacity-70' : ''}`}
    />
  )
}

function Textarea({ value, onChange, rows = 3, placeholder, readOnly }: { value: string; onChange?: (v: string) => void; rows?: number; placeholder?: string; readOnly?: boolean }) {
  return (
    <textarea
      rows={rows}
      value={value}
      readOnly={readOnly}
      onChange={e => onChange?.(e.target.value)}
      placeholder={placeholder}
      className={`w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/40 transition-all resize-none ${readOnly ? 'cursor-default opacity-70' : ''}`}
    />
  )
}

function SectionDivider({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="flex items-center gap-2 pt-2">
      <i className={`fa-solid ${icon} text-sea-400 text-[10px]`} />
      <span className="text-[10px] font-bold text-sea-400 uppercase tracking-widest">{title}</span>
      <div className="flex-1 h-px bg-navy-700" />
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   WDR List Panel — shows all existing WDRs + create button
═══════════════════════════════════════════════════════════ */
function WDRListPanel({ onSelect, onCreate, onClose }: { onSelect: (r: WDRRecord) => void; onCreate: () => void; onClose: () => void }) {
  const [search, setSearch] = useState('')
  const filtered = wdrRecords.filter(r =>
    r.wdrNo.toLowerCase().includes(search.toLowerCase()) ||
    r.vessel.toLowerCase().includes(search.toLowerCase()) ||
    r.trade.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[100] backdrop-blur-sm p-4" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-navy-800 border border-navy-700 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-navy-700 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-sea-500/10 border border-sea-500/20 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-file-lines text-sea-400 text-sm" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Work Done Reports</h3>
              <p className="text-[10px] text-slate-500">{wdrRecords.length} total records</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onCreate} className="px-3 py-2 bg-sea-500/15 hover:bg-sea-500/25 border border-sea-500/25 rounded-xl text-xs text-sea-400 font-medium transition-all inline-flex items-center gap-1.5">
              <i className="fa-solid fa-plus text-[10px]" /> New WDR
            </button>
            <button type="button" onClick={onClose} className="w-8 h-8 bg-navy-900 border border-navy-700 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-300 transition-all">
              <i className="fa-solid fa-xmark text-sm" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="px-6 py-3 border-b border-navy-700 shrink-0">
          <div className="relative">
            <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 text-xs" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari WDR No, vessel, trade..."
              className="w-full bg-navy-900 border border-navy-700 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/30" />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {filtered.map(r => (
            <button key={r.id} type="button" onClick={() => onSelect(r)}
              className="w-full bg-navy-900 border border-navy-700 hover:border-navy-600 rounded-xl p-4 text-left transition-all group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold text-slate-100 group-hover:text-sea-400 transition-colors">{r.wdrNo}</span>
                    <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border uppercase ${statusColors[r.status]}`}>{r.status}</span>
                  </div>
                  <div className="text-[11px] text-ocean-400 font-medium mb-1">{r.vessel}</div>
                  <div className="text-[10px] text-slate-500 flex flex-wrap gap-3">
                    <span><i className="fa-solid fa-hard-hat mr-1" />{r.trade}</span>
                    <span><i className="fa-solid fa-code mr-1" />{r.jobCode}</span>
                    <span><i className="fa-solid fa-location-dot mr-1" />{r.location}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] text-slate-600">{r.createdAt}</div>
                  <div className="text-[10px] text-slate-500 mt-1">{r.materials.length} materials</div>
                  <i className="fa-solid fa-chevron-right text-slate-700 group-hover:text-slate-400 transition-colors text-[10px] mt-1" />
                </div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-8 text-slate-600">
              <i className="fa-regular fa-file text-2xl mb-2 block" />
              <p className="text-xs">Tidak ada WDR ditemukan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   WDR Form — full template matching the spec
═══════════════════════════════════════════════════════════ */
function WDRForm({ initial, mode, onBack, onSubmit, onClose }:
  { initial?: Partial<WDRRecord>; mode: 'create' | 'view'; onBack: () => void; onSubmit: (r: WDRRecord) => void; onClose: () => void }) {

  const readOnly = mode === 'view'
  const [form, setForm] = useState<Omit<WDRRecord, 'id' | 'createdAt'>>(() => ({
    ...emptyRecord(),
    ...initial,
  }))

  function set<K extends keyof typeof form>(key: K, val: typeof form[K]) {
    setForm(prev => ({ ...prev, [key]: val }))
  }

  function setMaterial(idx: number, field: keyof WDRMaterialItem, val: string) {
    const mats = form.materials.map((m, i) => i === idx ? { ...m, [field]: val } : m)
    set('materials', mats)
  }

  function addMaterial() {
    set('materials', [...form.materials, { material: '', dimension: '', qty: '' }])
  }

  function removeMaterial(idx: number) {
    if (form.materials.length <= 1) return
    set('materials', form.materials.filter((_, i) => i !== idx))
  }

  function handleSubmit() {
    const record: WDRRecord = {
      id: (initial as WDRRecord)?.id || `WDR-${Date.now()}`,
      createdAt: (initial as WDRRecord)?.createdAt || new Date().toISOString().slice(0, 10),
      ...form,
      status: mode === 'create' ? 'submitted' : form.status,
    }
    onSubmit(record)
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] backdrop-blur-sm p-3" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-navy-800 border border-navy-700 rounded-2xl w-full max-w-3xl max-h-[95vh] flex flex-col shadow-2xl">

        {/* ── Header ── */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-navy-700 shrink-0">
          <button type="button" onClick={onBack} className="w-8 h-8 bg-navy-900 border border-navy-700 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-300 transition-all">
            <i className="fa-solid fa-arrow-left text-xs" />
          </button>
          <div className="w-9 h-9 bg-sea-500/10 border border-sea-500/20 rounded-xl flex items-center justify-center shrink-0">
            <i className="fa-solid fa-file-lines text-sea-400 text-sm" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-slate-100">{mode === 'view' ? form.wdrNo : 'New Work Done Report'}</h3>
              {mode === 'view' && (
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase ${statusColors[form.status]}`}>{form.status}</span>
              )}
            </div>
            <p className="text-[10px] text-slate-500">Work Done Report – {form.vessel || 'Select vessel'}</p>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 bg-navy-900 border border-navy-700 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-300 transition-all shrink-0">
            <i className="fa-solid fa-xmark text-sm" />
          </button>
        </div>

        {/* ── Form Body ── */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

          {/* ══ Vessel Info Row ══ */}
          <SectionDivider title="Vessel Information" icon="fa-ship" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <Label>Vessel</Label>
              {readOnly ? (
                <Input value={form.vessel} readOnly />
              ) : (
                <select value={form.vessel} onChange={e => set('vessel', e.target.value)}
                  className="w-full bg-navy-900 border border-navy-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sea-400/40 transition-all">
                  {vessels.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              )}
            </div>
            <div>
              <Label>WDR No.</Label>
              <Input value={form.wdrNo} onChange={v => set('wdrNo', v)} readOnly={readOnly} />
            </div>
            <div>
              <Label>Job Code</Label>
              <Input value={form.jobCode} onChange={v => set('jobCode', v)} placeholder="e.g. HLC-B3-001" readOnly={readOnly} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <Label>Trade</Label>
              <Input value={form.trade} onChange={v => set('trade', v)} placeholder="e.g. Hull Construction" readOnly={readOnly} />
            </div>
            <div>
              <Label>Started</Label>
              <Input value={form.started} onChange={v => set('started', v)} placeholder="2026-06-21 07:00" readOnly={readOnly} />
            </div>
            <div>
              <Label>Completed</Label>
              <Input value={form.completed} onChange={v => set('completed', v)} placeholder="2026-06-21 16:00" readOnly={readOnly} />
            </div>
          </div>
          <div>
            <Label>Location</Label>
            <Input value={form.location} onChange={v => set('location', v)} placeholder="e.g. Dry Dock A – Frame 40–60" readOnly={readOnly} />
          </div>

          {/* ══ Job Description ══ */}
          <SectionDivider title="Job Description" icon="fa-clipboard-list" />
          <Textarea value={form.jobDescription} onChange={v => set('jobDescription', v)} rows={3}
            placeholder="Describe the job performed, applicable drawings, specs and standards..." readOnly={readOnly} />

          {/* ══ Structure & Outfitting ══ */}
          <SectionDivider title="Structure & Outfitting" icon="fa-drafting-compass" />
          <Textarea value={form.structureOutfitting} onChange={v => set('structureOutfitting', v)} rows={3}
            placeholder="Structural components involved, outfitting details, plate/section references..." readOnly={readOnly} />

          {/* ══ Scope of Work ══ */}
          <SectionDivider title="Scope of Work" icon="fa-list-check" />
          <Textarea value={form.scopeOfWork} onChange={v => set('scopeOfWork', v)} rows={4}
            placeholder="1. Step one&#10;2. Step two&#10;3. Step three..." readOnly={readOnly} />

          {/* ══ Crop & Renew ══ */}
          <SectionDivider title="Crop & Renew" icon="fa-scissors" />
          <Textarea value={form.cropRenew} onChange={v => set('cropRenew', v)} rows={3}
            placeholder="Describe any cropped and renewed sections, dimensions, reason..." readOnly={readOnly} />

          {/* ══ Material List ══ */}
          <SectionDivider title="Material List" icon="fa-boxes-stacked" />
          <div className="rounded-xl border border-navy-700 overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-12 bg-navy-900 px-3 py-2 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
              <div className="col-span-5">Material</div>
              <div className="col-span-4">Dimension</div>
              <div className="col-span-2">Qty</div>
              {!readOnly && <div className="col-span-1" />}
            </div>
            {/* Rows */}
            <div className="divide-y divide-navy-700">
              {form.materials.map((mat, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-1 px-2 py-1.5 items-center">
                  <div className="col-span-5">
                    <input type="text" value={mat.material} readOnly={readOnly}
                      onChange={e => setMaterial(idx, 'material', e.target.value)}
                      placeholder="e.g. Steel Plate AH36"
                      className="w-full bg-transparent border-0 text-xs text-slate-200 placeholder:text-slate-700 focus:outline-none" />
                  </div>
                  <div className="col-span-4">
                    <input type="text" value={mat.dimension} readOnly={readOnly}
                      onChange={e => setMaterial(idx, 'dimension', e.target.value)}
                      placeholder="e.g. 2400×1200×16 mm"
                      className="w-full bg-transparent border-0 text-xs text-slate-200 placeholder:text-slate-700 focus:outline-none" />
                  </div>
                  <div className="col-span-2">
                    <input type="text" value={mat.qty} readOnly={readOnly}
                      onChange={e => setMaterial(idx, 'qty', e.target.value)}
                      placeholder="e.g. 8 pcs"
                      className="w-full bg-transparent border-0 text-xs text-slate-200 placeholder:text-slate-700 focus:outline-none" />
                  </div>
                  {!readOnly && (
                    <div className="col-span-1 flex justify-center">
                      <button type="button" onClick={() => removeMaterial(idx)}
                        className="w-5 h-5 rounded-md flex items-center justify-center text-slate-700 hover:text-red-400 hover:bg-red-400/10 transition-all">
                        <i className="fa-solid fa-xmark text-[10px]" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {!readOnly && (
              <button type="button" onClick={addMaterial}
                className="w-full py-2 text-[10px] text-sea-400 hover:bg-sea-400/5 transition-all flex items-center justify-center gap-1.5 border-t border-navy-700">
                <i className="fa-solid fa-plus text-[9px]" /> Add Material
              </button>
            )}
          </div>

          {/* ══ Documentation (Photo placeholders) ══ */}
          <SectionDivider title="Documentation" icon="fa-images" />
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="bg-navy-900 border border-dashed border-navy-600 rounded-xl h-28 flex flex-col items-center justify-center gap-2 text-slate-700">
                <i className="fa-regular fa-image text-2xl" />
                <span className="text-[9px] uppercase tracking-wider">Photo {n}</span>
                <span className="text-[8px] text-navy-600">— not yet uploaded —</span>
              </div>
            ))}
          </div>

          {/* ══ Sign-off Row ══ */}
          <SectionDivider title="Sign-off" icon="fa-signature" />
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Prepared By</Label>
              <Input value={form.preparedBy} onChange={v => set('preparedBy', v)} placeholder="Name / Position" readOnly={readOnly} />
            </div>
            <div>
              <Label>Checked By</Label>
              <Input value={form.checkedBy} onChange={v => set('checkedBy', v)} placeholder="Name / Position" readOnly={readOnly} />
            </div>
            <div>
              <Label>Approved By</Label>
              <Input value={form.approvedBy} onChange={v => set('approvedBy', v)} placeholder="Name / Position" readOnly={readOnly} />
            </div>
          </div>
          {/* Signature boxes */}
          <div className="grid grid-cols-3 gap-4">
            {['Prepared', 'Checked', 'Approved'].map(role => (
              <div key={role} className="bg-navy-900 border border-dashed border-navy-600 rounded-xl h-16 flex items-center justify-center">
                <span className="text-[9px] text-navy-600 uppercase tracking-wider">{role} Signature</span>
              </div>
            ))}
          </div>

        </div>

        {/* ── Footer ── */}
        <div className="flex items-center gap-3 px-6 py-4 border-t border-navy-700 shrink-0">
          {mode === 'view' ? (
            <>
              <span className="text-[10px] text-slate-600 flex-1">
                <i className="fa-solid fa-circle-info mr-1 text-sea-400/40" />
                Created: {(initial as WDRRecord)?.createdAt}
              </span>
              <button type="button" onClick={onBack} className="px-4 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">
                Kembali
              </button>
            </>
          ) : (
            <>
              <span className="text-[10px] text-slate-600 flex-1 hidden sm:block">
                WDR akan disimpan dengan status <span className="text-amber-400 font-medium">Submitted</span>
              </span>
              <button type="button" onClick={onBack} className="px-4 py-2 bg-navy-900 border border-navy-700 rounded-xl text-xs text-slate-400 hover:text-slate-300 transition-all">
                Batal
              </button>
              <button type="button" onClick={handleSubmit}
                className="px-5 py-2 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-xs text-sea-400 font-semibold transition-all inline-flex items-center gap-2">
                <i className="fa-solid fa-paper-plane text-[10px]" /> Submit WDR
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   Public Export — orchestrates list ↔ form navigation
═══════════════════════════════════════════════════════════ */
export function WDRModal({ onClose, onSubmit }: WDRModalProps) {
  type Screen = 'list' | 'create' | 'view'
  const [screen, setScreen] = useState<Screen>('list')
  const [selected, setSelected] = useState<WDRRecord | null>(null)

  function handleSubmit(record: WDRRecord) {
    onSubmit(record)
    setScreen('list')
  }

  if (screen === 'create') {
    return (
      <WDRForm
        mode="create"
        onBack={() => setScreen('list')}
        onSubmit={handleSubmit}
        onClose={onClose}
      />
    )
  }

  if (screen === 'view' && selected) {
    return (
      <WDRForm
        mode="view"
        initial={selected}
        onBack={() => setScreen('list')}
        onSubmit={handleSubmit}
        onClose={onClose}
      />
    )
  }

  return (
    <WDRListPanel
      onSelect={r => { setSelected(r); setScreen('view') }}
      onCreate={() => setScreen('create')}
      onClose={onClose}
    />
  )
}
