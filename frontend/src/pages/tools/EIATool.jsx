/**
 * EIATool.jsx -- Ecoveritas Advisory
 * Environmental Impact Assessment Score (81 questions, 8 domains, weighted scoring)
 * Landing page -> interactive assessment tool.
 */
import { useState } from 'react'
import {
  FileText, Shield, Users, TrendingUp, BarChart3, Building2,
  Briefcase, Globe, Award, CheckCircle, ArrowRight, RefreshCw, X
} from 'lucide-react'
import { useIsMobile } from '../../hooks/useIsMobile'
import LanguageToggle from '../../components/ui/LanguageToggle'
import { useTranslation } from 'react-i18next'

const ACCENT = '#0FA3B1'
const BG     = '#0A0A0F'
const CARD   = '#111118'
const CARD2  = '#1A1A24'
const BORDER = '#1E1E2E'
const MUTED  = '#8892A4'
const WHITE  = '#FFFFFF'

const SCALE = [
  { value: 0, label: 'Not addressed' },
  { value: 1, label: 'Inadequate' },
  { value: 2, label: 'Partially addressed' },
  { value: 3, label: 'Moderate' },
  { value: 4, label: 'Good' },
  { value: 5, label: 'Excellent' },
]

const DOMAINS = [
  {
    key: 'exec_summary',
    label: 'Executive Summary',
    weight: 0.0480,
    color: ACCENT,
    icon: FileText,
    pct: '4.80%',
    desc: 'Evaluates whether the executive summary clearly presents principal findings, conclusions, confidence levels, and accessibility for non-technical stakeholders.',
    bullets: [
      'Clear presentation of principal findings',
      'Accessibility for non-technical audiences',
      'Confidence and reliability of conclusions',
      'Overview of significant issues',
    ],
    questions: [
      '1.1 Does the ESIA report contain a well structured executive summary that clearly presents the principal findings, conclusions, and major environmental and social considerations of the assessment?',
      '1.2 Does the executive summary provide a comprehensive overview of the most significant environmental, social, operational, and regulatory issues identified throughout the ESIA process?',
      '1.3 Is the executive summary presented in a clear and accessible manner that minimizes excessive technical language, scientific complexity, and unnecessary data presentation for non technical stakeholders?',
      '1.4 Does the executive summary clearly communicate the level of confidence, reliability, and certainty associated with the assessment findings and conclusions?',
    ],
  },
  {
    key: 'legal_framework',
    label: 'Legal & Administrative Framework',
    weight: 0.0945,
    color: '#3B82F6',
    icon: Shield,
    pct: '9.45%',
    desc: 'Assesses coverage of applicable regulatory frameworks, standards, categorisation, international agreements, and site clearance documentation.',
    bullets: [
      'Regulatory and institutional framework coverage',
      'Environmental standards and compliance obligations',
      'Project categorisation under EIA legislation',
      'International agreements and permits',
    ],
    questions: [
      '2.1 Does the ESIA report clearly explain the legal, regulatory, institutional, and administrative frameworks applicable to the proposed project and environmental assessment process?',
      '2.2 Are the relevant environmental standards, regulatory thresholds, performance criteria, and compliance obligations clearly identified and appropriately referenced within the ESIA report?',
      '2.3 Is the proposed project appropriately categorized and classified in accordance with applicable national environmental impact assessment legislation and regulatory requirements?',
      '2.4 Does the ESIA report disclose any ongoing or potential litigation, legal disputes, or regulatory concerns that may affect the environmental approval or implementation of the project?',
      '2.5 Are all applicable international agreements, environmental conventions, treaties, and protocols identified, together with their relevance and implications for the proposed project?',
      '2.6 Does the ESIA report provide sufficient information relating to site clearance approvals, permits, licenses, and authorizations obtained from relevant local and national authorities?',
    ],
  },
  {
    key: 'project_description',
    label: 'Project Description',
    weight: 0.2045,
    color: '#F59E0B',
    icon: FileText,
    pct: '20.45%',
    desc: 'The largest domain; evaluates the comprehensiveness of project description including design, construction methods, waste management, transportation, and resource use.',
    bullets: [
      'Project purpose, design, and dimensions',
      'Construction and operational methodologies',
      'Waste generation and disposal arrangements',
      'Transport, resources, and infrastructure',
    ],
    questions: [
      '3.1 Does the ESIA report clearly describe the overall purpose, strategic objectives, and intended outcomes of the proposed project?',
      '3.2 Does the ESIA report explain the nature, status, and decision making stage of the project for which environmental and social information has been prepared?',
      '3.3 Does the ESIA report provide estimated timelines, implementation schedules, and anticipated durations for the construction, operation, and decommissioning phases of the project?',
      '3.4 Does the ESIA report comprehensively describe the proposed development, including its design specifications, dimensions, scale, and physical layout supported where appropriate by maps, diagrams, or figures?',
      '3.5 Does the ESIA report explain the anticipated physical footprint, visual appearance, and landscape integration of the completed project within the surrounding environment?',
      '3.6 Does the ESIA report adequately describe the proposed construction techniques, methodologies, technologies, and implementation processes associated with the project?',
      "3.7 Does the ESIA report explain the nature of operational activities, production systems, processing methods, or other activities associated with the project's operational phase?",
      '3.8 Does the ESIA report identify and describe supporting infrastructure and additional services required for the project, including water supply, electricity, transport access, emergency response systems, and related developments?',
      '3.9 Does the ESIA report clearly define the land area required for the project and associated facilities during construction and operation, including mapped locations and spatial boundaries?',
      '3.10 Does the ESIA report describe the current land use characteristics and clearly distinguish the various land use zones and activities within and surrounding the project area?',
      '3.11 Does the ESIA report explain the proposed rehabilitation, reinstatement, restoration, and intended future use of land affected during construction activities?',
      '3.12 Does the ESIA report identify the materials, natural resources, chemicals, water, energy, and other inputs required during both construction and operational phases?',
      '3.13 Does the ESIA report estimate the expected workforce size, visitor numbers, and population presence associated with the construction and operational phases of the project?',
      '3.14 Does the ESIA report describe site accessibility, transportation routes, logistical arrangements, and the expected modes of transport associated with the project?',
      '3.15 Does the ESIA report explain how raw materials, equipment, products, and wastes will be transported to and from the site during both construction and operational activities?',
      '3.16 Does the ESIA report quantify the anticipated volume, frequency, or scale of materials, products, equipment, and resources expected to be transported during the project lifecycle?',
      '3.17 Does the ESIA report identify the types, sources, characteristics, and estimated quantities of wastes, emissions, pollutants, wastewater, hazardous substances, and residual materials likely to be generated by the project?',
      '3.18 Does the ESIA report describe the proposed handling, treatment, storage, recovery, and disposal arrangements for wastes and residual materials, including disposal routes and designated disposal locations?',
      '3.19 Does the ESIA report explain the methodologies, assumptions, and calculations used to estimate waste generation and residual outputs, including any associated uncertainties or limitations?',
    ],
  },
  {
    key: 'baseline',
    label: 'Environmental & Social Baseline',
    weight: 0.1350,
    color: '#2ECC71',
    icon: Globe,
    pct: '13.50%',
    desc: 'Reviews the quality of baseline data collection, methodology, uncertainty acknowledgment, and use of relevant studies and institutional data.',
    bullets: [
      'Baseline conditions and study area definition',
      'Methodology and scientific soundness',
      'Use of existing data and institutional sources',
      'Future baseline conditions assessment',
    ],
    questions: [
      '4.1 Does the ESIA report identify the geographical area likely to experience significant environmental or social impacts, supported by suitable mapping and explanation of anticipated impact timelines?',
      '4.2 Does the ESIA report adequately describe the existing land use conditions and surrounding environmental setting within the project influence area?',
      '4.3 Does the ESIA report clearly define the environmental and social baseline conditions, including areas potentially affected beyond the immediate construction and operational footprint?',
      '4.4 Does the ESIA report identify and describe the environmental, ecological, biological, physical, cultural, and social components that may be affected by the project?',
      '4.5 Are the methodologies, tools, surveys, and technical approaches used to investigate baseline environmental and social conditions appropriate, credible, and scientifically sound?',
      '4.6 Does the ESIA report acknowledge any uncertainties, assumptions, limitations, or data constraints associated with the methods used to assess environmental and social impacts?',
      '4.7 Does the ESIA report evaluate likely future environmental and social conditions in the absence of the proposed project, including expected variability in natural systems and human activities?',
      '4.8 Does the ESIA report appropriately reference relevant technical studies, baseline databases, published research, and secondary data sources used during the assessment process?',
      '4.9 Does the ESIA report incorporate relevant findings, datasets, or studies prepared by environmental authorities, research institutions, or specialized interest groups?',
      '4.10 Does the ESIA report review local, regional, and national development plans, environmental strategies, and policy frameworks relevant to future environmental conditions and project impacts?',
      '4.11 Were local, regional, and national agencies or institutions consulted to support the collection and validation of baseline environmental and social data?',
    ],
  },
  {
    key: 'impact_assessment',
    label: 'Environmental & Social Impact',
    weight: 0.2730,
    color: '#EF4444',
    icon: TrendingUp,
    pct: '27.30%',
    desc: 'The highest-weighted domain; assesses impact identification, characterisation, significance determination, and use of recognised assessment methodologies.',
    bullets: [
      'Direct, indirect, and cumulative impacts',
      'Impact characterisation and significance',
      'Quantified predictions with uncertainty',
      'Accident, emergency, and risk assessment',
    ],
    questions: [
      "5.1 Does the ESIA report assess the project's potential exposure to accidents, operational hazards, emergency situations, and major environmental or social incidents?",
      '5.2 Does the ESIA report identify hazardous or specialized wastes likely to be generated, explain the proposed disposal methods, and evaluate the associated environmental and social impacts?',
      '5.3 Does the ESIA report evaluate the direct, indirect, secondary, and induced impacts associated with the construction, operation, and decommissioning phases of the project?',
      '5.4 Does the ESIA report comprehensively assess impacts on people, biodiversity, soil quality, water resources, air quality, climate conditions, landscapes, cultural heritage, and material assets?',
      '5.5 Does the ESIA report consider environmental and social issues relating to natural habitats, biodiversity conservation, indigenous communities, resettlement, forestry, dam safety, pest management, and disputed areas where applicable?',
      '5.6 Does the ESIA report clearly indicate where specific environmental or social issues are considered not applicable to the project and provide appropriate justification for such conclusions?',
      '5.7 Does the ESIA report apply structured and recognized impact assessment methodologies, including matrices, expert evaluation, modeling tools, or checklists, and clearly justify their selection?',
      '5.8 Does the ESIA report appropriately prioritize significant impacts relevant to decision making while avoiding unnecessary or irrelevant information?',
      '5.9 Does the ESIA report evaluate cumulative, combined, and long term impacts that may arise collectively even where individual impacts appear insignificant?',
      '5.10 Does the ESIA report assess environmental and social impacts that may result from abnormal operations, equipment failure, accidents, emergency situations, or non routine activities?',
      '5.11 Where accident risks exist, does the ESIA report evaluate the likelihood, severity, consequences, and significance of potential incidents and clearly communicate the key findings?',
      '5.12 Does the ESIA report describe anticipated impacts in terms of their nature, extent, scale, duration, intensity, and magnitude of change?',
      '5.13 Does the ESIA report clearly identify whether predicted impacts are short term, medium term, or long term, as well as temporary or permanent, reversible or irreversible?',
      '5.14 Are impact predictions quantified wherever possible using measurable indicators, calculations, modeling outputs, or evidence based estimation techniques?',
      '5.15 Does the ESIA report indicate the probability, likelihood, confidence level, and uncertainty associated with predicted impacts and assessment outcomes?',
      '5.16 Are the methods, assumptions, models, datasets, and technical approaches used to predict impacts clearly explained, including acknowledgment of any information gaps or limitations?',
      '5.17 Does the ESIA report evaluate the significance of impacts on local communities, livelihoods, environmental resources, and social wellbeing?',
      '5.18 Does the ESIA report assess impact significance using relevant national legislation, international standards, environmental criteria, or recognized technical benchmarks?',
      '5.19 Does the ESIA report clearly distinguish between significant, moderate, minor, and negligible impacts in a transparent and understandable manner?',
    ],
  },
  {
    key: 'alternatives',
    label: 'Analysis of Alternatives',
    weight: 0.1070,
    color: '#8B5CF6',
    icon: BarChart3,
    pct: '10.70%',
    desc: 'Evaluates the systematic comparison of alternatives, mitigation measure selection, residual impacts, and environmental trade-offs.',
    bullets: [
      'Systematic comparison of project alternatives',
      'Rationale for preferred option selection',
      'Mitigation measure effectiveness',
      'Residual impacts and trade-offs',
    ],
    questions: [
      '6.1 Does the ESIA report present project alternatives in a systematic, transparent, and comparative manner to support informed environmental decision making?',
      '6.2 Are the alternatives evaluated within the ESIA report technically feasible, realistic, practical, and environmentally credible?',
      '6.3 Does the ESIA report explain the rationale for selecting the preferred project option and demonstrate the extent to which environmental considerations influenced the decision?',
      '6.4 Does the ESIA report compare the environmental and social impacts of project alternatives against the proposed development and future conditions without the project?',
      '6.5 Does the ESIA report explain the basis for selecting specific mitigation measures and identify alternative mitigation approaches that were considered?',
      '6.6 Does the ESIA report propose mitigation measures for all significant adverse impacts and clearly explain how such impacts will be avoided, minimized, or managed?',
      '6.7 Does the ESIA report evaluate the expected effectiveness of mitigation measures and provide supporting assumptions, technical evidence, and justification?',
      '6.8 Does the ESIA report identify any residual impacts remaining after mitigation and explain why additional mitigation measures may not be feasible or appropriate?',
      '6.9 Does the ESIA report assess any adverse environmental or social impacts that may arise from mitigation measures or selected alternatives themselves?',
      '6.10 Does the ESIA report evaluate potential conflicts or trade offs between the benefits of mitigation alternatives and their possible environmental or social consequences?',
    ],
  },
  {
    key: 'esmp',
    label: 'Environmental & Social Management Plan',
    weight: 0.0940,
    color: '#10B981',
    icon: Building2,
    pct: '9.40%',
    desc: 'Assesses the comprehensiveness of the ESMP including monitoring arrangements, institutional responsibilities, budgeting, and proportionality to impact significance.',
    bullets: [
      'Comprehensive ESMP with associated plans',
      'Monitoring and reporting arrangements',
      'Institutional responsibilities and budgeting',
      'Proportionality to impact significance',
    ],
    questions: [
      '7.1 Does the ESIA report include a comprehensive Environmental and Social Management Plan together with associated resettlement, compensation, and indigenous peoples management plans where applicable?',
      '7.2 Does the ESIA report clearly explain how mitigation and management measures will be implemented, monitored, maintained, and reviewed throughout the project lifecycle?',
      '7.3 Does the ESIA report establish monitoring, reporting, and follow up arrangements for all significant impacts, particularly where uncertainty or elevated environmental risk exists?',
      '7.4 Does the ESIA report identify the institutions, contractors, agencies, personnel, or departments responsible for implementing and supervising the Environmental and Social Management Plan?',
      '7.5 Are the proposed monitoring and management arrangements proportional to the significance, scale, likelihood, and magnitude of anticipated impacts?',
      '7.6 Does the ESIA report demonstrate that the Environmental and Social Management Plan has been appropriately budgeted, scheduled, funded, and institutionally assigned for the duration of the project?',
    ],
  },
  {
    key: 'consultation',
    label: 'Stakeholder Consultation',
    weight: 0.0440,
    color: '#EC4899',
    icon: Users,
    pct: '4.40%',
    desc: 'Reviews the quality of stakeholder engagement, statutory consultation, documentation of feedback, and responsiveness to community concerns.',
    bullets: [
      'Meaningful engagement with affected communities',
      'Statutory consultation and documentation',
      'Summary of comments and feedback received',
      'Responses to stakeholder concerns',
    ],
    questions: [
      '8.1 Has the project undertaken transparent and meaningful engagement with affected communities, regulatory authorities, experts, civil society organizations, and special interest groups, and are the consulted parties clearly identified within the ESIA report?',
      '8.2 Have all legally required statutory consultees and regulatory stakeholders been formally consulted and appropriately documented within the ESIA report?',
      '8.3 Does the ESIA report identify valued environmental and social components based on consultation outcomes, stakeholder concerns, and community priorities?',
      '8.4 Does the ESIA report identify project activities likely to significantly affect valued environmental and social components and prioritize key impacts for detailed assessment?',
      '8.5 Does the ESIA report include a clear summary, record, or documentation of comments, concerns, recommendations, and feedback received from stakeholders and consultees?',
      '8.6 Does the ESIA report clearly explain the actions, modifications, mitigation measures, or responses undertaken to address stakeholder comments and consultation feedback?',
    ],
  },
]

