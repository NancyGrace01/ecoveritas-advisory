import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'Human Development',
    questions: [
      { id:'hd1', text:'Does your organisation invest in Qatari national workforce development and training?' },
      { id:'hd2', text:'Do you have a formal Qatarisation (nationalisation) strategy with measurable targets?' },
      { id:'hd3', text:'Do you support education, research, or knowledge transfer initiatives in Qatar?' },
      { id:'hd4', text:'Does your organisation promote health and wellbeing programmes for employees and communities?' },
    ]
  },
  {
    label: 'Social Development',
    questions: [
      { id:'sd1', text:'Do you have programmes supporting social cohesion and community engagement in Qatar?' },
      { id:'sd2', text:'Does your organisation preserve and promote Qatari cultural heritage and identity?' },
      { id:'sd3', text:'Do you contribute to social infrastructure (housing, healthcare, education) in Qatar?' },
      { id:'sd4', text:'Are your employment practices compliant with Qatar Labour Law and worker welfare standards?' },
    ]
  },
  {
    label: 'Economic Development',
    questions: [
      { id:'ed1', text:'Does your organisation contribute to Qatar\'s economic diversification beyond hydrocarbons?' },
      { id:'ed2', text:'Do you procure goods and services from Qatari-owned businesses where possible?' },
      { id:'ed3', text:'Does your business model support the development of Qatar\'s private sector?' },
      { id:'ed4', text:'Do you invest in innovation, R&D, or technology transfer within Qatar?' },
    ]
  },
  {
    label: 'Environmental Development',
    questions: [
      { id:'envd1', text:'Do you have a formal environmental management system (ISO 14001 or equivalent)?' },
      { id:'envd2', text:'Does your organisation track and work to reduce water consumption in Qatar?' },
      { id:'envd3', text:'Do you have programmes to reduce energy consumption and increase renewable energy use?' },
      { id:'envd4', text:'Are you engaged in biodiversity protection or environmental restoration in Qatar?' },
    ]
  },
]

export default function QNV2030Tool() {
  return (
    <AssessmentTool
      toolName="QNV 2030 Alignment Score"
      description="Measure your organisation's alignment with Qatar National Vision 2030 across its four development pillars: Human, Social, Economic, and Environmental Development."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
    />
  )
}