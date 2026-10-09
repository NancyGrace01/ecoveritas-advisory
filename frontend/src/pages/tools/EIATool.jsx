import ESGPulseLayout from '../../components/ui/ESGPulseLayout'
import { Shield, Users, Leaf, BarChart2 } from 'lucide-react'

const SECTIONS = [
  {
    key: 'process', label: 'EIA Process & Governance', weight: 0.25,
    icon: Shield, color: '#0FA3B1',
    questions: [
      'Does your organisation conduct Environmental & Social Impact Assessments before major projects?',
      "Is your EIA process aligned with Qatar's Ministry of Environment requirements?",
      'Do you have qualified environmental specialists conducting or overseeing EIAs?',
      'Is EIA documentation reviewed and approved by senior management and the board?',
    ]
  },
  {
    key: 'stakeholder', label: 'Stakeholder Consultation', weight: 0.25,
    icon: Users, color: '#3B82F6',
    questions: [
      'Do you conduct formal stakeholder consultation as part of your EIA process?',
      'Are affected communities given meaningful opportunity to provide input on projects?',
      'Do you document and respond to stakeholder concerns raised during EIA?',
      'Is there a grievance mechanism for communities affected by your operations?',
    ]
  },
  {
    key: 'mitigation', label: 'Environmental Mitigation', weight: 0.25,
    icon: BarChart2, color: '#F59E0B',
    questions: [
      'Are environmental mitigation measures identified and costed in your EIA?',
      'Do you implement and monitor the mitigation measures identified in EIAs?',
      'Do you conduct post-project environmental monitoring and reporting?',
      'Are environmental incidents tracked, investigated, and reported?',
    ]
  },
  {
    key: 'biodiversity', label: 'Biodiversity & Natural Resources', weight: 0.25,
    icon: Leaf, color: '#2ECC71',
    questions: [
      'Do you assess biodiversity impact as part of your environmental assessments?',
      'Are impacts on marine and coastal ecosystems assessed for relevant projects in Qatar?',
      'Do you have a biodiversity management plan for operations in sensitive areas?',
      'Is water impact assessment included in your EIA for Qatar-based projects?',
    ]
  },
]

export default function EIATool() {
  return (
    <ESGPulseLayout
      toolName="Environmental Impact Assessment Score"
      description="Evaluate the quality and comprehensiveness of your EIA process across governance, stakeholder consultation, environmental mitigation, and biodiversity. Results update in real-time."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer-eo0e.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
      logoIcon={Shield}
      toolSlug="eia"
    />
  )
}