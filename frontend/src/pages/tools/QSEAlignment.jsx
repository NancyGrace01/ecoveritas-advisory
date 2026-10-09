import ESGPulseLayout from '../../components/ui/ESGPulseLayout'
import { BarChart2, Leaf, Users, Shield } from 'lucide-react'

const SECTIONS = [
  {
    key: 'disclosure', label: 'QSE ESG Disclosure Requirements', weight: 0.25,
    icon: BarChart2, color: '#0FA3B1',
    questions: [
      'Does your organisation publish an annual ESG report meeting QSE disclosure requirements?',
      'Do you disclose quantitative ESG metrics with prior year comparatives?',
      'Is your ESG data verified or assured by an independent third party?',
      'Do you disclose ESG risks and opportunities in your annual report?',
      'Are your ESG disclosures aligned with at least one recognised international framework (GRI, SASB, TCFD)?',
    ]
  },
  {
    key: 'environmental', label: 'Environmental Performance', weight: 0.25,
    icon: Leaf, color: '#2ECC71',
    questions: [
      'Do you disclose total GHG emissions (Scope 1 and 2) as required by QSE ESG guidelines?',
      'Do you track and disclose energy consumption and energy intensity metrics?',
      'Are water consumption and water recycling rates tracked and disclosed?',
      'Do you have a formal target to reduce your environmental footprint over time?',
      'Are waste generation, disposal, and recycling rates disclosed?',
    ]
  },
  {
    key: 'social', label: 'Social Performance', weight: 0.25,
    icon: Users, color: '#3B82F6',
    questions: [
      'Do you disclose workforce composition data including gender and nationality breakdown?',
      'Is your Qatarisation (nationalisation) ratio tracked and disclosed?',
      'Are employee training hours and investment per employee disclosed?',
      'Do you disclose health and safety performance including LTIFR and fatalities?',
      'Is employee turnover rate tracked and disclosed annually?',
    ]
  },
  {
    key: 'governance', label: 'Governance for QSE Compliance', weight: 0.25,
    icon: Shield, color: '#8B5CF6',
    questions: [
      'Does your board have a sustainability or ESG committee as recommended by QSE?',
      'Is ESG performance linked to executive remuneration?',
      'Do you have a documented ESG strategy approved by the board?',
      'Are ESG KPIs formally tracked and reported to the board on a regular basis?',
      'Is there a formal process for ESG stakeholder engagement and materiality assessment?',
    ]
  },
]

export default function QSEAlignment() {
  return (
    <ESGPulseLayout
      toolName="Qatar Stock Exchange ESG Alignment & Readiness"
      description="Evaluate your organisation's alignment with Qatar Stock Exchange ESG Disclosure Guidelines across environmental performance, social metrics, governance, and disclosure quality."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer-eo0e.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
      logoIcon={BarChart2}
      toolSlug="qse"
    />
  )
}