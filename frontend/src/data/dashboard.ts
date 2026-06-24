import type { ActivityItem, DocumentItem, FleetItem, KpiData, ConstructionDetail, ProjectDocument, CrewMember, CrewStats, AssetItem, SafetyIndicator, SafetyReport, NotificationItem, AnalyticsMetric, ChartData, WDRRecord } from '../types/dashboard'
import { dummyFleetImages } from './images'

// === FLEET DATA ===
export const fleet: FleetItem[] = [
  {
    name: 'MV Kota Hidayah',
    status: 'In Construction',
    progress: 68,
    imageUrl: dummyFleetImages['MV Kota Hidayah'],
    vesselType: 'Container Ship',
    builtYear: 2026,
    material: {
      hull: 'High-Tensile Steel (AH36)',
      deck: 'Steel Grade A',
      machinery: 'MAN B&W 6S60ME-C',
      capacity: '5,200 TEU',
    },
    crew: {
      total: 28,
      officers: 8,
      engineers: 6,
      crew: 14,
    },
    construction: {
      keelLaying: '12 Jan 2026',
      launched: '28 Jun 2026',
      delivery: '15 Nov 2026',
      shipyard: 'PT PAL Indonesia',
      currentStage: 'Hull Assembly & Welding',
      stageProgress: 68,
    },
  },
  {
    name: 'MV Pelita Suarantara',
    status: 'Sea Trials',
    progress: 92,
    imageUrl: dummyFleetImages['MV Pelita Suarantara'],
    vesselType: 'Tanker',
    builtYear: 2026,
    material: {
      hull: 'Corrosion-Resistant Steel',
      deck: 'Stainless Steel 316L',
      machinery: 'Wärtsilä 6L46',
      capacity: '85,000 DWT',
    },
    crew: {
      total: 32,
      officers: 10,
      engineers: 8,
      crew: 14,
    },
    construction: {
      keelLaying: '02 Sep 2025',
      launched: '14 Mar 2026',
      delivery: '30 Aug 2026',
      shipyard: 'PT PAL Indonesia',
      currentStage: 'Sea Trials & Commissioning',
      stageProgress: 92,
    },
  },
  {
    name: 'MV Samudra Jaya',
    status: 'Keel Laying',
    progress: 15,
    imageUrl: dummyFleetImages['MV Samudra Jaya'],
    vesselType: 'Bulk Carrier',
    builtYear: 2027,
    material: {
      hull: 'Steel Grade A/B',
      deck: 'Steel Grade A',
      machinery: 'MAN B&W 5S50MC-C',
      capacity: '72,000 DWT',
    },
    crew: {
      total: 22,
      officers: 6,
      engineers: 5,
      crew: 11,
    },
    construction: {
      keelLaying: '20 Apr 2026',
      launched: '10 Feb 2027',
      delivery: '20 Jul 2027',
      shipyard: 'PT PAL Indonesia',
      currentStage: 'Steel Cutting & Block Assembly',
      stageProgress: 15,
    },
  },
  {
    name: 'MV Dahai Express',
    status: 'Outfitting',
    progress: 45,
    imageUrl: dummyFleetImages['MV Dahai Express'],
    vesselType: 'Ro-Ro Ferry',
    builtYear: 2026,
    material: {
      hull: 'Steel Grade A',
      deck: 'Aluminum Alloy 5083',
      machinery: 'MTU 16V4000 M73',
      capacity: '500 Passengers, 200 Vehicles',
    },
    crew: {
      total: 26,
      officers: 7,
      engineers: 5,
      crew: 14,
    },
    construction: {
      keelLaying: '18 Nov 2025',
      launched: '05 May 2026',
      delivery: '25 Oct 2026',
      shipyard: 'PT PAL Indonesia',
      currentStage: 'Interior Outfitting & Systems Installation',
      stageProgress: 45,
    },
  },
]

// === KPI DATA ===
export const kpiData: KpiData = {
  activeVessels: 12,
  activeProjects: 8,
  totalWorkers: 156,
  dockUtilization: 82,
  safetyScore: 96,
  averageCompletion: 74,
}

// === DOCUMENTS ===
export const documents: DocumentItem[] = [
  { name: 'Bill of Lading', progress: 85 },
  { name: 'Cargo Manifest', progress: 92 },
  { name: 'Safety Certificate', progress: 100 },
  { name: 'Crew Documents', progress: 65 },
  { name: 'Port Clearance', progress: 40 },
]

export const constructionDocuments: { name: string; progress: number; icon: string }[] = [
  { name: 'Construction Blueprints', progress: 100, icon: 'fa-drafting-compass' },
  { name: 'Material Certificates', progress: 88, icon: 'fa-certificate' },
  { name: 'Welding Inspection Logs', progress: 72, icon: 'fa-file-invoice' },
  { name: 'Equipment Test Reports', progress: 60, icon: 'fa-flask' },
  { name: 'Safety Compliance', progress: 95, icon: 'fa-shield-alt' },
]

