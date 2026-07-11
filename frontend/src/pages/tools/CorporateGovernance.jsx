import AssessmentTool from '../../components/ui/AssessmentTool'

const SECTIONS = [
  {
    label: 'Board Structure & Composition',
    questions: [
      { id:'bs1', text:'Does your board have a majority of independent non-executive directors?' },
      { id:'bs2', text:'Is there a formal board diversity policy covering gender, nationality, and skills?' },
      { id:'bs3', text:'Does your board conduct an annual formal performance evaluation?' },
      { id:'bs4', text:'Are board director terms and tenure limits clearly defined and adhered to?' },
      { id:'bs5', text:'Does your board have a dedicated audit committee with independent financial expertise?' },
    ]
  },
  {
    label: 'Executive Oversight & Accountability',
    questions: [
      { id:'eo1', text:'Is CEO and chairperson role separation maintained?' },
      { id:'eo2', text:'Are executive compensation packages linked to long-term performance metrics?' },
      { id:'eo3', text:'Is there a formal succession planning process for senior leadership?' },
      { id:'eo4', text:'Are related-party transactions disclosed and independently reviewed?' },
      { id:'eo5', text:'Does your organisation have a formal delegation of authority framework?' },
    ]
  },
  {
    label: 'Risk Management & Internal Controls',
    questions: [
      { id:'rm1', text:'Is there a board-level risk committee overseeing enterprise risk management?' },
      { id:'rm2', text:'Do you have a documented risk appetite statement approved by the board?' },
      { id:'rm3', text:'Is there an independent internal audit function reporting directly to the audit committee?' },
      { id:'rm4', text:'Are cybersecurity and data governance risks formally managed and reported to the board?' },
      { id:'rm5', text:'Do you conduct regular stress testing and scenario analysis for key risks?' },
    ]
  },
  {
    label: 'Transparency & Disclosure',
    questions: [
      { id:'td1', text:'Do you publish an annual corporate governance report aligned to recognised standards (e.g. QFCRA, QSE)?' },
      { id:'td2', text:'Is ownership structure, including beneficial ownership, fully disclosed?' },
      { id:'td3', text:'Are material risks and uncertainties disclosed in a timely and transparent manner?' },
      { id:'td4', text:'Is there a formal investor relations programme with regular structured communications?' },
      { id:'td5', text:'Do you publish a formal anti-bribery and corruption policy with annual compliance reporting?' },
    ]
  },
  {
    label: 'Shareholder Rights & Engagement',
    questions: [
      { id:'sr1', text:'Are minority shareholder rights formally protected in your governance framework?' },
      { id:'sr2', text:'Is there a formal shareholder engagement and voting policy?' },
      { id:'sr3', text:'Are AGMs conducted transparently with adequate notice and shareholder access?' },
      { id:'sr4', text:'Is there a clear and consistent dividend policy communicated to shareholders?' },
    ]
  },
]

export default function CorporateGovernance() {
  return (
    <AssessmentTool
      toolName="Sustainable Corporate Governance Index"
      description="Assess your organisation's corporate governance maturity across board structure, executive oversight, risk management, transparency, and shareholder rights — aligned to Qatar QSE and QFCRA governance requirements."
      sections={SECTIONS}
      ctaUrl="https://eco-gap-analyzer.onrender.com/"
      ctaLabel="Explore on EcoGap Analyzer"
      platform="EcoGap Analyzer"
      accentColor="#0FA3B1"
    />
  )
}