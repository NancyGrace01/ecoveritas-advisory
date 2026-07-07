import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded bg-emerald-500 flex items-center justify-center font-bold text-xs text-white">EV</div>
              <span className="text-white font-semibold">Ecoveritas Advisory</span>
            </div>
            <p className="text-sm leading-relaxed">Your central hub for ESG advisory, sustainability tools, and Qatar/GCC compliance resources.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">ESG Tools</h4>
            <ul className="space-y-2 text-sm">
              {[['ESG Readiness Score','/tools/esg-readiness'],['IFRS S1 & S2','/tools/ifrs-readiness'],['QNV2030 Alignment','/tools/qnv2030'],['Carbon Footprint','/tools/carbon-footprint']].map(([l,p]) => (
                <li key={p}><Link to={p} className="hover:text-emerald-400 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Platforms</h4>
            <ul className="space-y-2 text-sm">
              {[['Ecoreporting','https://ecoreporting.org'],['EcoGap Analyzer','#'],['EcoStart-up','#']].map(([l,p]) => (
                <li key={l}><a href={p} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Company</h4>
            <ul className="space-y-2 text-sm">
              {[['Guides','/guides'],['Resources','/resources'],['Features','/features']].map(([l,p]) => (
                <li key={p}><Link to={p} className="hover:text-emerald-400 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-xs gap-2">
          <span>© {new Date().getFullYear()} Ecoveritas Advisory. All rights reserved.</span>
          <span className="text-emerald-500">Empowering sustainable business in Qatar & the GCC</span>
        </div>
      </div>
    </footer>
  )
}