import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'IFRS S1 — General Sustainability Disclosures',
    questions: [
      { id:'s1q1', text:'Does your organisation have a formal sustainability governance structure at board level?' },
      { id:'s1q2', text:'Have you identified sustainability-related risks and opportunities relevant to your business model?' },
      { id:'s1q3', text:'Do you have a process for identifying material sustainability topics?' },
      { id:'s1q4', text:'Are sustainability risks integrated into your enterprise risk management framework?' },
      { id:'s1q5', text:'Do you disclose sustainability metrics and targets with defined baselines and timeframes?' },
      { id:'s1q6', text:'Is your sustainability information reviewed and approved by the board or audit committee?' },
    ]
  },
  {
    label: 'IFRS S2 — Climate Disclosures',
    questions: [
      { id:'s2q1', text:'Have you conducted a physical and transition climate risk scenario analysis?' },
      { id:'s2q2', text:'Do you disclose Scope 1, 2, and material Scope 3 GHG emissions?' },
      { id:'s2q3', text:'Has your organisation set a net-zero or science-based emissions reduction target?' },
      { id:'s2q4', text:'Do you have a climate transition plan with milestones and actions?' },
      { id:'s2q5', text:'Are climate risks and opportunities quantified in financial terms where material?' },
      { id:'s2q6', text:'Is your climate data verified by an independent third party?' },
    ]
  },
  {
    label: 'Reporting Quality',
    questions: [
      { id:'rq1', text:'Do you publish an annual sustainability report aligned to a recognised framework (GRI, SASB, TCFD)?' },
      { id:'rq2', text:'Is your sustainability report published within 6 months of financial year end?' },
      { id:'rq3', text:'Do you provide restated historical sustainability data to enable trend analysis?' },
      { id:'rq4', text:'Are your sustainability disclosures integrated with your financial reporting?' },
      { id:'rq5', text:'Do you have documented data collection and quality assurance processes for sustainability metrics?' },
    ]
  },
]

export default function IFRSReadiness() {
  return (
    <AssessmentTool
      toolName="IFRS S1 & S2 Readiness"
      description="Evaluate your organisation's readiness for IFRS Sustainability Disclosure Standards. Covers General Sustainability Disclosures (S1), Climate Disclosures (S2), and reporting quality."
      sections={SECTIONS}
      ctaUrl="https://ecoreporting.org"
      ctaLabel="Start Free Trial on Ecoreporting"
      platform="Ecoreporting"
    />
  )
}