const TOTAL_Q = DOMAINS.reduce((s, d) => s + d.questions.length, 0)

function getMaturity(score) {
  if (score >= 85) return { label: 'Exceptional Quality', color: '#10B981', desc: 'Report meets or exceeds international best practice across all domains' }
  if (score >= 70) return { label: 'High Quality',        color: '#22C55E', desc: 'Report demonstrates strong quality with minor gaps in specific domains' }
  if (score >= 55) return { label: 'Adequate Quality',    color: '#84CC16', desc: 'Report meets core requirements with moderate gaps requiring attention' }
  if (score >= 40) return { label: 'Partial Quality',     color: '#F59E0B', desc: 'Report addresses key areas but has significant gaps affecting adequacy' }
  if (score >= 25) return { label: 'Poor Quality',        color: '#F97316', desc: 'Report has major deficiencies across multiple domains' }
  return               { label: 'Inadequate',             color: '#EF4444', desc: 'Report does not meet minimum quality standards for decision-making' }
}

/* -------------------------------------------------
 * Landing Page
 * ------------------------------------------------- */
function EIALandingPage({ onStart }) {
  const isMobile = useIsMobile()
  const { t } = useTranslation()
  const MATURITY_SCALE = [
    { range: '85-100', level: 'Exceptional Quality', color: '#10B981', desc: 'Report meets or exceeds international best practice across all domains' },
    { range: '70-84',  level: 'High Quality',        color: '#22C55E', desc: 'Report demonstrates strong quality with minor gaps in specific domains' },
    { range: '55-69',  level: 'Adequate Quality',    color: '#84CC16', desc: 'Report meets core requirements with moderate gaps requiring attention' },
    { range: '40-54',  level: 'Partial Quality',     color: '#F59E0B', desc: 'Report addresses key areas but has significant gaps affecting adequacy' },
    { range: '25-39',  level: 'Poor Quality',        color: '#F97316', desc: 'Report has major deficiencies across multiple domains' },
    { range: '0-24',   level: 'Inadequate',          color: '#EF4444', desc: 'Report does not meet minimum quality standards for decision-making' },
  ]

  const AUDIENCE = [
    { icon: Building2, label: 'Project Developers',         desc: 'Assess your ESIA report quality before submission to lenders, regulators, or financing institutions.' },
    { icon: Briefcase, label: 'Environmental Consultants',  desc: 'Benchmark ESIA reports against international standards and identify improvements before client delivery.' },
    { icon: BarChart3, label: 'DFIs & Commercial Lenders',  desc: 'Systematically evaluate ESIA quality as part of environmental and social due diligence for project finance.' },
    { icon: Globe,     label: 'NGOs & Civil Society',       desc: 'Independently assess the quality of ESIA reports for projects affecting communities and ecosystems.' },
    { icon: Award,     label: 'Procurement Teams',          desc: 'Evaluate ESIA quality submissions from consultants against a consistent, objective scoring framework.' },
    { icon: Shield,    label: 'Regulators & Government',    desc: 'Review and score ESIA report quality against international best practice during approval processes.' },
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ borderBottom: '1px solid ' + BORDER, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>ENVIRONMENTAL IMPACT <span style={{ color: ACCENT }}>ASSESSMENT SCORE</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: isMobile ? '32px 16px 60px' : '48px 32px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: CARD2, border: '1px solid ' + BORDER, borderRadius: 24, padding: '6px 16px', marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT }} />
            <span style={{ fontSize: 12, color: MUTED, letterSpacing: '0.08em' }}>Free · No sign-up required · Instant results</span>
          </div>
          <h1 style={{ fontSize: isMobile ? 28 : 42, fontWeight: 900, color: WHITE, margin: '0 0 20px', lineHeight: 1.15 }}>
            {t('eia_tool.landing.hero_title')}
          </h1>
          <p style={{ fontSize: 17, color: MUTED, maxWidth: 700, margin: '0 auto 12px', lineHeight: 1.7 }}>
            {t('eia_tool.landing.hero_subtitle')}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
            {['~25 min', '81 questions', 'Free', 'Instant score'].map(label => (
              <div key={label} style={{ backgroundColor: CARD2, border: '1px solid ' + BORDER, borderRadius: 24, padding: '8px 20px', fontSize: 13, color: WHITE, fontWeight: 600 }}>{label}</div>
            ))}
          </div>
          <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '16px 40px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, ' + ACCENT + ', #0D7A85)', color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
            Start Free Assessment <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>

        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>What it covers</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 32px' }}>Eight assessment domains weighted by their contribution to overall EIA quality.</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {DOMAINS.map((dom) => {
              const DomIcon = dom.icon
              return (
                <div key={dom.key} style={{ backgroundColor: CARD, border: '1px solid ' + BORDER, borderRadius: 14, padding: '20px 20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: dom.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <DomIcon style={{ width: 16, height: 16, color: dom.color }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{dom.label}</div>
                      <div style={{ fontSize: 11, color: dom.color, fontWeight: 600 }}>{dom.pct}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 12, color: MUTED, margin: '0 0 10px', lineHeight: 1.6 }}>{dom.desc}</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {dom.bullets.map((b, bi) => (
                      <li key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 11.5, color: MUTED }}>
                        <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: dom.color, flexShrink: 0, marginTop: 5 }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>EIA Quality Maturity Scale</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>Six quality bands aligned to international EIA review standards.</p>
          <div style={{ backgroundColor: CARD, border: '1px solid ' + BORDER, borderRadius: 16, overflow: 'hidden' }}>
            {MATURITY_SCALE.map((row, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', borderBottom: i < MATURITY_SCALE.length - 1 ? '1px solid ' + BORDER : 'none', padding: '14px 24px', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: row.color, backgroundColor: row.color + '15', padding: '3px 10px', borderRadius: 20, textAlign: 'center' }}>{row.range}</span>
                <div style={{ paddingLeft: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: row.color, marginBottom: 2 }}>{row.level}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{row.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 64 }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 24 }}>
            <div>
              <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>Why it matters</h2>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, margin: '0 0 16px' }}>
                ESIA quality directly affects financing decisions. Development Finance Institutions, commercial lenders applying the Equator Principles, and multilateral development banks require ESIA reports to meet international quality standards as a condition of project finance. Poor quality ESIAs delay approvals, trigger re-assessment requests, and increase project risk. Lenders, government reviewers, and procurement teams increasingly assess ESIA quality systematically; not just whether one exists.
              </p>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7 }}>
                The EIA Assessment Score tool provides a consistent, evidence-based framework for evaluating report quality across the domains that matter most to international financiers and regulators.
              </p>
            </div>
            <div style={{ backgroundColor: CARD, border: '1px solid ' + BORDER, borderRadius: 16, padding: '28px 24px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: WHITE, marginBottom: 16 }}>Assessment benefits:</div>
              {[
                'Identify quality gaps before lender review',
                'Strengthen reports for DFI and bank financing',
                'Support procurement and consultant evaluation',
                'Prioritise ESIA revision effort effectively',
                'Build internal capacity for ESIA review',
                'Align with IFC, Equator Principles, and World Bank OP 4.01',
                'Demonstrate due diligence to regulators',
                'Improve project approvals and reduce delays',
              ].map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 10 }}>
                  <CheckCircle style={{ width: 14, height: 14, color: ACCENT, flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: WHITE, margin: '0 0 8px' }}>Who it is for</h2>
          <p style={{ fontSize: 14, color: MUTED, margin: '0 0 28px' }}>Any professional involved in developing, reviewing, financing, or evaluating ESIA reports.</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {AUDIENCE.map((aud, i) => {
              const AudIcon = aud.icon
              return (
                <div key={i} style={{ backgroundColor: CARD2, border: '1px solid ' + BORDER, borderRadius: 14, padding: '22px 20px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: ACCENT + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <AudIcon style={{ width: 20, height: 20, color: ACCENT }} />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{aud.label}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{aud.desc}</div>
                </div>
              )
            })}
          </div>
        </section>

        <section>
          <div style={{ backgroundColor: CARD, border: '1px solid ' + BORDER, borderRadius: 20, padding: isMobile ? '32px 20px' : '48px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: '0.12em', marginBottom: 16 }}>FREE · 81 QUESTIONS · INSTANT SCORE</div>
            <h2 style={{ fontSize: isMobile ? 22 : 32, fontWeight: 900, color: WHITE, margin: '0 0 16px', lineHeight: 1.2 }}>Assess your EIA report quality</h2>
            <p style={{ fontSize: 15, color: MUTED, maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Answer 81 questions across eight assessment domains and receive a weighted EIA Assessment Score aligned to IFC Performance Standards, Equator Principles, and World Bank OP 4.01; free and instant.
            </p>
            <button onClick={onStart} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '18px 40px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, ' + ACCENT + ', #0D7A85)', color: '#000', fontSize: 16, fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : undefined, justifyContent: isMobile ? 'center' : undefined }}>
              Start Free Assessment <ArrowRight style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

/* -------------------------------------------------
 * Interactive assessment tool
 * ------------------------------------------------- */
function EIAToolInteractive() {
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const isMobile = useIsMobile()

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  const domainScores = DOMAINS.map(dom => {
    const vals = dom.questions.map((_, qi) => answers[dom.key + '_' + qi]).filter(v => v !== undefined)
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
    return {
      ...dom,
      score: Math.round((avg / 5) * 100),
      answeredCount: vals.length,
    }
  })

  const totalScore = Math.round(domainScores.reduce((sum, d) => sum + (d.score * d.weight), 0))
  const maturity = getMaturity(totalScore)
  const maturityKey = totalScore >= 90 ? 'exceptional' : totalScore >= 80 ? 'high' : totalScore >= 70 ? 'adequate' : totalScore >= 60 ? 'partial' : totalScore >= 50 ? 'poor' : 'inadequate'

  const setAnswer = (domKey, qi, value) => {
    setAnswers(prev => ({ ...prev, [domKey + '_' + qi]: value }))
  }

  const reset = () => {
    setAnswers({})
    setShowResults(false)
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ borderBottom: '1px solid ' + BORDER, padding: isMobile ? '12px 16px' : '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText style={{ width: 18, height: 18, color: '#000' }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>ENVIRONMENTAL IMPACT <span style={{ color: ACCENT }}>ASSESSMENT SCORE</span></div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
          </div>
        </div>
        <LanguageToggle />
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 0, maxWidth: 1400, margin: '0 auto' }}>
        {/* Score summary on mobile, above questions */}
        {isMobile && (
          <div style={{ padding: '16px 16px 0' }}>
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: '1px solid ' + BORDER, padding: 16, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 14 }}>{t('common.progress')}</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 4 }}>
                <div style={{ height: 6, width: progress + '%', backgroundColor: ACCENT, borderRadius: 3, transition: 'width 0.3s' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                <span style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</span>
                <span style={{ fontSize: 20, fontWeight: 900, color: maturity.color }}>{totalScore} <span style={{ fontSize: 11, fontWeight: 600 }}>{t(`eia_tool.tool.maturity.${maturityKey}.label`)}</span></span>
              </div>
            </div>
          </div>
        )}
        <div style={{ flex: 1, padding: isMobile ? '16px 16px' : '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{t('eia_tool.tool.title')}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>
            {t('eia_tool.tool.subtitle')}
          </p>

          {DOMAINS.map(dom => {
            const domAnswered = dom.questions.filter((_, qi) => answers[dom.key + '_' + qi] !== undefined).length
            const DomIcon = dom.icon
            return (
              <div key={dom.key} style={{ backgroundColor: CARD, borderRadius: 16, border: '1px solid ' + BORDER, padding: 24, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: dom.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <DomIcon style={{ width: 18, height: 18, color: dom.color }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: WHITE }}>{t(`eia_tool.tool.sections.${dom.key}.label`)}</div>
                      <div style={{ fontSize: 12, color: MUTED }}>{t('eia_tool.tool.weight_of', { pct: dom.pct })}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED }}>{domAnswered}/{dom.questions.length} {t('common.answered')}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {dom.questions.map((q, qi) => {
                    const key = dom.key + '_' + qi
                    const selected = answers[key]
                    return (
                      <div key={qi}>
                        <div style={{ fontSize: 14, color: WHITE, marginBottom: 10, lineHeight: 1.5 }}>{q}</div>
                        <div style={isMobile ? { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 } : { display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {SCALE.map(opt => (
                            <button key={opt.value} onClick={() => setAnswer(dom.key, qi, opt.value)}
                              style={{
                                padding: '8px 10px', borderRadius: 8, fontSize: 12, flex: '1 1 auto', minWidth: 90,
                                border: '1px solid ' + (selected === opt.value ? ACCENT : BORDER),
                                backgroundColor: selected === opt.value ? ACCENT + '20' : CARD2,
                                color: selected === opt.value ? ACCENT : MUTED,
                                fontWeight: selected === opt.value ? 700 : 400,
                                cursor: 'pointer', transition: 'all 0.15s', textAlign: 'center',
                              }}>
                              <div style={{ fontSize: 11, fontWeight: 800, marginBottom: 2 }}>{opt.value}</div>
                              <div style={{ fontSize: 10 }}>{opt.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button onClick={() => setShowResults(true)}
              style={{ flex: 1, padding: '16px 24px', borderRadius: 12, background: 'linear-gradient(135deg, ' + ACCENT + ', #0D7A85)', border: 'none', color: '#000', fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              See My Results
            </button>
            <button onClick={reset} style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: '1px solid ' + BORDER, cursor: 'pointer' }}>
              <RefreshCw style={{ width: 18, height: 18, color: MUTED }} />
            </button>
          </div>

          {showResults && (
            <div style={{ marginTop: 32, backgroundColor: CARD, border: '1px solid ' + BORDER, borderRadius: 20, padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
                <h2 style={{ fontSize: 22, fontWeight: 900, color: WHITE, margin: 0 }}>{t('eia_tool.tool.results_title')}</h2>
                <button onClick={() => setShowResults(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: MUTED }}>
                  <X style={{ width: 20, height: 20 }} />
                </button>
              </div>
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div style={{ fontSize: 72, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 14, color: MUTED, marginTop: 4 }}>{t('eia_tool.tool.score_label')}</div>
                <div style={{ marginTop: 12, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 15, fontWeight: 700, padding: '6px 20px', borderRadius: 24 }}>{t(`eia_tool.tool.maturity.${maturityKey}.label`)}</div>
                <p style={{ fontSize: 14, color: MUTED, marginTop: 12 }}>{t(`eia_tool.tool.maturity.${maturityKey}.desc`)}</p>
              </div>
              <div style={{ height: 1, backgroundColor: BORDER, margin: '0 0 24px' }} />
              <h3 style={{ fontSize: 16, fontWeight: 800, color: WHITE, margin: '0 0 16px' }}>{t('eia_tool.tool.domain_breakdown')}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {domainScores.map(d => {
                  const DomIcon = d.icon
                  return (
                    <div key={d.key}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <DomIcon style={{ width: 14, height: 14, color: d.color }} />
                          <span style={{ fontSize: 13, color: WHITE, fontWeight: 600 }}>{t(`eia_tool.tool.sections.${d.key}.label`)}</span>
                          <span style={{ fontSize: 11, color: MUTED }}>({d.pct})</span>
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 800, color: d.color }}>{d.score}%</span>
                      </div>
                      <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3 }}>
                        <div style={{ height: 6, width: d.score + '%', backgroundColor: d.color, borderRadius: 3, transition: 'width 0.5s' }} />
                      </div>
                      <div style={{ fontSize: 11, color: MUTED, marginTop: 3 }}>{d.answeredCount}/{d.questions.length} {t('eia_tool.tool.questions_answered')}</div>
                    </div>
                  )
                })}
              </div>
              <div style={{ marginTop: 24, textAlign: 'center' }}>
                <button onClick={reset} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 24px', borderRadius: 10, backgroundColor: CARD2, border: '1px solid ' + BORDER, color: MUTED, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                  <RefreshCw style={{ width: 16, height: 16 }} /> {t('eia_tool.tool.start_new')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: sticky score panel (desktop only) */}
        {!isMobile && (
        <div style={{ width: 340, flexShrink: 0, padding: '32px 24px 32px 0' }}>
          <div style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: '1px solid ' + BORDER, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>{t('common.progress')}</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 6 }}>
                <div style={{ height: 6, width: progress + '%', backgroundColor: ACCENT, borderRadius: 3, transition: 'width 0.3s' }} />
              </div>
              <div style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</div>
            </div>

            <div style={{ backgroundColor: CARD, borderRadius: 16, border: '1px solid ' + BORDER, padding: 20 }}>
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>{t('eia_tool.tool.live_score')}</div>
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: maturity.color, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>{t('common.out_of_100')}</div>
                <div style={{ marginTop: 10, display: 'inline-block', backgroundColor: maturity.color + '20', color: maturity.color, fontSize: 13, fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>{t(`eia_tool.tool.maturity.${maturityKey}.label`)}</div>
                <p style={{ fontSize: 12, color: MUTED, marginTop: 8, lineHeight: 1.4 }}>{t(`eia_tool.tool.maturity.${maturityKey}.desc`)}</p>
              </div>
              <div style={{ height: 1, backgroundColor: BORDER, margin: '16px 0' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {domainScores.map(s => (
                  <div key={s.key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{t(`eia_tool.tool.sections.${s.key}.label`)}</span>
                      <span style={{ fontSize: 11, color: WHITE, fontWeight: 700 }}>{s.score}%</span>
                    </div>
                    <div style={{ height: 4, backgroundColor: CARD2, borderRadius: 2 }}>
                      <div style={{ height: 4, width: s.score + '%', backgroundColor: s.color, borderRadius: 2, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowResults(true)}
                style={{ marginTop: 20, width: '100%', padding: '12px', borderRadius: 10, background: 'linear-gradient(135deg, ' + ACCENT + ', #0D7A85)', border: 'none', color: '#000', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                See Full Results
              </button>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------
 * Default export -- landing / tool gate
 * ------------------------------------------------- */
export default function EIATool() {
  const [showTool, setShowTool] = useState(false)
  if (!showTool) return <EIALandingPage onStart={() => setShowTool(true)} />
  return <EIAToolInteractive />
}
