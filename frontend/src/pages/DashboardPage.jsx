import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../utils/api'
import { BarChart2, FileText, TrendingUp, Plus, ChevronRight, Clock } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/tools/dashboard/').then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  const TOOL_LABELS = {
    esg_readiness:    'ESG Readiness Score',
    ifrs_readiness:   'IFRS S1 & S2 Readiness',
    qnv2030:          'QNV2030 Alignment',
    carbon_footprint: 'Carbon Footprint',
    eia:              'Environmental Impact Assessment',
  }

  const TOOL_ROUTES = {
    esg_readiness:    '/tools/esg-readiness',
    ifrs_readiness:   '/tools/ifrs-readiness',
    qnv2030:          '/tools/qnv2030',
    carbon_footprint: '/tools/carbon-footprint',
    eia:              '/tools/eia',
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.first_name || user?.email} 👋</h1>
        <p className="text-gray-500 mt-1">Here's your ESG progress overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          ['Tools Completed', data?.stats?.total_tools_completed ?? '—', BarChart2, 'emerald'],
          ['Canvases Saved',  data?.stats?.total_canvases_saved  ?? '—', FileText,  'teal'],
          ['Platforms', '3', TrendingUp, 'blue'],
        ].map(([l, v, Icon, c]) => (
          <div key={l} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-${c}-100 flex items-center justify-center`}>
              <Icon className={`w-6 h-6 text-${c}-600`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{loading ? '...' : v}</div>
              <div className="text-sm text-gray-500">{l}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent tool results */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900">Recent Assessments</h2>
            <Link to="/tools" className="text-sm text-emerald-600 hover:underline flex items-center gap-1">
              Take a tool <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          {loading ? (
            <div className="text-sm text-gray-400">Loading...</div>
          ) : data?.tool_results?.length ? (
            <ul className="space-y-3">
              {data.tool_results.map(r => (
                <li
                  key={r.id}
                  onClick={() => {
                    const route = TOOL_ROUTES[r.tool_key]
                    if (route) navigate(route, { state: { preloadedResult: r } })
                  }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-emerald-50 hover:border-emerald-100 border border-transparent transition-colors"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{TOOL_LABELS[r.tool_key] || r.tool_key}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {new Date(r.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <div>
                      <div className="text-lg font-bold text-emerald-600">{r.score?.toFixed(1)}%</div>
                      <div className="text-xs text-gray-500">{r.maturity_level}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm mb-4">No assessments yet</p>
              <Link to="/tools" className="inline-flex items-center gap-2 bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-emerald-600 transition-colors">
                <Plus className="w-4 h-4" /> Take your first assessment
              </Link>
            </div>
          )}
        </div>

        {/* Saved canvases */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-900">Saved Canvases</h2>
            <Link to="/tools#canvases" className="text-sm text-emerald-600 hover:underline flex items-center gap-1">
              Browse canvases <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          {loading ? (
            <div className="text-sm text-gray-400">Loading...</div>
          ) : data?.canvas_results?.length ? (
            <ul className="space-y-3">
              {data.canvas_results.map(c => (
                <li
                  key={c.id}
                  onClick={() => navigate(`/canvases/${c.canvas_key}`, { state: { savedCanvas: c } })}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-teal-50 hover:border-teal-100 border border-transparent transition-colors"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{c.title}</div>
                    <div className="text-xs text-gray-500">{c.canvas_key.replace(/_/g, ' ')}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {new Date(c.updated_at).toLocaleDateString()}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm mb-4">No canvases saved yet</p>
              <Link to="/tools#canvases" className="inline-flex items-center gap-2 bg-teal-500 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-teal-600 transition-colors">
                <Plus className="w-4 h-4" /> Start a canvas
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick access */}
      <div className="mt-6 bg-slate-900 rounded-2xl p-6 text-white">
        <h2 className="font-bold mb-4">Quick Access — Free Tools</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Object.entries(TOOL_LABELS).map(([k, l]) => (
            <Link key={k} to={TOOL_ROUTES[k]}
              className="bg-slate-800 hover:bg-slate-700 rounded-xl p-3 text-center text-xs font-medium text-gray-300 hover:text-white transition-colors">
              {l}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
