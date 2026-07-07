import ScrollToTop from './components/ui/ScrollToTop'
import NotFoundPage from './pages/NotFoundPage'
import { ToastProvider } from './context/ToastContext'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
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
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* No-navbar auth pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Main layout */}
          <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
          <Route path="/tools" element={<MainLayout><ToolsPage /></MainLayout>} />
          <Route path="/tools/esg-readiness" element={<MainLayout><ESGReadiness /></MainLayout>} />
          <Route path="/tools/ifrs-readiness" element={<MainLayout><IFRSReadiness /></MainLayout>} />
          <Route path="/tools/qnv2030" element={<MainLayout><QNV2030Tool /></MainLayout>} />
          <Route path="/tools/carbon-footprint" element={<MainLayout><CarbonFootprint /></MainLayout>} />
          <Route path="/tools/eia" element={<MainLayout><EIATool /></MainLayout>} />
          <Route path="/tools/corporate-governance" element={<MainLayout><CorporateGovernance /></MainLayout>} />
          <Route path="/tools/qdb-sme" element={<MainLayout><QDBSMEAlignment /></MainLayout>} />
          <Route path="/tools/qse" element={<MainLayout><QSEAlignment /></MainLayout>} />
          <Route path="/tools/esms" element={<MainLayout><ESMSTool /></MainLayout>} />
          <Route path="/tools/canvas/:canvasKey" element={<MainLayout><CanvasPage /></MainLayout>} />
          <Route path="/guides" element={<MainLayout><GuidesPage /></MainLayout>} />
          <Route path="/resources" element={<MainLayout><ResourcesPage /></MainLayout>} />
          <Route path="/features" element={<MainLayout><FeaturesPage /></MainLayout>} />

          {/* Protected */}
          <Route path="/dashboard" element={<MainLayout><ProtectedRoute><DashboardPage /></ProtectedRoute></MainLayout>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
