import { ExternalLink, BookOpen, FileText } from 'lucide-react'

const CATEGORIES = [
  {
    key: 'ifrs',
    label: 'IFRS S1 & S2',
    color: 'emerald',
    articles: [
      {
        title: 'IFRS S1: General Requirements — Official Standard',
        description: 'The official IFRS Foundation page for IFRS S1, including the full standard text, amendments, and implementation guidance.',
        url: 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/',
        source: 'IFRS Foundation',
        type: 'Reference',
      },
      {
        title: 'IFRS S2: Climate-related Disclosures — Official Standard',
        description: 'The official IFRS Foundation page for IFRS S2, covering climate-related risks, scenario analysis, GHG metrics, and transition plans.',
        url: 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/',
        source: 'IFRS Foundation',
        type: 'Reference',
      },
      {
        title: 'ISSB Standards vs GRI: Key Differences Explained',
        description: 'Grant Thornton\'s comprehensive overview of IFRS S1 and S2, comparing investor-focused sustainability disclosures against the GRI framework.',
        url: 'https://www.grantthornton.global/en/insights/articles/overview-of-ifrs-s1-and-ifrs-s2/',
        source: 'Grant Thornton',
        type: 'Article',
      },
      {
        title: 'What are IFRS S1 and S2? Key Differences, Deadlines, and Who It Applies To',
        description: 'A clear, practical explainer on both standards — what they require, who must comply, and how they differ from TCFD and CSRD.',
        url: 'https://www.mitigasolutions.com/blog/ifrs-s1-and-ifrs-s2',
        source: 'Mitiga Solutions',
        type: 'Article',
      },
      {
        title: 'IFRS S1 & S2: A CFO\'s Strategic Guide',
        description: 'In-depth analysis of the new IFRS Sustainability Disclosure Standards with a focus on what CFOs need to know for implementation.',
        url: 'https://www.houseblend.io/articles/ifrs-s1-s2-sustainability-disclosure-guide-cfo',
        source: 'Houseblend',
        type: 'Article',
      },
    ],
  },
  {
    key: 'qatar',
    label: 'Qatar & GCC Regulatory',
    color: 'blue',
    articles: [
      {
        title: 'QSE Sustainability & ESG — Official QSE Page',
        description: 'Qatar Stock Exchange\'s official sustainability page, including ESG guidance for listed companies and the QSE Sustainability Dashboard.',
        url: 'https://www.qe.com.qa/sustainability-and-esg',
        source: 'Qatar Stock Exchange',
        type: 'Reference',
      },
      {
        title: 'The ESG Imperative in Qatar: Why It\'s No Longer Optional',
        description: 'How Qatar\'s QSE and QCB are accelerating ESG disclosure expectations, and what businesses should do now ahead of mandatory reporting.',
        url: 'https://advisory.gord.qa/the-esg-imperative-in-qatar-why-its-no-longer-optional/',
        source: 'GORD Advisory',
        type: 'Article',
      },
      {
        title: 'Qatar National Vision 2030 — Official Document',
        description: 'The official QNV 2030 page from Qatar\'s National Planning Council — economic, social, human, and environmental development pillars.',
        url: 'https://www.npc.qa/en/QNV/pages/default.aspx',
        source: 'Qatar NPC',
        type: 'Reference',
      },
      {
        title: 'Role of QNV 2030 in Business Opportunities',
        description: 'How Qatar National Vision 2030\'s four pillars create specific business opportunities across finance, healthcare, technology, and tourism.',
        url: 'https://perfectplanqa.com/blog/role-of-qatar-national-vision-in-business-opportunities',
        source: 'PerfectPlan Qatar',
        type: 'Article',
      },
      {
        title: 'QDB ESG Guidance Manual for SMEs in Qatar',
        description: 'Qatar Development Bank\'s official ESG guidance manual for small and medium enterprises — practical framework aligned with QNV 2030.',
        url: 'https://www.qdb.qa/-/media/qdbapp/publications-pdf/esg-guidance-manual-for-smes-in-qatar-en.pdf',
        source: 'Qatar Development Bank',
        type: 'Reference',
      },
    ],
  },
  {
    key: 'strategy',
    label: 'ESG Strategy',
    color: 'purple',
    articles: [
      {
        title: 'How to Conduct a Materiality Assessment: 5 Steps',
        description: 'Thomson Reuters\' step-by-step guide to executing an ESG materiality assessment — from stakeholder mapping to prioritising material issues.',
        url: 'https://www.thomsonreuters.com/en-us/posts/investigation-fraud-and-risk/esg-materiality-assessment/',
        source: 'Thomson Reuters',
        type: 'Article',
      },
      {
        title: 'ESG Materiality Assessments: A Complete Guide',
        description: 'GEP\'s comprehensive guide to materiality assessments for procurement and supply chain teams, including stakeholder surveys and action planning.',
        url: 'https://www.gep.com/blog/strategy/esg-materiality-assessments-guide',
        source: 'GEP',
        type: 'Article',
      },
      {
        title: 'How to Set Science-Based Carbon Reduction Targets',
        description: 'The SBTi\'s official guide on setting near-term and net-zero targets aligned with the 1.5°C pathway, including the Getting Started Navigator.',
        url: 'https://sciencebasedtargets.org/how-to-set-science-based-targets',
        source: 'Science Based Targets initiative',
        type: 'Article',
      },
      {
        title: 'SBTi Explained: How to Set Credible Climate Targets',
        description: 'Ecologi\'s practical explainer on the SBTi process — from emissions inventory to target validation and ongoing progress reporting.',
        url: 'https://ecologi.com/resources/blog/science-based-targets-(sbti)-how-to-set-credible-targets',
        source: 'Ecologi',
        type: 'Article',
      },
      {
        title: 'ESG Governance: Board-Level Sustainability Framework',
        description: 'How CFOs and boards should embed ESG governance into corporate strategy, including IFRS S1/S2 implications for board-level oversight.',
        url: 'https://www.houseblend.io/articles/ifrs-s1-s2-sustainability-disclosure-guide-cfo',
        source: 'Houseblend',
        type: 'Article',
      },
    ],
  },
]

const TYPE_STYLES = {
  Article: 'bg-emerald-100 text-emerald-700',
  Reference: 'bg-blue-100 text-blue-700',
  Video: 'bg-purple-100 text-purple-700',
}

const COLOR_STYLES = {
  emerald: { header: 'bg-emerald-600', badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
  blue:    { header: 'bg-blue-700',    badge: 'bg-blue-100 text-blue-700',        dot: 'bg-blue-500'    },
  purple:  { header: 'bg-purple-700',  badge: 'bg-purple-100 text-purple-700',    dot: 'bg-purple-500'  },
}

export default function GuidesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Guides & Learning</h1>
        <p className="text-gray-500">Curated articles and reference documents to support your ESG journey — from regulatory frameworks to strategy implementation.</p>
      </div>

      <div className="space-y-10">
        {CATEGORIES.map(cat => {
          const styles = COLOR_STYLES[cat.color]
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
    </div>
  )
}
