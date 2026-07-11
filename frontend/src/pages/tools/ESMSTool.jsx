import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'Policy & Commitment',
    questions: [
      { id:'pc1', text:'Does your organisation have a formal Environmental and Social Management System (ESMS) policy?' },
      { id:'pc2', text:'Is the ESMS policy approved at board or senior executive level?' },
      { id:'pc3', text:'Are environmental and social responsibilities formally assigned to specific roles?' },
      { id:'pc4', text:'Is the ESMS policy publicly available and communicated to employees and contractors?' },
    ]
  },
  {
    label: 'Risk Identification & Assessment',
    questions: [
      { id:'ra1', text:'Do you conduct formal environmental and social risk assessments for all significant activities?' },
      { id:'ra2', text:'Are risks categorised and prioritised using a risk matrix?' },
      { id:'ra3', text:'Is the risk assessment process documented and updated regularly?' },
      { id:'ra4', text:'Do you assess E&S risks in your supply chain and contractor activities?' },
      { id:'ra5', text:'Are community and human rights risks systematically identified and assessed?' },
    ]
  },
  {
    label: 'Management Programmes',
    questions: [
      { id:'mp1', text:'Are formal Environmental and Social Action Plans (ESAPs) developed and tracked?' },
      { id:'mp2', text:'Do you have a waste management programme with reduction targets?' },
      { id:'mp3', text:'Is there a formal energy management programme with consumption targets?' },
      { id:'mp4', text:'Do you have documented procedures for managing chemical and hazardous materials?' },
      { id:'mp5', text:'Are emergency response plans in place and regularly tested?' },
    ]
  },
  {
    label: 'Monitoring & Reporting',
    questions: [
      { id:'mr1', text:'Are environmental and social performance indicators tracked on a regular basis?' },
      { id:'mr2', text:'Is ESMS performance reported to senior management at defined intervals?' },
      { id:'mr3', text:'Are environmental incidents, near misses, and non-conformances formally tracked and investigated?' },
      { id:'mr4', text:'Do you conduct regular internal ESMS audits?' },
      { id:'mr5', text:'Is ESMS performance externally audited or verified at least every three years?' },
    ]
  },
  {
    label: 'Stakeholder Engagement & Grievance',
    questions: [
      { id:'se1', text:'Do you have a formal stakeholder engagement plan covering affected communities?' },
      { id:'se2', text:'Is there a functioning grievance mechanism accessible to all stakeholders?' },
      { id:'se3', text:'Are grievances tracked, investigated, and responded to within defined timeframes?' },
      { id:'se4', text:'Do you conduct community needs assessments and benefit-sharing where relevant?' },
    ]
  },
]

export default function ESMSTool() {
  return (
    <AssessmentTool
      toolName="ESMS Self Assessment"
      description="Assess the maturity of your Environmental and Social Management System (ESMS) across policy commitment, risk assessment, management programmes, monitoring, and stakeholder engagement — aligned to IFC Performance Standards and Qatar regulatory expectations."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
    />
  )
}