import ESGPulseLayout from '../../components/ui/ESGPulseLayout'
import { FileText, Shield, BarChart2, Users, Leaf } from 'lucide-react'

const SECTIONS = [
  {
    key: 'policy', label: 'Policy & Commitment', weight: 0.20,
    icon: FileText, color: '#0FA3B1',
    questions: [
      'Does your organisation have a formal Environmental and Social Management System (ESMS) policy?',
      'Is the ESMS policy approved at board or senior executive level?',
      'Are environmental and social responsibilities formally assigned to specific roles?',
      'Is the ESMS policy publicly available and communicated to employees and contractors?',
    ]
  },
  {
    key: 'risk', label: 'Risk Identification & Assessment', weight: 0.20,
    icon: Shield, color: '#F59E0B',
    questions: [
      'Do you conduct formal environmental and social risk assessments for all significant activities?',
      'Are risks categorised and prioritised using a risk matrix?',
      'Is the risk assessment process documented and updated regularly?',
      'Do you assess E&S risks in your supply chain and contractor activities?',
      'Are community and human rights risks systematically identified and assessed?',
    ]
  },
  {
    key: 'management', label: 'Management Programmes', weight: 0.20,
    icon: BarChart2, color: '#3B82F6',
    questions: [
      'Are formal Environmental and Social Action Plans (ESAPs) developed and tracked?',
      'Do you have a waste management programme with reduction targets?',
      'Is there a formal energy management programme with consumption targets?',
      'Do you have documented procedures for managing chemical and hazardous materials?',
      'Are emergency response plans in place and regularly tested?',
    ]
  },
  {
    key: 'monitoring', label: 'Monitoring & Reporting', weight: 0.20,
    icon: Leaf, color: '#2ECC71',
    questions: [
      'Are environmental and social performance indicators tracked on a regular basis?',
      'Is ESMS performance reported to senior management at defined intervals?',
      'Are environmental incidents, near misses, and non-conformances formally tracked and investigated?',
      'Do you conduct regular internal ESMS audits?',
      'Is ESMS performance externally audited or verified at least every three years?',
    ]
  },
  {
    key: 'stakeholder', label: 'Stakeholder Engagement & Grievance', weight: 0.20,
    icon: Users, color: '#8B5CF6',
    questions: [
      'Do you have a formal stakeholder engagement plan covering affected communities?',
      'Is there a functioning grievance mechanism accessible to all stakeholders?',
      'Are grievances tracked, investigated, and responded to within defined timeframes?',
      'Do you conduct community needs assessments and benefit-sharing where relevant?',
    ]
  },
]

export default function ESMSTool() {
  return (
    <ESGPulseLayout
      toolName="ESMS Self Assessment"
      description="Assess the maturity of your Environmental and Social Management System (ESMS) across policy commitment, risk assessment, management programmes, monitoring, and stakeholder engagement — aligned to IFC Performance Standards and Qatar regulatory expectations."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer-eo0e.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
      logoIcon={Shield}
      toolSlug="esms"
    />
  )
}