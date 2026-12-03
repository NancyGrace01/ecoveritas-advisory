import { useState } from 'react'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
         BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import { Download, TrendingUp, Award, Lightbulb, Eye, FileSpreadsheet } from 'lucide-react'
import PreviewModal from '../ui/PreviewModal'
import { exportToolReportPDF } from '../../utils/exportUtils'
import { exportToolResultExcel, exportCarbonFootprintExcel } from '../../utils/excelUtils'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from 'react-i18next'

const COLORS = ['#2ECC71','#1ABC9C','#3498DB','#9B59B6','#E67E22','#E74C3C','#F39C12','#27AE60']

// Normalize result to handle both live shape { maturity: {label,description} }
// and stored/preloaded shape { maturity_level: "...", maturity_description: "..." }
function normalizeResult(result) {
  if (!result) return result
  if (result.maturity && typeof result.maturity === 'object' && result.maturity.label) {
    return result // already correct shape
  }
  return {
    ...result,
    maturity: {
      label:       result.maturity_level       || result.maturity || 'Developing',
      description: result.maturity_description || '',
      color:       result.maturity_color       || '#64748B',
    }
  }
}

export default function ScoreDashboard({ result: rawResult, toolName, accent = 'emerald' }) {
  const { user } = useAuth()
  const { t } = useTranslation()
  const [previewOpen, setPreviewOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [exportingXlsx, setExportingXlsx] = useState(false)

  if (!rawResult) return null

  const result = normalizeResult(rawResult)
  const { score, domain_scores, maturity, improvement_tips } = result
  const isCarbonTool = result.domain_scores?.total !== undefined

  // Build org name from user profile
  const orgName = user?.company_name || user?.organisation_name || user?.organisation_name
    || (user?.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : '')
    || user?.email || ''

  const domainData = isCarbonTool ? [] : Object.entries(domain_scores || {}).map(([k, v]) => ({
    name: typeof v === 'object' ? (v.label || k.replace(/_/g,' ')) : k.replace(/_/g,' '),
    value: typeof v === 'object' ? (v.percentage || 0) : (typeof v === 'number' ? v * 20 : 0),
    short: (typeof v === 'object' ? (v.label || k) : k).replace(/_/g,' ').split(' ')[0],
  }))

  const accentText  = accent === 'teal' ? 'text-teal-400'    : 'text-emerald-400'
  const accentLight = accent === 'teal' ? 'bg-teal-100 text-teal-700' : 'bg-emerald-100 text-emerald-700'
  const accentBtn   = accent === 'teal' ? 'bg-teal-600 hover:bg-teal-700' : 'bg-emerald-500 hover:bg-emerald-600'
  const accentStroke = accent === 'teal' ? '#0FA3B1' : '#2ECC71'

  const handleExportPDF = async () => {
    setExporting(true)
    try {
      await exportToolReportPDF({
        toolName,
        result,
        orgName,
        accentColor: accent === 'teal' ? '#0FA3B1' : null,
      })
    } catch (e) { console.error(e) }
    finally { setExporting(false) }
  }

  const handleExportExcel = async () => {
    setExportingXlsx(true)
    try {
      if (isCarbonTool) exportCarbonFootprintExcel({ result })
      else exportToolResultExcel({ toolName, result })
    } catch (e) { console.error(e) }
    finally { setExportingXlsx(false) }
  }

  return (
    <>
      <div className="space-y-6">
        {/* Score header */}
        <div className="bg-slate-900 rounded-2xl p-8 text-white text-center">
          <p className="text-gray-400 text-sm mb-2">{toolName}</p>
          {isCarbonTool ? (
            <div>
              <div className={`text-5xl font-bold mb-1 ${accentText}`}>
                {domain_scores?.total?.toLocaleString()} <span className="text-2xl">kg CO₂e</span>
              </div>
              <p className="text-gray-300">{t('score_dashboard.total_carbon')}</p>
            </div>
          ) : (
            <div>
              <div className={`text-6xl font-bold mb-2 ${accentText}`}>
                {score?.toFixed(1)}<span className="text-3xl text-gray-400">%</span>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold ${accentLight}`}>
                <Award className="w-4 h-4" /> {maturity?.label}
              </div>
              <p className="text-gray-400 text-sm mt-2">{maturity?.description}</p>
            </div>
          )}
        </div>

        {/* Domain breakdown charts */}
        {!isCarbonTool && domainData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-500" /> {t('score_dashboard.domain_breakdown')}
              </h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={domainData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" domain={[0,100]} tick={{ fontSize: 11 }} tickFormatter={v => v + '%'} />
                  <YAxis type="category" dataKey="short" tick={{ fontSize: 11 }} width={70} />
                  <Tooltip formatter={v => v.toFixed(1) + '%'} />
                  <Bar dataKey="value" radius={[0,4,4,0]}>
                    {domainData.map((_,i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-slate-800 mb-4">{t('score_dashboard.radar_view')}</h3>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={domainData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="short" tick={{ fontSize: 10 }} />
                  <Radar name={t('score_dashboard.score')} dataKey="value" stroke={accentStroke} fill={accentStroke} fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Carbon scopes */}
        {isCarbonTool && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-slate-800 mb-4">{t('score_dashboard.emissions_by_scope')}</h3>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[['Scope 1', domain_scores.scope1, '#E74C3C'],
                ['Scope 2', domain_scores.scope2, '#E67E22'],
                ['Scope 3', domain_scores.scope3, '#3498DB']].map(([l,v,c]) => (
                <div key={l} className="text-center p-4 rounded-xl" style={{ backgroundColor: c + '15' }}>
                  <div className="text-2xl font-bold" style={{ color: c }}>{v?.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 mt-1">{l} (kg CO₂e)</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Improvement tips */}
        {improvement_tips?.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" /> {t('score_dashboard.improvement_tips')}
            </h3>
            <ul className="space-y-3">
              {improvement_tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-700">
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full ${accentLight} flex items-center justify-center text-xs font-bold`}>{i+1}</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap justify-end gap-3">
          <button onClick={() => setPreviewOpen(true)}
            className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-slate-700 font-semibold px-5 py-2.5 rounded-xl transition-colors">
            <Eye className="w-4 h-4" /> {t('score_dashboard.preview_report')}
          </button>
          <button onClick={handleExportExcel} disabled={exportingXlsx}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors">
            <FileSpreadsheet className="w-4 h-4" /> {exportingXlsx ? t('score_dashboard.exporting') : t('score_dashboard.excel')}
          </button>
          <button onClick={handleExportPDF} disabled={exporting}
            className={`flex items-center gap-2 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors ${accentBtn}`}>
            <Download className="w-4 h-4" /> {exporting ? t('score_dashboard.exporting') : t('score_dashboard.pdf_report')}
          </button>
        </div>
      </div>

      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        type="tool"
        title={toolName}
        accent={accent}
        data={{ result, toolName }}
        onExportPDF={handleExportPDF}
        onExportExcel={handleExportExcel}
      />
    </>
  )
}