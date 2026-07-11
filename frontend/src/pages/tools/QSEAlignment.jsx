import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'QSE ESG Disclosure Requirements',
    questions: [
      { id:'qd1', text:'Does your organisation publish an annual ESG report meeting QSE disclosure requirements?' },
      { id:'qd2', text:'Do you disclose quantitative ESG metrics with prior year comparatives?' },
      { id:'qd3', text:'Is your ESG data verified or assured by an independent third party?' },
      { id:'qd4', text:'Do you disclose ESG risks and opportunities in your annual report?' },
      { id:'qd5', text:'Are your ESG disclosures aligned with at least one recognised international framework (GRI, SASB, TCFD)?' },
    ]
  },
  {
    label: 'Environmental Performance',
    questions: [
      { id:'ep1', text:'Do you disclose total GHG emissions (Scope 1 and 2) as required by QSE ESG guidelines?' },
      { id:'ep2', text:'Do you track and disclose energy consumption and energy intensity metrics?' },
      { id:'ep3', text:'Are water consumption and water recycling rates tracked and disclosed?' },
      { id:'ep4', text:'Do you have a formal target to reduce your environmental footprint over time?' },
      { id:'ep5', text:'Are waste generation, disposal, and recycling rates disclosed?' },
    ]
  },
  {
    label: 'Social Performance',
    questions: [
      { id:'sp1', text:'Do you disclose workforce composition data including gender and nationality breakdown?' },
      { id:'sp2', text:'Is your Qatarisation (nationalisation) ratio tracked and disclosed?' },
      { id:'sp3', text:'Are employee training hours and investment per employee disclosed?' },
      { id:'sp4', text:'Do you disclose health and safety performance including LTIFR and fatalities?' },
      { id:'sp5', text:'Is employee turnover rate tracked and disclosed annually?' },
    ]
  },
  {
    label: 'Governance for QSE Compliance',
    questions: [
      { id:'gq1', text:'Does your board have a sustainability or ESG committee as recommended by QSE?' },
      { id:'gq2', text:'Is ESG performance linked to executive remuneration?' },
      { id:'gq3', text:'Do you have a documented ESG strategy approved by the board?' },
      { id:'gq4', text:'Are ESG KPIs formally tracked and reported to the board on a regular basis?' },
      { id:'gq5', text:'Is there a formal process for ESG stakeholder engagement and materiality assessment?' },
    ]
  },
]

export default function QSEAlignment() {
  return (
    <AssessmentTool
      toolName="Qatar Stock Exchange ESG Alignment & Readiness"
      description="Evaluate your organisation's alignment with Qatar Stock Exchange ESG Disclosure Guidelines across environmental performance, social metrics, governance, and disclosure quality."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
    />
  )
}