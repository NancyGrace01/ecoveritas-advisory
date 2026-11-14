import { useState, useEffect } from 'react'
import { ExternalLink, FileText } from 'lucide-react'

const TYPE_STYLES = {
  Article:   'bg-emerald-100 text-emerald-700',
  Reference: 'bg-blue-100 text-blue-700',
  Video:     'bg-purple-100 text-purple-700',
  Guide:     'bg-amber-100 text-amber-700',
}

const COLOR_STYLES = {
  emerald: { header: 'bg-emerald-600', badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
  blue:    { header: 'bg-blue-700',    badge: 'bg-blue-100 text-blue-700',        dot: 'bg-blue-500'    },
  purple:  { header: 'bg-purple-700',  badge: 'bg-purple-100 text-purple-700',    dot: 'bg-purple-500'  },
}

function normaliseColor(color) {
  if (color === 'emerald' || color === 'blue' || color === 'purple') return color
  return 'emerald'
}

export default function GuidesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
    fetch(`${apiUrl}/content/guides/`)
      .then(res => {
        if (!res.ok) throw new Error('API error')
        return res.json()
      })
      .then(data => {
        const list = Object.values(data).map(group => ({
          key: group.category.toLowerCase().replace(/\s+/g, '_'),
          label: group.category,
          color: normaliseColor(group.color),
          articles: (group.items || []).map(item => ({
            title: item.title,
            description: item.description,
            url: item.url,
            type: item.item_type,
            source: item.source,
          })),
        }))
        setCategories(list)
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
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Guides & Learning</h1>
        <p className="text-gray-500">Curated articles and reference documents to support your ESG journey — from regulatory frameworks to strategy implementation.</p>
      </div>

      {loading && (
        <p className="text-gray-400 text-sm py-8 text-center">Loading guides…</p>
      )}

      {error && (
        <p className="text-gray-500 text-sm py-8 text-center">Unable to load guides. Please try again later.</p>
      )}

      {!loading && !error && (
        <div className="space-y-10">
          {categories.map(cat => {
            const styles = COLOR_STYLES[cat.color] || COLOR_STYLES.emerald
            return (
              <div key={cat.key}>
                <div className="flex items-center gap-3 mb-5">
                  <span className={`w-3 h-3 rounded-full ${styles.dot}`} />
                  <h2 className="text-xl font-bold text-slate-900">{cat.label}</h2>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${styles.badge}`}>
                    {cat.articles.length} resources
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cat.articles.map((article, i) => (
                    <a
                      key={i}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-emerald-200 transition-all flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${TYPE_STYLES[article.type] || TYPE_STYLES.Article}`}>
                          {article.type}
                        </span>
                        <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transition-colors flex-shrink-0 mt-0.5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm leading-snug group-hover:text-emerald-700 transition-colors mb-1">
                          {article.title}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed">{article.description}</p>
                      </div>
                      <div className="flex items-center gap-1.5 mt-auto pt-2 border-t border-gray-50">
                        <FileText className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400 font-medium">{article.source}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
