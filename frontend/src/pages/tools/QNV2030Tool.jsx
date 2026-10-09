import ESGPulseLayout from '../../components/ui/ESGPulseLayout'
import { Users, TrendingUp, Globe, Leaf } from 'lucide-react'

const SECTIONS = [
  {
    key: 'human', label: 'Human Development', weight: 0.25,
    icon: Users, color: '#3B82F6',
    questions: [
      'Do you invest in Qatari national workforce development and training?',
      'Do you have a formal Qatarisation strategy with measurable targets?',
      'Do you support education, research, or knowledge transfer in Qatar?',
      'Does your organisation promote health and wellbeing programmes for employees and communities?',
    ]
  },
  {
    key: 'social', label: 'Social Development', weight: 0.25,
    icon: Users, color: '#8B5CF6',
    questions: [
      'Do you have programmes supporting social cohesion and community engagement in Qatar?',
      'Does your organisation preserve and promote Qatari cultural heritage and identity?',
      'Do you contribute to social infrastructure (housing, healthcare, education) in Qatar?',
      'Are your employment practices compliant with Qatar Labour Law and worker welfare standards?',
    ]
  },
  {
    key: 'economic', label: 'Economic Development', weight: 0.25,
    icon: TrendingUp, color: '#F59E0B',
    questions: [
      "Does your organisation contribute to Qatar's economic diversification beyond hydrocarbons?",
      'Do you procure goods and services from Qatari-owned businesses where possible?',
      "Does your business model support the development of Qatar's private sector?",
      'Do you invest in innovation, R&D, or technology transfer within Qatar?',
    ]
  },
  {
    key: 'environmental', label: 'Environmental Development', weight: 0.25,
    icon: Leaf, color: '#2ECC71',
    questions: [
      'Do you have a formal environmental management system (ISO 14001 or equivalent)?',
      'Does your organisation track and work to reduce water consumption in Qatar?',
      'Do you have programmes to reduce energy consumption and increase renewable energy use?',
      'Are you engaged in biodiversity protection or environmental restoration in Qatar?',
    ]
  },
]

export default function QNV2030Tool() {
  return (
    <ESGPulseLayout
      toolName="QNV 2030 Alignment Score"
      description="Measure your organisation's alignment with Qatar National Vision 2030 across Human, Social, Economic, and Environmental Development pillars. Results update in real-time."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer-eo0e.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
      logoIcon={Globe}
      toolSlug="qnv2030"
    />
  )
}