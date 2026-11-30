import { Link } from 'react-router-dom'
import { Home, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-extrabold text-emerald-500 mb-4">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">{t('not_found.title')}</h1>
        <p className="text-gray-500 mb-8">{t('not_found.desc')}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            <Home className="w-4 h-4" /> {t('not_found.go_home')}
          </Link>
          <Link to="/tools" className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            {t('not_found.free_tools')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
