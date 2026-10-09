import ESGPulseLayout from '../../components/ui/ESGPulseLayout'
import { Shield, Users, BarChart2, FileText, Target } from 'lucide-react'

const SECTIONS = [
  {
    key: 'board', label: 'Board Structure & Composition', weight: 0.20,
    icon: Users, color: '#0FA3B1',
    questions: [
      'Does your board have a majority of independent non-executive directors?',
      'Is there a formal board diversity policy covering gender, nationality, and skills?',
      'Does your board conduct an annual formal performance evaluation?',
      'Are board director terms and tenure limits clearly defined and adhered to?',
      'Does your board have a dedicated audit committee with independent financial expertise?',
    ]
  },
  {
    key: 'executive', label: 'Executive Oversight & Accountability', weight: 0.20,
    icon: Target, color: '#3B82F6',
    questions: [
      'Is CEO and chairperson role separation maintained?',
      'Are executive compensation packages linked to long-term performance metrics?',
      'Is there a formal succession planning process for senior leadership?',
      'Are related-party transactions disclosed and independently reviewed?',
      'Does your organisation have a formal delegation of authority framework?',
    ]
  },
  {
    key: 'risk', label: 'Risk Management & Internal Controls', weight: 0.20,
    icon: Shield, color: '#F59E0B',
    questions: [
      'Is there a board-level risk committee overseeing enterprise risk management?',
      'Do you have a documented risk appetite statement approved by the board?',
      'Is there an independent internal audit function reporting directly to the audit committee?',
      'Are cybersecurity and data governance risks formally managed and reported to the board?',
      'Do you conduct regular stress testing and scenario analysis for key risks?',
    ]
  },
  {
    key: 'transparency', label: 'Transparency & Disclosure', weight: 0.20,
    icon: FileText, color: '#8B5CF6',
    questions: [
      'Do you publish an annual corporate governance report aligned to QSE or QFCRA standards?',
      'Is ownership structure, including beneficial ownership, fully disclosed?',
      'Are material risks and uncertainties disclosed in a timely and transparent manner?',
      'Is there a formal investor relations programme with regular structured communications?',
      'Do you publish a formal anti-bribery and corruption policy with annual compliance reporting?',
    ]
  },
  {
    key: 'shareholder', label: 'Shareholder Rights & Engagement', weight: 0.20,
    icon: BarChart2, color: '#2ECC71',
    questions: [
      'Are minority shareholder rights formally protected in your governance framework?',
      'Is there a formal shareholder engagement and voting policy?',
      'Are AGMs conducted transparently with adequate notice and shareholder access?',
      'Is there a clear and consistent dividend policy communicated to shareholders?',
    ]
  },
]

export default function CorporateGovernance() {
  return (
    <ESGPulseLayout
      toolName="Sustainable Corporate Governance Index"
      description="Assess your organisation's corporate governance maturity across board structure, executive oversight, risk management, transparency, and shareholder rights — aligned to Qatar QSE and QFCRA governance requirements."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer-eo0e.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
      logoIcon={Shield}
      toolSlug="corporate_governance"
    />
  )
}