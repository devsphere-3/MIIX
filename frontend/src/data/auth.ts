import type { AuthUser, LoginCredentials } from '../types/auth'

export const mockUsers: AuthUser[] = [
  {
    id: 'USR-ADM-001',
    username: 'admin',
    name: 'Capt. Hendra Kusuma',
    email: 'hendra.kusuma@bhipdo.co.id',
    role: 'admin',
    avatarUrl: '',
    department: 'Management',
    position: 'Shipyard Director',
  },
  {
    id: 'USR-OFF-001',
    username: 'manager',
    name: 'Ir. Hadi Prasetyo',
    email: 'hadi.prasetyo@bhipdo.co.id',
    role: 'office',
    avatarUrl: '',
    department: 'Project Management',
    position: 'Project Manager',
  },
  {
    id: 'USR-OFF-002',
    username: 'engineer',
    name: 'Budi Santoso',
    email: 'budi.santoso@bhipdo.co.id',
    role: 'office',
    avatarUrl: '',
    department: 'Engineering',
    position: 'Mechanical Engineer',
  },
  {
    id: 'USR-CRW-001',
    username: 'crew',
    name: 'Ahmad Fauzi',
    email: 'ahmad.fauzi@bhipdo.co.id',
    role: 'crew',
    avatarUrl: '',
    department: 'Production',
    position: 'Welder',
  },
  {
    id: 'USR-CRW-002',
    username: 'technician',
    name: 'Dwi Prasetyo',
    email: 'dwi.prasetyo@bhipdo.co.id',
    role: 'crew',
    avatarUrl: '',
    department: 'Production',
    position: 'Pipe Fitter',
  },
]

export function authenticateUser(credentials: LoginCredentials): AuthUser | null {
  const user = mockUsers.find(
    (u) => u.username === credentials.username && credentials.password === 'bhipdo2026'
  )
  return user || null
}