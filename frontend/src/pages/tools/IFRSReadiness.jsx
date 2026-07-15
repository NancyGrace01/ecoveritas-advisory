import ESGPulseLayout from '../../components/ui/ESGPulseLayout'
import { FileText, Shield, BarChart2 } from 'lucide-react'

const SECTIONS = [
  {
    key: 's1', label: 'IFRS S1 — General Sustainability', weight: 0.40,
    icon: FileText, color: '#2ECC71',
    questions: [
      'Does your board have a formal sustainability governance structure?',
      'Have you identified sustainability-related risks and opportunities relevant to your business model?',
      'Do you have a process for identifying material sustainability topics?',
      'Are sustainability risks integrated into your enterprise risk management framework?',
      'Do you disclose sustainability metrics and targets with defined baselines?',
      'Is your sustainability information reviewed and approved by the board?',
    ]
  },
  {
    key: 's2', label: 'IFRS S2 — Climate Disclosures', weight: 0.40,
    icon: Shield, color: '#0FA3B1',
    questions: [
      'Have you conducted physical and transition climate risk scenario analysis?',
      'Do you disclose Scope 1, 2, and material Scope 3 GHG emissions?',
      'Has your organisation set a net-zero or science-based emissions reduction target?',
      'Do you have a climate transition plan with milestones and actions?',
      'Are climate risks and opportunities quantified in financial terms where material?',
      'Is your climate data verified by an independent third party?',
    ]
  },
  {
    key: 'rq', label: 'Reporting Quality', weight: 0.20,
    icon: BarChart2, color: '#8B5CF6',
    questions: [
      'Do you publish an annual sustainability report aligned to a recognised framework (GRI, SASB, TCFD)?',
      'Is your sustainability report published within 6 months of financial year end?',
      'Do you provide restated historical sustainability data to enable trend analysis?',
      'Are your sustainability disclosures integrated with your financial reporting?',
      'Do you have documented data collection and quality assurance processes for sustainability metrics?',
    ]
  },
]

export default function IFRSReadiness() {
  return (
    <ESGPulseLayout
      toolName="IFRS S1 & S2 Readiness"
      description="Evaluate your organisation's readiness for IFRS Sustainability Disclosure Standards. Covers General Sustainability Disclosures (S1), Climate Disclosures (S2), and reporting quality. Results update in real-time."
      sections={SECTIONS}
      ctaUrl="https://ecoreporting.org"
      ctaLabel="Start Free Trial on Ecoreporting"
      platform="Ecoreporting"
      logoIcon={FileText}
    />
  )
}