import ScrollToTop from './components/ui/ScrollToTop'
import NotFoundPage from './pages/NotFoundPage'
import { ToastProvider } from './context/ToastContext'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import AppLayout from './components/layout/AppLayout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ToolsPage from './pages/ToolsPage'
import ESGReadiness from './pages/tools/ESGReadiness'
import IFRSReadiness from './pages/tools/IFRSReadiness'
import QNV2030Tool from './pages/tools/QNV2030Tool'
import CarbonFootprint from './pages/tools/CarbonFootprint'
import EIATool from './pages/tools/EIATool'
import CorporateGovernance from './pages/tools/CorporateGovernance'
import QDBSMEAlignment from './pages/tools/QDBSMEAlignment'
import QSEAlignment from './pages/tools/QSEAlignment'
import ESMSTool from './pages/tools/ESMSTool'
import GuidesPage from './pages/GuidesPage'
import ResourcesPage from './pages/ResourcesPage'
import FeaturesPage from './pages/FeaturesPage'
import CanvasPage from './pages/canvases/CanvasPage'

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0A0A0F' }}>
      <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#2ECC71', borderTopColor: 'transparent' }} />
    </div>
  )
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            {/* Public standalone pages — no shell */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* App shell wraps all other pages */}
            <Route element={<AppLayout />}>
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/tools/esg-readiness" element={<ESGReadiness />} />
              <Route path="/tools/ifrs-readiness" element={<IFRSReadiness />} />
              <Route path="/tools/qnv2030" element={<QNV2030Tool />} />
              <Route path="/tools/carbon-footprint" element={<CarbonFootprint />} />
              <Route path="/tools/eia" element={<EIATool />} />
              <Route path="/tools/corporate-governance" element={<CorporateGovernance />} />
              <Route path="/tools/qdb-sme" element={<QDBSMEAlignment />} />
              <Route path="/tools/qse" element={<QSEAlignment />} />
              <Route path="/tools/esms" element={<ESMSTool />} />
              <Route path="/tools/canvas/:canvasKey" element={<CanvasPage />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}