import { useState, useEffect } from 'react'
import { ExternalLink, Download, FileText, Globe } from 'lucide-react'

const TYPE_ICON = {
  Standard: <FileText className="w-4 h-4" />,
  PDF: <Download className="w-4 h-4" />,
  Platform: <Globe className="w-4 h-4" />,
  Guide: <FileText className="w-4 h-4" />,
  Guidance: <FileText className="w-4 h-4" />,
  Reference: <FileText className="w-4 h-4" />,
}

const TYPE_STYLES = {
  Standard: 'bg-emerald-100 text-emerald-700',
  PDF: 'bg-red-100 text-red-700',
  Platform: 'bg-blue-100 text-blue-700',
  Guide: 'bg-purple-100 text-purple-700',
  Guidance: 'bg-amber-100 text-amber-700',
  Reference: 'bg-slate-100 text-slate-600',
}

const COLOR_STYLES = {
  emerald: { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  blue:    { dot: 'bg-blue-500',    badge: 'bg-blue-50 text-blue-700 border-blue-200'          },
  purple:  { dot: 'bg-purple-500',  badge: 'bg-purple-50 text-purple-700 border-purple-200'    },
}

function normaliseColor(color) {
  if (color === 'emerald' || color === 'blue' || color === 'purple') return color
  return 'emerald'
}

export default function ResourcesPage() {
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
    fetch(`${apiUrl}/api/content/resources/`)
      .then(res => {
        if (!res.ok) throw new Error('API error')
        return res.json()
      })
      .then(data => {
        // data is an object keyed by slug; convert to array for rendering
        const list = Object.values(data).map(group => ({
          category: group.category,
          color: normaliseColor(group.color),
          items: (group.items || []).map(item => ({
            title: item.title,
            description: item.description,
            url: item.url,
            type: item.item_type,
            source: item.source,
          })),
        }))
        setSections(list)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Resources & References</h1>
        <p className="text-gray-500">Official standards, regulatory documents, and reference platforms for ESG compliance in Qatar and globally.</p>
      </div>

      {loading && (
        <p className="text-gray-400 text-sm py-8 text-center">Loading resources…</p>
      )}

      {error && (
        <p className="text-gray-500 text-sm py-8 text-center">Unable to load resources. Please try again later.</p>
      )}

      {!loading && !error && (
        <div className="space-y-10">
          {sections.map(section => {
            const styles = COLOR_STYLES[section.color] || COLOR_STYLES.emerald
            return (
              <div key={section.category}>
                <div className="flex items-center gap-3 mb-5">
                  <span className={`w-3 h-3 rounded-full ${styles.dot}`} />
                  <h2 className="text-xl font-bold text-slate-900">{section.category}</h2>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${styles.badge}`}>
                    {section.items.length} documents
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {section.items.map((item, i) => (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-emerald-200 transition-all flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${TYPE_STYLES[item.type] || TYPE_STYLES.Guide}`}>
                          {TYPE_ICON[item.type]}
                          {item.type}
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transition-colors flex-shrink-0 mt-0.5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm leading-snug group-hover:text-emerald-700 transition-colors mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex items-center gap-1.5 mt-auto pt-2 border-t border-gray-50">
                        <Globe className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400 font-medium">{item.source}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-12 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
        <h3 className="font-bold text-emerald-800 mb-2">Need a resource that's not listed here?</h3>
        <p className="text-sm text-emerald-700">These resources are curated and updated regularly. All links open in a new tab and point directly to the original source document or platform.</p>
      </div>
    </div>
  )
}