// === CONSTRUCTION DETAILS PER VESSEL ===
export const constructionDetails: Record<string, ConstructionDetail> = {
  'MV Kota Hidayah': {
    vessel: {
      name: 'MV Kota Hidayah',
      owner: 'PT PAL Indonesia',
      type: 'Container Ship',
      dryDock: 'Dry Dock A',
      startDate: '12 Jan 2026',
      estimatedCompletion: '15 Nov 2026',
    },
    currentProgress: 68,
    currentStage: 'Painting & Inspection',
    workersAssigned: 12,
    remainingTasks: 8,
    estimatedCompletion: '52 Hours 30 Minutes',
    stages: [
      { name: 'Hull Repair', progress: 95, status: 'completed' },
      { name: 'Steel Replacement', progress: 85, status: 'completed' },
      { name: 'Sandblasting', progress: 100, status: 'completed' },
      { name: 'Surface Preparation', progress: 90, status: 'completed' },
      { name: 'Painting', progress: 72, status: 'in-progress' },
      { name: 'Piping Installation', progress: 55, status: 'in-progress' },
      { name: 'Electrical Installation', progress: 40, status: 'pending' },
      { name: 'Machinery Alignment', progress: 25, status: 'pending' },
      { name: 'Sea Trial Preparation', progress: 10, status: 'pending' },
    ],
  },
  'MV Pelita Suarantara': {
    vessel: {
      name: 'MV Pelita Suarantara',
      owner: 'PT Pertamina Shipping',
      type: 'Tanker',
      dryDock: 'Dry Dock B',
      startDate: '02 Sep 2025',
      estimatedCompletion: '30 Aug 2026',
    },
    currentProgress: 92,
    currentStage: 'Sea Trials & Commissioning',
    workersAssigned: 18,
    remainingTasks: 3,
    estimatedCompletion: '18 Hours 45 Minutes',
    stages: [
      { name: 'Hull Repair', progress: 100, status: 'completed' },
      { name: 'Steel Replacement', progress: 100, status: 'completed' },
      { name: 'Sandblasting', progress: 100, status: 'completed' },
      { name: 'Surface Preparation', progress: 100, status: 'completed' },
      { name: 'Painting', progress: 100, status: 'completed' },
      { name: 'Piping Installation', progress: 100, status: 'completed' },
      { name: 'Electrical Installation', progress: 95, status: 'completed' },
      { name: 'Machinery Alignment', progress: 90, status: 'completed' },
      { name: 'Sea Trial Preparation', progress: 88, status: 'in-progress' },
    ],
  },
  'MV Samudra Jaya': {
    vessel: {
      name: 'MV Samudra Jaya',
      owner: 'PT Pelayaran Nasional',
      type: 'Bulk Carrier',
      dryDock: 'Dry Dock A',
      startDate: '20 Apr 2026',
      estimatedCompletion: '20 Jul 2027',
    },
    currentProgress: 15,
    currentStage: 'Steel Cutting & Block Assembly',
    workersAssigned: 22,
    remainingTasks: 14,
    estimatedCompletion: '96 Hours 15 Minutes',
    stages: [
      { name: 'Hull Repair', progress: 10, status: 'in-progress' },
      { name: 'Steel Replacement', progress: 5, status: 'pending' },
      { name: 'Sandblasting', progress: 0, status: 'pending' },
      { name: 'Surface Preparation', progress: 0, status: 'pending' },
      { name: 'Painting', progress: 0, status: 'pending' },
      { name: 'Piping Installation', progress: 0, status: 'pending' },
      { name: 'Electrical Installation', progress: 0, status: 'pending' },
      { name: 'Machinery Alignment', progress: 0, status: 'pending' },
      { name: 'Sea Trial Preparation', progress: 0, status: 'pending' },
    ],
  },
  'MV Dahai Express': {
    vessel: {
      name: 'MV Dahai Express',
      owner: 'PT ASDP Indonesia Ferry',
      type: 'Ro-Ro Ferry',
      dryDock: 'Dry Dock C',
      startDate: '18 Nov 2025',
      estimatedCompletion: '25 Oct 2026',
    },
    currentProgress: 45,
    currentStage: 'Interior Outfitting & Systems Installation',
    workersAssigned: 16,
    remainingTasks: 11,
    estimatedCompletion: '68 Hours 20 Minutes',
    stages: [
      { name: 'Hull Repair', progress: 100, status: 'completed' },
      { name: 'Steel Replacement', progress: 80, status: 'completed' },
      { name: 'Sandblasting', progress: 100, status: 'completed' },
      { name: 'Surface Preparation', progress: 85, status: 'completed' },
      { name: 'Painting', progress: 60, status: 'in-progress' },
      { name: 'Piping Installation', progress: 45, status: 'in-progress' },
      { name: 'Electrical Installation', progress: 35, status: 'pending' },
      { name: 'Machinery Alignment', progress: 20, status: 'pending' },
      { name: 'Sea Trial Preparation', progress: 5, status: 'pending' },
    ],
  },
}

// Keep backward compatibility
export const constructionDetail = constructionDetails['MV Kota Hidayah']

