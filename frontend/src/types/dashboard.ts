export interface FleetItem {
  name: string
  status: string
  progress: number
  imageUrl: string
  vesselType: string
  builtYear: number
  material: MaterialInfo
  crew: CrewInfo
  construction: ConstructionInfo
}

export interface MaterialInfo {
  hull: string
  deck: string
  machinery: string
  capacity: string
}

export interface CrewInfo {
  total: number
  officers: number
  engineers: number
  crew: number
}

export interface ConstructionInfo {
  keelLaying: string
  launched: string
  delivery: string
  shipyard: string
  currentStage: string
  stageProgress: number
}

export interface DocumentItem {
  name: string
  progress: number
}

export interface ActivityItem {
  time: string
  action: string
  detail: string
}

// === OVERVIEW / DASHBOARD TYPES ===
export interface KpiData {
  activeVessels: number
  activeProjects: number
  totalWorkers: number
  dockUtilization: number
  safetyScore: number
  averageCompletion: number
}

// === CONSTRUCTION TYPES ===
export interface VesselInfo {
  name: string
  owner: string
  type: string
  dryDock: string
  startDate: string
  estimatedCompletion: string
}

export interface ConstructionStage {
  name: string
  progress: number
  status: 'completed' | 'in-progress' | 'pending'
}

export interface ConstructionDetail {
  vessel: VesselInfo
  currentProgress: number
  currentStage: string
  workersAssigned: number
  remainingTasks: number
  estimatedCompletion: string
  stages: ConstructionStage[]
}

// === DOCUMENTS TYPES ===
export interface DocumentComment {
  id: string
  author: string
  role: 'office' | 'admin' | 'crew'
  text: string
  createdAt: string
}

export interface ProjectDocument {
  id: string
  name: string
  category: 'engineering' | 'project' | 'compliance'
  subCategory: string
  uploadDate: string
  lastRevision: string
  approvalStatus: 'approved' | 'pending' | 'rejected'
  responsiblePerson: string
  /** 0–100 completion progress submitted by crew/preparator */
  progress: number
  vessel: string
  submittedBy: string
  reviewedBy: string
  reviewedAt: string
  comments: DocumentComment[]
  description: string
}

// === ANALYTICS TYPES ===
export interface AnalyticsMetric {
  label: string
  value: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  change: number
}

export interface ChartData {
  label: string
  value: number
  color?: string
}

// === CREW TYPES ===
export interface CrewMember {
  id: string
  name: string
  position: string
  department: string
  certificationStatus: string
  assignedProject: string
  shiftSchedule: string
  attendanceStatus: 'present' | 'absent' | 'leave'
}

export interface CrewStats {
  totalWorkforce: number
  activeWorkforce: number
  workersOnLeave: number
  overtimeHours: number
  certificationCompliance: number
}

// === ASSET TYPES ===
export interface AssetItem {
  id: string
  name: string
  category: AssetCategory
  status: AssetStatus
  maintenanceSchedule: string
  utilizationRate: number
  assignedProject: string
}

export type AssetCategory = 'Dock Facilities' | 'Cranes' | 'Forklifts' | 'Welding Machines' | 'Air Compressors' | 'Inspection Equipment'

export type AssetStatus = 'Operational' | 'Under Maintenance' | 'Out of Service' | 'On Standby'

// === SAFETY TYPES ===
export interface SafetyIndicator {
  daysWithoutAccident: number
  safetyComplianceScore: number
  ppeComplianceRate: number
  lastInspectionResult: string
  nearMissReports: number
}

export interface SafetyReport {
  id: string
  type: 'Incident' | 'Hazard' | 'Audit' | 'Toolbox Meeting'
  title: string
  date: string
  status: 'Open' | 'In Progress' | 'Closed'
  assignedTo: string
}

// === WDR TYPES ===
export interface WDRMaterialItem {
  material: string
  dimension: string
  qty: string
}

export interface WDRRecord {
  id: string
  wdrNo: string
  vessel: string
  trade: string
  jobCode: string
  started: string
  completed: string
  location: string
  jobDescription: string
  structureOutfitting: string
  scopeOfWork: string
  cropRenew: string
  materials: WDRMaterialItem[]
  preparedBy: string
  checkedBy: string
  approvedBy: string
  status: 'draft' | 'submitted' | 'approved'
  createdAt: string
}

// === NOTIFICATION TYPES ===
export interface NotificationItem {
  id: string
  type: 'deadline' | 'inspection' | 'document' | 'maintenance' | 'safety' | 'assignment'
  message: string
  time: string
  read: boolean
}