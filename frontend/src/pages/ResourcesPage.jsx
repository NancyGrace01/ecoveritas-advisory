import { ExternalLink, Download, FileText, Globe } from 'lucide-react'

const RESOURCES = [
  {
    category: 'IFRS Standards',
    color: 'emerald',
    items: [
      {
        title: 'IFRS S1 Standard — Official Text',
        description: 'Full standard text for IFRS S1 General Requirements for Disclosure of Sustainability-related Financial Information.',
        url: 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/',
        type: 'Standard',
        source: 'IFRS Foundation',
      },
      {
        title: 'IFRS S2 Standard — Official Text',
        description: 'Full standard text for IFRS S2 Climate-related Disclosures, including GHG metrics, scenario analysis, and transition plan requirements.',
        url: 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/',
        type: 'Standard',
        source: 'IFRS Foundation',
      },
      {
        title: 'Introduction to ISSB & IFRS Sustainability Standards',
        description: 'Knowledge hub overview comparing IFRS S1/S2 with TCFD recommendations and SASB industry guidance.',
        url: 'https://www.ifrs.org/sustainability/knowledge-hub/introduction-to-issb-and-ifrs-sustainability-disclosure-standards/',
        type: 'Guide',
        source: 'IFRS Foundation',
      },
    ],
  },
  {
    category: 'Qatar Regulatory',
    color: 'blue',
    items: [
      {
        title: 'QSE ESG Guidance Document',
        description: 'Qatar Stock Exchange official ESG guidance and reporting initiative page for listed companies.',
        url: 'https://www.qe.com.qa/esg-del',
        type: 'Guidance',
        source: 'Qatar Stock Exchange',
      },
      {
        title: 'QSE Sustainability Dashboard',
        description: 'Live platform where QSE-listed companies record and monitor their ESG performance and sustainability disclosures.',
        url: 'https://qse.arabsustainability.com/',
        type: 'Platform',
        source: 'Qatar Stock Exchange',
      },
      {
        title: 'QDB ESG Guidance Manual for SMEs',
        description: 'Qatar Development Bank\'s official ESG guidance manual — practical ESG framework for SMEs aligned with QNV 2030, QSE, and QCB requirements.',
        url: 'https://www.qdb.qa/-/media/qdbapp/publications-pdf/esg-guidance-manual-for-smes-in-qatar-en.pdf',
        type: 'PDF',
        source: 'Qatar Development Bank',
      },
      {
        title: 'Qatar National Vision 2030 — Official Document',
        description: 'The full QNV 2030 framework from Qatar\'s National Planning Council, covering all four development pillars.',
        url: 'https://www.npc.qa/en/QNV/pages/default.aspx',
        type: 'Reference',
        source: 'Qatar NPC',
      },
    ],
  },
  {
    category: 'Global Standards',
    color: 'purple',
    items: [
      {
        title: 'SBTi Corporate Net-Zero Standard',
        description: 'Science Based Targets initiative standards and guidance for setting near-term and net-zero emissions targets aligned with the 1.5°C pathway.',
        url: 'https://sciencebasedtargets.org/standards-and-guidance',
        type: 'Standard',
        source: 'SBTi',
      },
      {
        title: 'GRI Universal Standards 2021',
        description: 'Global Reporting Initiative\'s universal sustainability reporting standards — the most widely used ESG disclosure framework globally.',
        url: 'https://www.globalreporting.org/standards/',
        type: 'Standard',
        source: 'GRI',
      },
      {
        title: 'KPMG: IFRS S1 & S2 — Navigating the Standards',
        description: 'Detailed analysis of IFRS S1/S2 requirements, TCFD alignment, and practical implementation guidance for companies.',
        url: 'https://kpmg.com/ch/en/services/audit/esg-reporting-assurance/ifrs-s1-s2.html',
        type: 'Guide',
        source: 'KPMG',
      },
      {
        title: 'Greenplaces: QSE ESG Reporting Requirements',
        description: 'Overview of Qatar Stock Exchange ESG reporting requirements, KPIs, and the roadmap toward mandatory ISSB-aligned disclosure.',
        url: 'https://greenplaces.com/regulation/qse-esg-reporting/',
        type: 'Guide',
        source: 'Greenplaces',
      },
    ],
  },
]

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

export default function ResourcesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Resources & References</h1>
        <p className="text-gray-500">Official standards, regulatory documents, and reference platforms for ESG compliance in Qatar and globally.</p>
      </div>

      <div className="space-y-10">
        {RESOURCES.map(section => {
          const styles = COLOR_STYLES[section.color]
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

      <div className="mt-12 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
        <h3 className="font-bold text-emerald-800 mb-2">Need a resource that's not listed here?</h3>
        <p className="text-sm text-emerald-700">These resources are curated and updated regularly. All links open in a new tab and point directly to the original source document or platform.</p>
      </div>
    </div>
  )
}