// === PROJECT DOCUMENTS ===
export const projectDocuments: ProjectDocument[] = [
  // ── Engineering ──────────────────────────────────────────
  {
    id: 'DOC-001', name: 'General Arrangement Drawing', category: 'engineering',
    subCategory: 'General Arrangement Drawing', uploadDate: '15 Jan 2026', lastRevision: '02 Mar 2026',
    approvalStatus: 'approved', responsiblePerson: 'Ir. Hadi Prasetyo',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Ir. Hadi Prasetyo', reviewedAt: '05 Mar 2026',
    description: 'General arrangement plan covering all decks, compartments, and key dimensions of the vessel.',
    comments: [
      { id: 'C001', author: 'Ir. Hadi Prasetyo', role: 'office', text: 'Drawing verified against classification society requirements. All dimensions match approved spec.', createdAt: '05 Mar 2026 09:14' },
      { id: 'C002', author: 'Budi Santoso', role: 'office', text: 'Cross-checked with structural drawing — no conflict found.', createdAt: '06 Mar 2026 11:30' },
    ],
  },
  {
    id: 'DOC-002', name: 'Structural Drawing – Hull Block B3', category: 'engineering',
    subCategory: 'Structural Drawing', uploadDate: '20 Jan 2026', lastRevision: '10 Apr 2026',
    approvalStatus: 'approved', responsiblePerson: 'Ir. Hadi Prasetyo',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Ir. Hadi Prasetyo', reviewedAt: '12 Apr 2026',
    description: 'Structural drawings for hull block B3 including frame spacing, plate thickness, and weld details.',
    comments: [
      { id: 'C003', author: 'Ir. Hadi Prasetyo', role: 'office', text: 'Weld detail revised per Rev.3 — approved for construction.', createdAt: '12 Apr 2026 08:55' },
    ],
  },
  {
    id: 'DOC-003', name: 'Electrical Drawing – Main Switchboard', category: 'engineering',
    subCategory: 'Electrical Drawing', uploadDate: '05 Feb 2026', lastRevision: '15 May 2026',
    approvalStatus: 'pending', responsiblePerson: 'Budi Santoso',
    progress: 65, vessel: 'MV Kota Hidayah', submittedBy: 'Eko Wahyudi',
    reviewedBy: '', reviewedAt: '',
    description: 'Single-line diagram and panel layout for main switchboard. Awaiting final load calculation update.',
    comments: [
      { id: 'C004', author: 'Budi Santoso', role: 'office', text: 'Load calculation sheet not yet attached. Please resubmit with updated load summary table before approval can be given.', createdAt: '18 May 2026 14:22' },
    ],
  },
  {
    id: 'DOC-004', name: 'Piping & Instrumentation Diagram', category: 'engineering',
    subCategory: 'Piping Diagram', uploadDate: '12 Feb 2026', lastRevision: '20 May 2026',
    approvalStatus: 'rejected', responsiblePerson: 'Siti Rahmawati',
    progress: 40, vessel: 'MV Kota Hidayah', submittedBy: 'Dwi Prasetyo',
    reviewedBy: 'Siti Rahmawati', reviewedAt: '22 May 2026',
    description: 'P&ID for seawater cooling and fire main systems. Revision required before sign-off.',
    comments: [
      { id: 'C005', author: 'Siti Rahmawati', role: 'office', text: 'Valve numbering does not match the equipment list. Discrepancy found on lines SW-CW-201 to SW-CW-208. Rejected — revise and resubmit.', createdAt: '22 May 2026 10:05' },
      { id: 'C006', author: 'Ir. Hadi Prasetyo', role: 'office', text: 'Also check pressure rating of the bypass valve at Frame 52. Should be PN16 not PN10.', createdAt: '23 May 2026 09:18' },
    ],
  },
  // ── Project ──────────────────────────────────────────────
  {
    id: 'DOC-005', name: 'Work Order – Hull Assembly Block B3', category: 'project',
    subCategory: 'Work Order', uploadDate: '01 Mar 2026', lastRevision: '01 Mar 2026',
    approvalStatus: 'approved', responsiblePerson: 'Indra Lesmana',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Indra Lesmana', reviewedAt: '02 Mar 2026',
    description: 'Work order for hull assembly and welding activities on Block B3, Frames 40–60.',
    comments: [
      { id: 'C007', author: 'Indra Lesmana', role: 'office', text: 'Scope and timeline confirmed. WO approved. Crew to mobilise by 07:00 on 03 Mar.', createdAt: '02 Mar 2026 16:00' },
    ],
  },
  {
    id: 'DOC-006', name: 'Inspection Report – Block B3 Welded Joints', category: 'project',
    subCategory: 'Inspection Report', uploadDate: '28 May 2026', lastRevision: '28 May 2026',
    approvalStatus: 'approved', responsiblePerson: 'Agusto',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Agusto', reviewedAt: '29 May 2026',
    description: 'Visual and MPT inspection results for all welded joints on Block B3. All joints passed.',
    comments: [
      { id: 'C008', author: 'Agusto', role: 'office', text: 'All 24 weld joints inspected. No rejectable indications found. MPT certificates attached. Approved.', createdAt: '29 May 2026 11:45' },
    ],
  },
  {
    id: 'DOC-007', name: 'Daily Progress Report – June Week 3', category: 'project',
    subCategory: 'Daily Progress Report', uploadDate: '21 Jun 2026', lastRevision: '21 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Indra Lesmana',
    progress: 72, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: '', reviewedAt: '',
    description: 'Weekly progress summary for hull assembly activities. Progress at 72% as of 21 Jun 2026.',
    comments: [],
  },
  {
    id: 'DOC-008', name: 'Material Request – Steel Plate AH36', category: 'project',
    subCategory: 'Material Request Form', uploadDate: '10 May 2026', lastRevision: '12 May 2026',
    approvalStatus: 'approved', responsiblePerson: 'Indra Lesmana',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Dwi Prasetyo',
    reviewedBy: 'Indra Lesmana', reviewedAt: '13 May 2026',
    description: 'Material requisition for 12 pcs AH36 steel plate 2400×1200×16mm required for Block C1.',
    comments: [
      { id: 'C009', author: 'Indra Lesmana', role: 'office', text: 'Stock confirmed with logistics. PO raised. Delivery expected 17 May.', createdAt: '13 May 2026 09:00' },
    ],
  },
  {
    id: 'DOC-009', name: 'WDR – Engine Room Pipe Fitting', category: 'project',
    subCategory: 'Work Done Report', uploadDate: '19 Jun 2026', lastRevision: '19 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Budi Santoso',
    progress: 55, vessel: 'MV Hasanudin', submittedBy: 'Dwi Prasetyo',
    reviewedBy: '', reviewedAt: '',
    description: 'WDR for seawater cooling pipe installation in Engine Room Level 2. Hydro test pending.',
    comments: [
      { id: 'C010', author: 'Budi Santoso', role: 'office', text: 'Awaiting pressure test certificate before this WDR can be approved. Attach test record when available.', createdAt: '20 Jun 2026 10:15' },
    ],
  },
  // ── Compliance ───────────────────────────────────────────
  {
    id: 'DOC-010', name: 'Safety Permit – Dry Dock A Hot Work', category: 'compliance',
    subCategory: 'Safety Permit', uploadDate: '10 Jan 2026', lastRevision: '01 Jun 2026',
    approvalStatus: 'approved', responsiblePerson: 'Safety Officer',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Hendra Kusuma', reviewedAt: '02 Jun 2026',
    description: 'Hot work permit for all welding and cutting activities in Dry Dock A. Valid until 30 Jun 2026.',
    comments: [
      { id: 'C011', author: 'Hendra Kusuma', role: 'admin', text: 'Permit renewed for June. All fire watch requirements confirmed. Approved.', createdAt: '02 Jun 2026 07:30' },
    ],
  },
  {
    id: 'DOC-011', name: 'BKI Classification Certificate', category: 'compliance',
    subCategory: 'Classification Certificate', uploadDate: '15 Jan 2026', lastRevision: '15 Jan 2026',
    approvalStatus: 'approved', responsiblePerson: 'Biro Klasifikasi Indonesia',
    progress: 100, vessel: 'MV Kota Hidayah', submittedBy: 'Ir. Hadi Prasetyo',
    reviewedBy: 'Hendra Kusuma', reviewedAt: '16 Jan 2026',
    description: 'BKI class certificate confirming vessel design meets classification society structural requirements.',
    comments: [
      { id: 'C012', author: 'Hendra Kusuma', role: 'admin', text: 'Received original certificate from BKI. Filed and approved.', createdAt: '16 Jan 2026 13:00' },
    ],
  },
  {
    id: 'DOC-012', name: 'Hull Integrity Survey Report', category: 'compliance',
    subCategory: 'Survey Report', uploadDate: '20 May 2026', lastRevision: '22 May 2026',
    approvalStatus: 'rejected', responsiblePerson: 'Agusto',
    progress: 30, vessel: 'MV Pelita Suarantara', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Agusto', reviewedAt: '23 May 2026',
    description: 'Ultrasonic thickness measurement survey on hull plating. Several plates below minimum thickness.',
    comments: [
      { id: 'C013', author: 'Agusto', role: 'office', text: 'Plates at Frame 32–36 starboard side measured below minimum allowable thickness (10.2mm vs 11.5mm required). Renewal required before re-survey.', createdAt: '23 May 2026 14:00' },
      { id: 'C014', author: 'Ir. Hadi Prasetyo', role: 'office', text: 'Renewal scope to be added to the work order. Estimated 3 days. Please resubmit after renewal is completed.', createdAt: '24 May 2026 09:10' },
    ],
  },
  {
    id: 'DOC-013', name: 'Quality Assurance Checklist – June', category: 'compliance',
    subCategory: 'Quality Assurance Checklist', uploadDate: '01 Jun 2026', lastRevision: '21 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Agusto',
    progress: 80, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: '', reviewedAt: '',
    description: 'Monthly QA checklist covering welding, surface prep, painting, and dimensional checks.',
    comments: [
      { id: 'C015', author: 'Agusto', role: 'office', text: 'Items 7–9 (dimensional check section) still incomplete. Complete remaining items and resubmit for final sign-off.', createdAt: '22 Jun 2026 08:45' },
    ],
  },
  // ── Additional Engineering ────────────────────────────────
  {
    id: 'DOC-014', name: 'Stability Calculation Report', category: 'engineering',
    subCategory: 'Stability Report', uploadDate: '10 Mar 2026', lastRevision: '05 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Ir. Hadi Prasetyo',
    progress: 70, vessel: 'MV Samudra Jaya', submittedBy: 'Eko Wahyudi',
    reviewedBy: '', reviewedAt: '',
    description: 'Intact and damage stability calculations for MV Samudra Jaya at loading conditions LC-1 through LC-5. GZ curve analysis included.',
    comments: [
      { id: 'C016', author: 'Ir. Hadi Prasetyo', role: 'office', text: 'LC-3 (partial cargo) GZ values appear marginal. Please verify flooding assumptions and rerun with updated compartment data.', createdAt: '08 Jun 2026 10:30' },
    ],
  },
  {
    id: 'DOC-015', name: 'Propulsion System Drawing', category: 'engineering',
    subCategory: 'Machinery Drawing', uploadDate: '18 Apr 2026', lastRevision: '18 Apr 2026',
    approvalStatus: 'approved', responsiblePerson: 'Budi Santoso',
    progress: 100, vessel: 'MV Dahai Express',  submittedBy: 'Dwi Prasetyo',
    reviewedBy: 'Budi Santoso', reviewedAt: '20 Apr 2026',
    description: 'Shaft line arrangement, coupling drawing, and sterntube seal assembly for MV Dahai Express twin-screw propulsion.',
    comments: [
      { id: 'C017', author: 'Budi Santoso', role: 'office', text: 'Alignment tolerances confirmed with maker data. Drawing approved for fabrication.', createdAt: '20 Apr 2026 15:00' },
    ],
  },
  {
    id: 'DOC-016', name: 'Fire Detection & Alarm System Layout', category: 'engineering',
    subCategory: 'Electrical Drawing', uploadDate: '25 May 2026', lastRevision: '25 May 2026',
    approvalStatus: 'rejected', responsiblePerson: 'Budi Santoso',
    progress: 35, vessel: 'MV Kota Hidayah', submittedBy: 'Eko Wahyudi',
    reviewedBy: 'Budi Santoso', reviewedAt: '28 May 2026',
    description: 'Layout plan for fire detection loops, smoke detectors, heat detectors, and alarm panels across all decks.',
    comments: [
      { id: 'C018', author: 'Budi Santoso', role: 'office', text: '❌ REJECTED — Engine room Deck 2 detector spacing exceeds SOLAS requirement of 11m. Redesign loop coverage for FR 55–70.\n\n📝 Edit Instructions: Refer to SOLAS Reg II-2/7.2. Add 2 additional heat detectors at FR 58 and FR 66. Resubmit with updated zone schedule.', createdAt: '28 May 2026 11:45' },
    ],
  },
  // ── Additional Project ────────────────────────────────────
  {
    id: 'DOC-017', name: 'NCR – Weld Defect Block C2', category: 'project',
    subCategory: 'Non-Conformance Report', uploadDate: '14 Jun 2026', lastRevision: '14 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Agusto',
    progress: 50, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: '', reviewedAt: '',
    description: 'Non-conformance report for under-flush weld found at Frame 62 port side during final visual inspection. Repair in progress.',
    comments: [
      { id: 'C019', author: 'Agusto', role: 'office', text: 'Repair scope confirmed. WPS-06 to be used. Submit post-repair inspection record and MPT results to close this NCR.', createdAt: '15 Jun 2026 09:00' },
    ],
  },
  {
    id: 'DOC-018', name: 'Pressure Test Record – Cooling Line', category: 'project',
    subCategory: 'Test Record', uploadDate: '20 Jun 2026', lastRevision: '20 Jun 2026',
    approvalStatus: 'approved', responsiblePerson: 'Budi Santoso',
    progress: 100, vessel: 'MV Hasanudin', submittedBy: 'Dwi Prasetyo',
    reviewedBy: 'Budi Santoso', reviewedAt: '21 Jun 2026',
    description: 'Hydrostatic pressure test record for seawater cooling lines installed in Engine Room Level 2. Test pressure 1.5× working pressure.',
    comments: [
      { id: 'C020', author: 'Budi Santoso', role: 'office', text: 'Test results satisfactory. No leaks detected at 4.5 bar for 30 min. Pressure test certificate attached. Approved.', createdAt: '21 Jun 2026 13:30' },
    ],
  },
  {
    id: 'DOC-019', name: 'Punch List – Dry Dock A Final Walkthrough', category: 'project',
    subCategory: 'Punch List', uploadDate: '23 Jun 2026', lastRevision: '23 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Indra Lesmana',
    progress: 60, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: '', reviewedAt: '',
    description: 'Remaining punch list items from final walkthrough on 23 Jun 2026. 18 items open, 12 closed.',
    comments: [],
  },
  // ── Additional Compliance ─────────────────────────────────
  {
    id: 'DOC-020', name: 'ISM Safety Management Certificate', category: 'compliance',
    subCategory: 'Classification Certificate', uploadDate: '05 Jan 2026', lastRevision: '05 Jan 2026',
    approvalStatus: 'approved', responsiblePerson: 'Hendra Kusuma',
    progress: 100, vessel: 'MV Pelita Suarantara', submittedBy: 'Ir. Hadi Prasetyo',
    reviewedBy: 'Hendra Kusuma', reviewedAt: '06 Jan 2026',
    description: 'International Safety Management certificate for MV Pelita Suarantara. Valid until 30 Nov 2027.',
    comments: [
      { id: 'C021', author: 'Hendra Kusuma', role: 'admin', text: 'Verified with issuing authority. Certificate filed in compliance register. Approved.', createdAt: '06 Jan 2026 09:00' },
    ],
  },
  {
    id: 'DOC-021', name: 'Environmental Compliance Report – Q2 2026', category: 'compliance',
    subCategory: 'Environmental Report', uploadDate: '05 Jun 2026', lastRevision: '10 Jun 2026',
    approvalStatus: 'rejected', responsiblePerson: 'Safety Officer',
    progress: 45, vessel: 'MV Kota Hidayah', submittedBy: 'Ahmad Fauzi',
    reviewedBy: 'Hendra Kusuma', reviewedAt: '12 Jun 2026',
    description: 'Quarterly environmental compliance report covering waste disposal, spill prevention, and air emission records for Q2 2026.',
    comments: [
      { id: 'C022', author: 'Hendra Kusuma', role: 'admin', text: '❌ REJECTED — Section 3 (Bilge Water Disposal) is missing MARPOL Oil Record Book entries for May 2026. This is a mandatory regulatory requirement.\n\n📝 Edit Instructions: Attach scanned copies of ORB pages for May 2026 (entries 1–4). Also include the shore-reception facility certificate for 18 May discharge.', createdAt: '12 Jun 2026 14:00' },
      { id: 'C023', author: 'Ahmad Fauzi', role: 'crew', text: 'Understood. ORB copies being gathered from Chief Engineer. Will resubmit by 14 Jun.', createdAt: '12 Jun 2026 15:30' },
    ],
  },
  {
    id: 'DOC-022', name: 'Confined Space Entry Permit – Ballast Tank', category: 'compliance',
    subCategory: 'Safety Permit', uploadDate: '22 Jun 2026', lastRevision: '22 Jun 2026',
    approvalStatus: 'pending', responsiblePerson: 'Safety Officer',
    progress: 90, vessel: 'MV Dahai Express', submittedBy: 'Dwi Prasetyo',
    reviewedBy: '', reviewedAt: '',
    description: 'Confined space entry permit for inspection and painting work inside Port Ballast Tank No. 3. Gas testing record attached.',
    comments: [
      { id: 'C024', author: 'Ir. Hadi Prasetyo', role: 'office', text: 'Gas test OK. Confirm standby person is assigned before approving. Who is the designated rescue team for this entry?', createdAt: '22 Jun 2026 16:00' },
    ],
  },
]

