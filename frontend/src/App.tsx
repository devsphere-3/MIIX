import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { RouteGuard } from './components/RouteGuard'
import { Layout } from './components/Layout'
import { Overview } from './pages/Overview'
import { Construction } from './pages/Construction'
import { DocumentsPage } from './pages/DocumentsPage'
import { Analytics } from './pages/Analytics'
import { Crew } from './pages/Crew'
import { Assets } from './pages/Assets'
import { Safety } from './pages/Safety'
import { Login } from './pages/Login'
import { Landing } from './pages/Landing'
import { LoadingTransition } from './pages/LoadingTransition'
import { AccessRestricted } from './pages/AccessRestricted'
import { CrewDashboard } from './pages/CrewDashboard'
import { AdminDashboard } from './pages/AdminDashboard'
import { CrewTasks as _CrewTasks } from './pages/crew/CrewTasks'
import { CrewSchedule as _CrewSchedule } from './pages/crew/CrewSchedule'
import { CrewAttendance as _CrewAttendance } from './pages/crew/CrewAttendance'
import { CrewSafetyInfo as _CrewSafetyInfo } from './pages/crew/CrewSafetyInfo'
import { AdminUsers as _AdminUsers } from './pages/admin/AdminUsers'
import { AdminRoles as _AdminRoles } from './pages/admin/AdminRoles'
import { AdminSettings as _AdminSettings } from './pages/admin/AdminSettings'
import { AdminAudit as _AdminAudit } from './pages/admin/AdminAudit'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/loading-transition" element={<LoadingTransition />} />
          <Route path="/access-restricted" element={<AccessRestricted />} />

          {/* Guest / Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/company-profile" element={<Landing />} />
          <Route path="/about-us" element={<Landing />} />
          <Route path="/services" element={<Landing />} />
          <Route path="/fleet-info" element={<Landing />} />
          <Route path="/portfolio" element={<Landing />} />
          <Route path="/contact" element={<Landing />} />
          <Route path="/news" element={<Landing />} />

          {/* Crew Dashboard Routes */}
          <Route
            path="/crew-dashboard"
            element={
              <RouteGuard requiredRoles={['crew', 'admin']}>
                <CrewDashboard />
              </RouteGuard>
            }
          />
          <Route
            path="/crew-dashboard/*"
            element={
              <RouteGuard requiredRoles={['crew', 'admin']}>
                <CrewDashboard />
              </RouteGuard>
            }
          />

          {/* Office Dashboard Routes */}
          <Route
            path="/office"
            element={
              <RouteGuard requiredRoles={['office', 'admin']}>
                <Layout />
              </RouteGuard>
            }
          >
            <Route index element={<Overview />} />
            <Route path="construction" element={<Construction />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="crew" element={<Crew />} />
            <Route path="assets" element={<Assets />} />
            <Route path="safety" element={<Safety />} />
          </Route>

          {/* Admin Dashboard Routes */}
          <Route
            path="/admin"
            element={
              <RouteGuard requiredRoles={['admin']}>
                <AdminDashboard />
              </RouteGuard>
            }
          />
          <Route
            path="/admin/*"
            element={
              <RouteGuard requiredRoles={['admin']}>
                <AdminDashboard />
              </RouteGuard>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App