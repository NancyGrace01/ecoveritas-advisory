import ScrollToTop from './components/ui/ScrollToTop'
import NotFoundPage from './pages/NotFoundPage'
import { ToastProvider } from './context/ToastContext'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import AppLayout from './components/layout/AppLayout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ToolsPage from './pages/ToolsPage'
import ESGReadiness from './pages/tools/ESGReadiness'
import IFRSReadiness from './pages/tools/IFRSReadiness'
import QNV2030Tool from './pages/tools/QNV2030Tool'
import CarbonFootprint from './pages/tools/CarbonFootprint'
import EIATool from './pages/tools/EIATool'
import CorporateGovernance from './pages/tools/CorporateGovernance'
import QSEAlignment from './pages/tools/QSEAlignment'
import ESMSTool from './pages/tools/ESMSTool'
import ESIATool from './pages/tools/ESIATool'
import GuidesPage from './pages/GuidesPage'
import ResourcesPage from './pages/ResourcesPage'
import ContactPage from './pages/ContactPage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import ResourcesAdmin from './pages/admin/ResourcesAdmin'
import GuidesAdmin from './pages/admin/GuidesAdmin'

// Canvases redirect to EcoStart-up
function CanvasRedirect() {
  window.location.href = 'https://ecostart-up.vercel.app/canvases'
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            {/* Public standalone pages */}
            <Route path="/" element={<HomePage />} />
            {/* Auth pages — hidden from nav but kept for admin access */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* App shell — all tool pages */}
            <Route element={<AppLayout />}>
              <Route path="/tools"                        element={<ToolsPage />} />
              <Route path="/tools/esg-readiness"          element={<ESGReadiness />} />
              <Route path="/tools/ifrs-readiness"         element={<IFRSReadiness />} />
              <Route path="/tools/qnv2030"                element={<QNV2030Tool />} />
              <Route path="/tools/carbon-footprint"       element={<CarbonFootprint />} />
              <Route path="/tools/eia"                    element={<EIATool />} />
              <Route path="/tools/corporate-governance"   element={<CorporateGovernance />} />
              <Route path="/tools/qse-esg"                element={<QSEAlignment />} />
              <Route path="/tools/esms"                   element={<ESMSTool />} />
              <Route path="/tools/esia-quality"          element={<ESIATool />} />
              <Route path="/guides"                       element={<GuidesPage />} />
              <Route path="/resources"                    element={<ResourcesPage />} />
              <Route path="/contact"                       element={<ContactPage />} />
              {/* Canvas routes redirect to EcoStart-up */}
              <Route path="/canvases"                     element={<CanvasRedirect />} />
              <Route path="/canvases/*"                   element={<CanvasRedirect />} />
            </Route>

            {/* Remove dashboard — no auth required on this hub */}
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />

            {/* Admin panel — standalone, no AppLayout */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Navigate to="/admin/resources" replace />} />
              <Route path="/admin/resources" element={<ResourcesAdmin />} />
              <Route path="/admin/guides" element={<GuidesAdmin />} />
            </Route>
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}