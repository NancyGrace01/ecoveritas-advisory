import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'Environmental',
    questions: [
      { id:'e1', text:'Does your organisation track and report its greenhouse gas (GHG) emissions?' },
      { id:'e2', text:'Do you have a formal climate risk assessment process?' },
      { id:'e3', text:'Has your organisation set science-based carbon reduction targets?' },
      { id:'e4', text:'Do you measure and report energy consumption and renewable energy usage?' },
      { id:'e5', text:'Do you have a water management and conservation programme?' },
      { id:'e6', text:'Is biodiversity impact considered in your operations and supply chain?' },
    ]
  },
  {
    label: 'Social',
    questions: [
      { id:'s1', text:'Do you have a formal human rights policy covering your operations and supply chain?' },
      { id:'s2', text:'Does your organisation track and report workforce diversity metrics?' },
      { id:'s3', text:'Do you conduct regular employee wellbeing and engagement assessments?' },
      { id:'s4', text:'Is there a formal health and safety management system in place?' },
      { id:'s5', text:'Do you engage formally with local communities affected by your operations?' },
      { id:'s6', text:'Do you conduct supplier ESG assessments or audits?' },
    ]
  },
  {
    label: 'Governance',
    questions: [
      { id:'g1', text:'Does your board have a dedicated ESG or sustainability committee?' },
      { id:'g2', text:'Are ESG metrics linked to executive compensation?' },
      { id:'g3', text:'Do you publish a formal anti-corruption and business ethics policy?' },
      { id:'g4', text:'Is there a whistleblower protection programme in place?' },
      { id:'g5', text:'Do you conduct regular ESG materiality assessments?' },
      { id:'g6', text:'Is your ESG report independently verified or assured?' },
    ]
  },
]

export default function ESGReadiness() {
  return (
    <AssessmentTool
      toolName="ESG Readiness Score"
      description="Assess your organisation's ESG maturity across Environmental, Social, and Governance dimensions. Answer all questions to receive your score, domain breakdown, and improvement recommendations."
      sections={SECTIONS}
      ctaUrl="https://ecoreporting.org"
      ctaLabel="Start Free Trial on Ecoreporting"
      platform="Ecoreporting"
    />
  )
}