// === ACTIVITIES ===
export const initialActivities: ActivityItem[] = [
  { time: '14:22', action: 'WDR was Submitted', detail: 'Chief Officer - Andi' },
  { time: '13:45', action: 'Welding Inspection Completed', detail: 'Engineer - Budi' },
  { time: '13:10', action: 'Steel Plate Delivery Received', detail: 'Material Team' },
  { time: '12:55', action: 'Quality Check - Block B3 Passed', detail: 'QC Inspector' },
]

export const randomActivities: Pick<ActivityItem, 'action' | 'detail'>[] = [
  { action: 'Progress Report Sent', detail: 'Construction Manager' },
  { action: 'Material Stock Updated', detail: 'Logistics Team' },
  { action: 'Crew Shift Change Logged', detail: 'HR Department' },
  { action: 'Welding Test X-Ray Completed', detail: 'NDT Inspector' },
  { action: 'Dry Dock Level Checked', detail: 'Dock Master' },
]

// === CREW DATA ===
export const crewMembers: CrewMember[] = [
  // Engineering Team
  { id: 'CR-001', name: 'Ir. Hadi Prasetyo', position: 'Naval Architect', department: 'Engineering', certificationStatus: 'Certified', assignedProject: 'MV Kota Hidayah', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  { id: 'CR-002', name: 'Budi Santoso', position: 'Mechanical Engineer', department: 'Engineering', certificationStatus: 'Certified', assignedProject: 'MV Kota Hidayah', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  { id: 'CR-003', name: 'Siti Rahmawati', position: 'Electrical Engineer', department: 'Engineering', certificationStatus: 'Certified', assignedProject: 'MV Pelita Suarantara', shiftSchedule: '08:00-17:00', attendanceStatus: 'present' },
  // Production Team
  { id: 'CR-004', name: 'Ahmad Fauzi', position: 'Welder', department: 'Production', certificationStatus: 'Certified', assignedProject: 'MV Kota Hidayah', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  { id: 'CR-005', name: 'Dwi Prasetyo', position: 'Pipe Fitter', department: 'Production', certificationStatus: 'In Progress', assignedProject: 'MV Kota Hidayah', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  { id: 'CR-006', name: 'Eko Wahyudi', position: 'Electrician', department: 'Production', certificationStatus: 'Certified', assignedProject: 'MV Samudra Jaya', shiftSchedule: '16:00-00:00', attendanceStatus: 'leave' },
  { id: 'CR-007', name: 'Fajar Nugroho', position: 'Painter', department: 'Production', certificationStatus: 'Certified', assignedProject: 'MV Kota Hidayah', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  { id: 'CR-008', name: 'Gilang Permana', position: 'Rigger', department: 'Production', certificationStatus: 'Certified', assignedProject: 'MV Dahai Express', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  // Management Team
  { id: 'CR-009', name: 'Hendra Kusuma', position: 'Project Manager', department: 'Management', certificationStatus: 'Certified', assignedProject: 'MV Kota Hidayah', shiftSchedule: '08:00-17:00', attendanceStatus: 'present' },
  { id: 'CR-010', name: 'Indra Lesmana', position: 'Site Supervisor', department: 'Management', certificationStatus: 'Certified', assignedProject: 'MV Kota Hidayah', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
  { id: 'CR-011', name: 'Agusto', position: 'Quality Control Inspector', department: 'Management', certificationStatus: 'Certified', assignedProject: 'All Projects', shiftSchedule: '07:00-16:00', attendanceStatus: 'present' },
]

export const crewStats: CrewStats = {
  totalWorkforce: 156,
  activeWorkforce: 142,
  workersOnLeave: 10,
  overtimeHours: 240,
  certificationCompliance: 94,
}

// === ASSETS DATA ===
export const assetList: AssetItem[] = [
  { id: 'AST-001', name: 'Dry Dock A', category: 'Dock Facilities', status: 'Operational', maintenanceSchedule: '15 Jul 2026', utilizationRate: 85, assignedProject: 'MV Kota Hidayah' },
  { id: 'AST-002', name: 'Dry Dock B', category: 'Dock Facilities', status: 'Under Maintenance', maintenanceSchedule: '10 Jun 2026', utilizationRate: 0, assignedProject: 'None' },
  { id: 'AST-003', name: 'Gantry Crane 50T', category: 'Cranes', status: 'Operational', maintenanceSchedule: '20 Jun 2026', utilizationRate: 78, assignedProject: 'MV Kota Hidayah' },
  { id: 'AST-004', name: 'Mobile Crane 25T', category: 'Cranes', status: 'Operational', maintenanceSchedule: '25 Jun 2026', utilizationRate: 62, assignedProject: 'MV Samudra Jaya' },
  { id: 'AST-005', name: 'Forklift 5T', category: 'Forklifts', status: 'Operational', maintenanceSchedule: '05 Jul 2026', utilizationRate: 45, assignedProject: 'All Projects' },
  { id: 'AST-006', name: 'Forklift 3T', category: 'Forklifts', status: 'Out of Service', maintenanceSchedule: '01 Jun 2026', utilizationRate: 0, assignedProject: 'None' },
  { id: 'AST-007', name: 'Welding Machine MIG-200', category: 'Welding Machines', status: 'Operational', maintenanceSchedule: '18 Jun 2026', utilizationRate: 90, assignedProject: 'MV Kota Hidayah' },
  { id: 'AST-008', name: 'Welding Machine TIG-300', category: 'Welding Machines', status: 'Operational', maintenanceSchedule: '22 Jun 2026', utilizationRate: 70, assignedProject: 'MV Samudra Jaya' },
  { id: 'AST-009', name: 'Air Compressor 100PSI', category: 'Air Compressors', status: 'Operational', maintenanceSchedule: '30 Jun 2026', utilizationRate: 55, assignedProject: 'All Projects' },
  { id: 'AST-010', name: 'Ultrasonic Thickness Gauge', category: 'Inspection Equipment', status: 'Operational', maintenanceSchedule: '12 Jul 2026', utilizationRate: 35, assignedProject: 'All Projects' },
]

// === SAFETY DATA ===
export const safetyIndicator: SafetyIndicator = {
  daysWithoutAccident: 128,
  safetyComplianceScore: 96,
  ppeComplianceRate: 93,
  lastInspectionResult: 'A - Excellent',
  nearMissReports: 3,
}

export const safetyReports: SafetyReport[] = [
  { id: 'SAF-001', type: 'Incident', title: 'Slip Hazard in Dry Dock A', date: '02 Jun 2026', status: 'Closed', assignedTo: 'Safety Officer' },
  { id: 'SAF-002', type: 'Hazard', title: 'Unsecured Welding Cable', date: '28 May 2026', status: 'Closed', assignedTo: 'Site Supervisor' },
  { id: 'SAF-003', type: 'Audit', title: 'Monthly Safety Audit - May', date: '25 May 2026', status: 'In Progress', assignedTo: 'QA/QC Manager' },
  { id: 'SAF-004', type: 'Toolbox Meeting', title: 'Working at Height Safety', date: '01 Jun 2026', status: 'Closed', assignedTo: 'Safety Officer' },
  { id: 'SAF-005', type: 'Hazard', title: 'Chemical Spill Near Paint Booth', date: '03 Jun 2026', status: 'Open', assignedTo: 'Safety Officer' },
]

// === ANALYTICS DATA ===
export const analyticsMetrics: AnalyticsMetric[] = [
  { label: 'Daily Progress', value: 85, unit: '%', trend: 'up', change: 5 },
  { label: 'Weekly Progress', value: 72, unit: '%', trend: 'up', change: 3 },
  { label: 'Monthly Progress', value: 68, unit: '%', trend: 'stable', change: 0 },
  { label: 'Worker Attendance', value: 91, unit: '%', trend: 'up', change: 2 },
  { label: 'Overtime Hours', value: 240, unit: 'hrs', trend: 'down', change: 15 },
  { label: 'Budget Utilization', value: 62, unit: '%', trend: 'up', change: 8 },
  { label: 'Cost Variance', value: 4.5, unit: '%', trend: 'down', change: 1.2 },
  { label: 'Delay Risk Index', value: 23, unit: '%', trend: 'down', change: 5 },
]

export const chartData: Record<string, ChartData[]> = {
  progressTrend: [
    { label: 'Week 1', value: 45, color: '#10b981' },
    { label: 'Week 2', value: 52, color: '#10b981' },
    { label: 'Week 3', value: 58, color: '#10b981' },
    { label: 'Week 4', value: 65, color: '#10b981' },
    { label: 'Week 5', value: 68, color: '#10b981' },
  ],
  productivity: [
    { label: 'Hull Team', value: 88, color: '#3b82f6' },
    { label: 'Welding', value: 92, color: '#10b981' },
    { label: 'Painting', value: 75, color: '#f59e0b' },
    { label: 'Electrical', value: 70, color: '#8b5cf6' },
    { label: 'Piping', value: 78, color: '#ef4444' },
  ],
  budgetUtilization: [
    { label: 'Materials', value: 55, color: '#10b981' },
    { label: 'Labor', value: 25, color: '#3b82f6' },
    { label: 'Equipment', value: 12, color: '#f59e0b' },
    { label: 'Overhead', value: 8, color: '#8b5cf6' },
  ],
  sCurve: [
    { label: 'Month 1', value: 8, color: '#10b981' },
    { label: 'Month 2', value: 18, color: '#10b981' },
    { label: 'Month 3', value: 35, color: '#10b981' },
    { label: 'Month 4', value: 50, color: '#10b981' },
    { label: 'Month 5', value: 68, color: '#10b981' },
  ],
}

// === WDR DATA ===
export const wdrRecords: WDRRecord[] = [
  {
    id: 'WDR-001',
    wdrNo: 'WDR-MKH-2026-001',
    vessel: 'MV Kota Hidayah',
    trade: 'Hull Construction',
    jobCode: 'HLC-B3-001',
    started: '2026-06-18 07:00',
    completed: '2026-06-18 16:00',
    location: 'Dry Dock A – Frame 40-60',
    jobDescription:
      'Welding and assembly of hull plating on Block B3, Frames 40 to 60. All works executed in accordance with approved WPS-003 and classification society requirements.',
    structureOutfitting:
      'Hull Shell Plating – Block B3\nMaterial: AH36 High-Tensile Steel\nPlate Thickness: 16 mm\nTotal Plates: 8 pcs',
    scopeOfWork:
      '1. Fit-up and tack welding of hull plates\n2. Full penetration butt weld on longitudinal joints\n3. Visual and dimensional inspection post-weld\n4. NDT (Magnetic Particle Test) on selected joints\n5. Grinding of weld surface to flush finish',
    cropRenew:
      'Frame 48 web plate – corroded section cropped and renewed (600 × 400 mm)\nBracket at frame 52 – renewed due to cracks found during inspection',
    materials: [
      { material: 'Steel Plate AH36', dimension: '2400 × 1200 × 16 mm', qty: '8 pcs' },
      { material: 'Welding Rod E7018', dimension: 'Ø 4.0 mm', qty: '50 kg' },
      { material: 'Grinding Disc', dimension: 'Ø 115 mm', qty: '20 pcs' },
      { material: 'Bracket Plate', dimension: '400 × 300 × 12 mm', qty: '4 pcs' },
    ],
    preparedBy: 'Ahmad Fauzi',
    checkedBy: 'Indra Lesmana',
    approvedBy: 'Ir. Hadi Prasetyo',
    status: 'approved',
    createdAt: '2026-06-18',
  },
  {
    id: 'WDR-002',
    wdrNo: 'WDR-MKH-2026-002',
    vessel: 'MV Kota Hidayah',
    trade: 'Pipe Fitting',
    jobCode: 'PFT-ER-002',
    started: '2026-06-19 08:00',
    completed: '2026-06-19 15:30',
    location: 'Engine Room – Level 2',
    jobDescription:
      'Installation of seawater cooling pipe system in Engine Room Level 2. Includes pipe routing, flanged connections, and hydrostatic pressure test.',
    structureOutfitting:
      'Seawater Cooling System\nPipe Spec: SCH 40 Carbon Steel ASTM A106\nNominal Bore: DN200 & DN100\nLine Ref: SW-CW-201 to SW-CW-208',
    scopeOfWork:
      '1. Fabrication and spool assembly at workshop\n2. Installation of pipe spools in ER Level 2\n3. Flanged joint assembly with new gaskets\n4. Pressure test at 1.5× design pressure (9 bar)\n5. Insulation application on cold water lines',
    cropRenew:
      'Old DN150 bypass loop cropped and removed – replaced with new DN200 line per revised P&ID Rev.3',
    materials: [
      { material: 'Carbon Steel Pipe DN200 SCH40', dimension: '6 m length', qty: '6 pcs' },
      { material: 'Carbon Steel Pipe DN100 SCH40', dimension: '6 m length', qty: '4 pcs' },
      { material: 'Flange ANSI 150# DN200', dimension: 'Raised Face', qty: '12 pcs' },
      { material: 'Spiral Wound Gasket DN200', dimension: 'ANSI 150#', qty: '12 pcs' },
      { material: 'Stud Bolt M20 × 100', dimension: 'Grade B7/2H', qty: '96 pcs' },
    ],
    preparedBy: 'Dwi Prasetyo',
    checkedBy: 'Budi Santoso',
    approvedBy: 'Ir. Hadi Prasetyo',
    status: 'submitted',
    createdAt: '2026-06-19',
  },
  {
    id: 'WDR-003',
    wdrNo: 'WDR-MPS-2026-001',
    vessel: 'MV Pelita Suarantara',
    trade: 'Surface Preparation & Painting',
    jobCode: 'SRF-UD-003',
    started: '2026-06-20 06:00',
    completed: '2026-06-20 14:00',
    location: 'Underwater Body – Port Side',
    jobDescription:
      'Surface preparation and anti-corrosion coating application on underwater hull body, port side. Works per painting specification BKI-COAT-2026.',
    structureOutfitting:
      'Underwater Hull Coating System\nArea: ~480 m² (port side, keel to waterline)\nCoating System: 3-coat anti-corrosion + 1 anti-fouling',
    scopeOfWork:
      '1. Abrasive blasting to Sa 2.5 standard\n2. Application of primer coat (Jotun Penguard Express)\n3. Application of tie coat (Jotun MIO)\n4. Application of anti-corrosion topcoat\n5. Application of anti-fouling paint (Jotun SeaQuantum)\n6. DFT measurement and recording',
    cropRenew:
      'No steel renewal required. All surface defects treated by local grinding and spot blasting prior to coating.',
    materials: [
      { material: 'Jotun Penguard Express Primer', dimension: 'Grey – 20L pail', qty: '15 pails' },
      { material: 'Jotun Antifouling SeaQuantum', dimension: 'Red – 20L pail', qty: '20 pails' },
      { material: 'Abrasive (Steel Grit G25)', dimension: '25 kg bag', qty: '40 bags' },
      { material: 'Thinner No. 17', dimension: '20L pail', qty: '6 pails' },
    ],
    preparedBy: 'Fajar Nugroho',
    checkedBy: 'Agusto',
    approvedBy: 'Hendra Kusuma',
    status: 'approved',
    createdAt: '2026-06-20',
  },
  {
    id: 'WDR-004',
    wdrNo: 'WDR-MDE-2026-001',
    vessel: 'MV Dahai Express',
    trade: 'Electrical Installation',
    jobCode: 'ELC-BD-004',
    started: '2026-06-21 07:30',
    completed: '',
    location: 'Bridge Deck – Navigation Area',
    jobDescription:
      'Installation of navigation light circuits and cable routing for radar mast on Bridge Deck. Work ongoing per electrical drawing E-BD-201 Rev.2.',
    structureOutfitting:
      'Navigation Lighting & Radar System Cabling\nCable Trays: Stainless Steel 316, 200 mm wide\nCable Spec: Marine Grade XLPE 0.6/1kV',
    scopeOfWork:
      '1. Install cable trays on port and starboard sides\n2. Pull and route navigation light cables (12 circuits)\n3. Terminate cables at navigation light distribution panel\n4. Megger insulation test on all circuits\n5. Functional test of navigation lights',
    cropRenew:
      'Old cable trunking from previous installation removed. New cable trays installed at revised routing per updated drawing.',
    materials: [
      { material: 'Marine Cable XLPE 2.5mm²', dimension: '2-core, 0.6/1kV', qty: '300 m' },
      { material: 'Marine Cable XLPE 4mm²', dimension: '3-core, 0.6/1kV', qty: '150 m' },
      { material: 'SS316 Cable Tray 200W', dimension: '3 m length', qty: '18 pcs' },
      { material: 'Cable Gland M25', dimension: 'Brass, IP68', qty: '40 pcs' },
      { material: 'Cable Tie 300mm', dimension: 'UV Resistant', qty: '200 pcs' },
    ],
    preparedBy: 'Eko Wahyudi',
    checkedBy: 'Siti Rahmawati',
    approvedBy: '',
    status: 'draft',
    createdAt: '2026-06-21',
  },
]

// === NOTIFICATIONS ===
export const notifications: NotificationItem[] = [
  { id: 'NOT-001', type: 'deadline', message: 'MV Kota Hidayah delivery deadline approaching (15 Nov 2026)', time: '2 hours ago', read: false },
  { id: 'NOT-002', type: 'inspection', message: 'Welding inspection scheduled for Block C1 tomorrow', time: '3 hours ago', read: false },
  { id: 'NOT-003', type: 'document', message: 'Survey Report - Hull Integrity requires revision', time: '5 hours ago', read: false },
  { id: 'NOT-004', type: 'maintenance', message: 'Dry Dock B maintenance completed - ready for use', time: '1 day ago', read: true },
  { id: 'NOT-005', type: 'safety', message: 'Chemical spill hazard reported near Paint Booth', time: '1 day ago', read: true },
  { id: 'NOT-006', type: 'assignment', message: 'New crew assigned to MV Samudra Jaya project', time: '2 days ago', read: true },
  { id: 'NOT-007', type: 'deadline', message: 'Monthly safety report due in 3 days', time: '2 days ago', read: true },
]