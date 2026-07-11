import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'EIA Process & Governance',
    questions: [
      { id:'p1', text:'Does your organisation conduct Environmental & Social Impact Assessments before major projects?' },
      { id:'p2', text:'Is your EIA process aligned with Qatar\'s Ministry of Environment requirements?' },
      { id:'p3', text:'Do you have qualified environmental specialists conducting or overseeing EIAs?' },
      { id:'p4', text:'Is EIA documentation reviewed and approved by senior management and the board?' },
    ]
  },
  {
    label: 'Stakeholder Consultation',
    questions: [
      { id:'sc1', text:'Do you conduct formal stakeholder consultation as part of your EIA process?' },
      { id:'sc2', text:'Are affected communities given meaningful opportunity to provide input on projects?' },
      { id:'sc3', text:'Do you document and respond to stakeholder concerns raised during EIA?' },
      { id:'sc4', text:'Is there a grievance mechanism for communities affected by your operations?' },
    ]
  },
  {
    label: 'Environmental Mitigation',
    questions: [
      { id:'em1', text:'Are environmental mitigation measures identified and costed in your EIA?' },
      { id:'em2', text:'Do you implement and monitor the mitigation measures identified in EIAs?' },
      { id:'em3', text:'Do you conduct post-project environmental monitoring and reporting?' },
      { id:'em4', text:'Are environmental incidents tracked, investigated, and reported?' },
    ]
  },
  {
    label: 'Biodiversity & Natural Resources',
    questions: [
      { id:'bn1', text:'Do you assess biodiversity impact as part of your environmental assessments?' },
      { id:'bn2', text:'Are impacts on marine and coastal ecosystems assessed for relevant projects in Qatar?' },
      { id:'bn3', text:'Do you have a biodiversity management plan for operations in sensitive areas?' },
      { id:'bn4', text:'Is water impact assessment included in your EIA for Qatar-based projects?' },
    ]
  },
]

export default function EIATool() {
  return (
    <AssessmentTool
      toolName="Environmental Impact Assessment Score"
      description="Evaluate the quality and comprehensiveness of your Environmental and Social Impact Assessment process across governance, stakeholder consultation, mitigation, and biodiversity."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
    />
  )
}