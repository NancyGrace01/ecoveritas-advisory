import { useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AuthGate from '../../components/ui/AuthGate'
import RichTextEditor from '../../components/ui/RichTextEditor'
import FileUpload from '../../components/ui/FileUpload'
import api from '../../utils/api'
import { Save, Download, ChevronDown, ChevronUp, Paperclip, Eye } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import PreviewModal from '../../components/ui/PreviewModal'
import { exportCanvasPDF } from '../../utils/exportUtils'

const ACCENT = 'teal'
const FREE_CANVAS_KEYS = ['startup_canvas','lean_canvas','business_model_canvas','value_proposition','tows_matrix','sustainable_bmc','iro_canvas','esg_bmc']

const CANVAS_CONFIGS = {
  startup_canvas: { name:'Startup Canvas', description:'Comprehensive startup planning canvas.', sections:[
    {key:'problem',label:'Problem Landscape',placeholder:'What problem are you solving?'},
    {key:'customer',label:'Customer & Market',placeholder:'Who is your ideal customer?'},
    {key:'value_prop',label:'Value Proposition',placeholder:'What unique value do you deliver?'},
    {key:'solution',label:'Solution Design',placeholder:'Describe your solution.'},
    {key:'business_model',label:'Business Model',placeholder:'How do you make money?'},
    {key:'channels',label:'Channels',placeholder:'How do you reach customers?'},
    {key:'operations',label:'Operations',placeholder:'Key activities and resources.'},
    {key:'growth',label:'Growth Strategy',placeholder:'How do you scale?'},
    {key:'risk',label:'Risk Management',placeholder:'What are your biggest risks?'},
  ]},
  lean_canvas: { name:'The Lean Canvas', description:'12-block lean startup canvas for rapid iteration.', sections:[
    {key:'problem',label:'Problem',placeholder:'Top 3 problems customers face'},
    {key:'existing_alternatives',label:'Existing Alternatives',placeholder:'How customers solve this today'},
    {key:'solution',label:'Solution',placeholder:'Top 3 features of your solution'},
    {key:'key_metrics',label:'Key Metrics',placeholder:'Key activities you measure'},
    {key:'uvp',label:'Unique Value Proposition',placeholder:'Why you are different'},
    {key:'high_level_concept',label:'High Level Concept',placeholder:'We are X for Y'},
    {key:'unfair_advantage',label:'Unfair Advantage',placeholder:'Cannot be easily copied or bought'},
    {key:'channels',label:'Channels',placeholder:'Path to customers'},
    {key:'customer_segments',label:'Customer Segments',placeholder:'Target customers and early adopters'},
    {key:'cost_structure',label:'Cost Structure',placeholder:'CAC, hosting, team costs'},
    {key:'revenue_streams',label:'Revenue Streams',placeholder:'Revenue model and pricing'},
  ]},
  business_model_canvas: { name:'Business Model Canvas', description:'Classic 9-block business model canvas.', sections:[
    {key:'key_partners',label:'Key Partners',placeholder:'Key partners and suppliers'},
    {key:'key_activities',label:'Key Activities',placeholder:'Activities your value prop requires'},
    {key:'key_resources',label:'Key Resources',placeholder:'Resources your value prop requires'},
    {key:'value_propositions',label:'Value Propositions',placeholder:'What value do you deliver?'},
    {key:'customer_relationships',label:'Customer Relationships',placeholder:'Type of relationship customers expect'},
    {key:'channels',label:'Channels',placeholder:'How you reach customer segments'},
    {key:'customer_segments',label:'Customer Segments',placeholder:'For whom are you creating value?'},
    {key:'cost_structure',label:'Cost Structure',placeholder:'Most important costs'},
    {key:'revenue_streams',label:'Revenue Streams',placeholder:'How customers pay'},
  ]},
  value_proposition: { name:'Value Proposition Canvas', description:'Align product with customer jobs, pains, and gains.', sections:[
    {key:'customer_jobs',label:'Customer Jobs',placeholder:'What jobs is the customer trying to get done?'},
    {key:'customer_pains',label:'Customer Pains',placeholder:'What annoys customers?'},
    {key:'customer_gains',label:'Customer Gains',placeholder:'What outcomes do customers want?'},
    {key:'products_services',label:'Products & Services',placeholder:'What you offer'},
    {key:'pain_relievers',label:'Pain Relievers',placeholder:'How you alleviate pains'},
    {key:'gain_creators',label:'Gain Creators',placeholder:'How you create gains'},
  ]},
  tows_matrix: { name:'TOWS Matrix', description:'Convert SWOT into actionable strategies.', sections:[
    {key:'strengths',label:'Strengths (S)',placeholder:'Internal strengths'},
    {key:'weaknesses',label:'Weaknesses (W)',placeholder:'Internal weaknesses'},
    {key:'opportunities',label:'Opportunities (O)',placeholder:'External opportunities'},
    {key:'threats',label:'Threats (T)',placeholder:'External threats'},
    {key:'so_strategies',label:'SO Strategies',placeholder:'Use strengths to exploit opportunities'},
    {key:'st_strategies',label:'ST Strategies',placeholder:'Use strengths to avoid threats'},
    {key:'wo_strategies',label:'WO Strategies',placeholder:'Overcome weaknesses via opportunities'},
    {key:'wt_strategies',label:'WT Strategies',placeholder:'Minimise weaknesses and avoid threats'},
  ]},
  '3factor_tows': { name:'3-Factor TOWS Matrix', description:'Analyse three strategic factors simultaneously across four interaction models: Transformation (SWO), Resilience (SWT), Expansion (SOT), and Adaptation (WOT).', sections:[
    {key:'strengths', label:'Strengths (S)', placeholder:'Internal strengths to leverage'},
    {key:'weaknesses', label:'Weaknesses (W)', placeholder:'Internal weaknesses to address'},
    {key:'opportunities', label:'Opportunities (O)', placeholder:'External opportunities to exploit'},
    {key:'threats', label:'Threats (T)', placeholder:'External threats to navigate'},
    {key:'swo_transformation', label:'SWO — Transformation Strategy (S+W+O)', placeholder:'How can you use your strengths and overcome weaknesses to capture this opportunity?'},
    {key:'swt_resilience', label:'SWT — Resilience Strategy (S+W+T)', placeholder:'How do your strengths compensate for weaknesses when facing this threat?'},
    {key:'sot_expansion', label:'SOT — Strategic Expansion (S+O+T)', placeholder:'How can your strengths help you seize the opportunity while avoiding the threat?'},
    {key:'wot_adaptation', label:'WOT — Adaptation Strategy (W+O+T)', placeholder:'What adaptive strategies will help you overcome weaknesses and avoid threats while capturing opportunities?'},
  ]},
  '4factor_tows': { name:'4-Factor TOWS Matrix', description:'Explore how the sequence of SWOT factors shapes strategy. Six sequence architectures reveal different strategic pressure flows.', sections:[
    {key:'strengths', label:'Strengths (S)', placeholder:'Internal strengths'},
    {key:'weaknesses', label:'Weaknesses (W)', placeholder:'Internal weaknesses'},
    {key:'opportunities', label:'Opportunities (O)', placeholder:'External opportunities'},
    {key:'threats', label:'Threats (T)', placeholder:'External threats'},
    {key:'swot_flow', label:'SWOT Flow — Strength-led Strategy', placeholder:'Starting from strengths: how do your S shape W, O, and T interactions?'},
    {key:'sowt_flow', label:'SOWT Flow — Opportunity-first Strategy', placeholder:'Starting from opportunities: what strengths do you need to seize them?'},
    {key:'twos_flow', label:'TWOS Flow — Threat-driven Strategy', placeholder:'Threats drive everything: how do they expose weaknesses and block opportunities?'},
    {key:'strategic_priorities', label:'Strategic Priorities from All Sequences', placeholder:'Across all sequence architectures, what are your top 3 strategic priorities?'},
  ]},
  '4quarters': { name:'4 Quarters Canvas', description:'Strategic planning across four dimensions: Strategic Foundations, Opportunity & Growth, Operational Execution, and Future Readiness.', sections:[
    {key:'q1_vision', label:'Q1 — Strategic Foundations: Vision & Direction', placeholder:'What is your strategic vision? What are your long-term objectives?'},
    {key:'q1_values', label:'Q1 — Strategic Foundations: Core Values & Principles', placeholder:'What values guide your decisions and define your culture?'},
    {key:'q2_opportunities', label:'Q2 — Opportunity & Growth: Market Opportunities', placeholder:'What market gaps and growth opportunities have you identified?'},
    {key:'q2_innovation', label:'Q2 — Opportunity & Growth: Innovation & Differentiation', placeholder:'How will you innovate and differentiate to capture these opportunities?'},
    {key:'q3_execution', label:'Q3 — Operational Execution: Key Priorities (90 days)', placeholder:'What are your top operational priorities for the next 90 days?'},
    {key:'q3_kpis', label:'Q3 — Operational Execution: KPIs & Milestones', placeholder:'What metrics will you track? What milestones mark progress?'},
    {key:'q4_risks', label:'Q4 — Future Readiness: Risk & Scenario Planning', placeholder:'What risks must you prepare for? What scenarios could disrupt your strategy?'},
    {key:'q4_resilience', label:'Q4 — Future Readiness: Resilience & Adaptability', placeholder:'How will you build resilience and adapt to future changes?'},
  ]},
  'balanced_scorecard': { name:'Balanced Scorecard', description:'Five-perspective performance management: Financial, Customer, Internal Processes, Learning & Growth, and Sustainability.', sections:[
    {key:'financial_objectives', label:'Financial Perspective — Objectives', placeholder:'What financial outcomes must you achieve?'},
    {key:'financial_kpis', label:'Financial Perspective — KPIs & Targets', placeholder:'Revenue growth, profitability, ROI targets'},
    {key:'customer_objectives', label:'Customer Perspective — Objectives', placeholder:'What customer outcomes must you achieve?'},
    {key:'customer_kpis', label:'Customer Perspective — KPIs & Targets', placeholder:'NPS, retention, satisfaction, market share targets'},
    {key:'internal_objectives', label:'Internal Processes — Objectives', placeholder:'What internal processes must you excel at?'},
    {key:'internal_kpis', label:'Internal Processes — KPIs & Targets', placeholder:'Cycle time, quality, efficiency targets'},
    {key:'learning_objectives', label:'Learning & Growth — Objectives', placeholder:'How will your people and systems develop?'},
    {key:'sustainability_objectives', label:'Sustainability Perspective — Objectives', placeholder:'What ESG and sustainability goals are embedded in your strategy?'},
    {key:'sustainability_kpis', label:'Sustainability Perspective — KPIs & Targets', placeholder:'Carbon targets, diversity metrics, governance scores'},
  ]},
  'client_insight': { name:'Client Insight Matrix', description:'Deep customer profiling — demographics, decision authority, pain points, and engagement strategy.', sections:[
    {key:'segment', label:'Customer Segment & Persona', placeholder:'Name this persona. What segment do they represent?'},
    {key:'demographics', label:'Demographics & Background', placeholder:'Age, role, industry, company size, location, education'},
    {key:'decision_authority', label:'Job Role & Decision Authority', placeholder:'What is their buying power? Are they the decision-maker, influencer, or user?'},
    {key:'pain_points', label:'Key Pain Points & Frustrations', placeholder:'What problems do they struggle with daily? What keeps them up at night?'},
    {key:'buying_behaviour', label:'Buying Behaviour & Criteria', placeholder:'How do they evaluate solutions? What triggers a purchase decision?'},
    {key:'communication', label:'Communication Preferences', placeholder:'Where do they get information? What channels do they prefer?'},
    {key:'engagement_strategy', label:'Engagement Strategy', placeholder:'How will you reach, attract, and retain this customer?'},
  ]},
  'market_research': { name:'Market Research Template', description:'Comprehensive startup market research covering customers, competitors, market gaps, pricing, and risk.', sections:[
    {key:'business_overview', label:'Business Overview', placeholder:'Describe your business concept, industry, and the problem you are solving.'},
    {key:'target_market', label:'Target Market & Customer Segments', placeholder:'Who are your customers? Define primary and secondary segments with data.'},
    {key:'market_size', label:'Market Sizing (TAM, SAM, SOM)', placeholder:'Total Addressable Market, Serviceable Addressable Market, Serviceable Obtainable Market'},
    {key:'competitor_analysis', label:'Competitive Analysis', placeholder:'Who are your direct and indirect competitors? What are their strengths and weaknesses?'},
    {key:'market_gaps', label:'Market Gaps & Opportunities', placeholder:'What needs are currently unmet? Where is the whitespace?'},
    {key:'pricing_research', label:'Pricing Research', placeholder:"What do competitors charge? What is customers' willingness to pay?"},
    {key:'positioning', label:'Market Positioning', placeholder:'How will you position your product/service against competitors?'},
    {key:'risks', label:'Market Risks & Mitigation', placeholder:'What market risks could affect your entry strategy? How will you mitigate them?'},
  ]},
  'pestel': { name:'PESTEL Analysis', description:'Macro-environment scanning across Political, Economic, Social, Technological, Environmental, and Legal factors.', sections:[
    {key:'political', label:'Political Factors', placeholder:'Government policy, political stability, tax policy, trade restrictions, labour law'},
    {key:'economic', label:'Economic Factors', placeholder:'Economic growth, exchange rates, inflation, interest rates, employment levels'},
    {key:'social', label:'Social Factors', placeholder:'Cultural trends, demographics, consumer attitudes, lifestyle changes, education levels'},
    {key:'technological', label:'Technological Factors', placeholder:'Technology innovations, automation, R&D activity, digital disruption, cybersecurity'},
    {key:'environmental', label:'Environmental Factors', placeholder:'Climate change, environmental regulations, sustainability pressures, carbon targets'},
    {key:'legal', label:'Legal Factors', placeholder:'Employment law, health & safety, data protection, consumer law, industry-specific regulation'},
    {key:'strategic_implications', label:'Strategic Implications', placeholder:'Given this PESTEL analysis, what are your top strategic priorities and risks?'},
  ]},
  'pitch_canvas': { name:'Pitch Canvas', description:'A 13-section one-page pitch storytelling framework — from the big change through to your investment ask.', sections:[
    {key:'big_change', label:'The Big Change', placeholder:'What macro trend or shift is creating this opportunity right now?'},
    {key:'problem', label:'The Problem', placeholder:'What critical problem does your target customer face?'},
    {key:'solution', label:'The Solution', placeholder:'How does your product/service solve this problem?'},
    {key:'uvp', label:'Unique Value Proposition', placeholder:'What makes your solution uniquely valuable? Why you, why now?'},
    {key:'market_validation', label:'Market Validation', placeholder:'What evidence do you have that this market exists and wants your solution?'},
    {key:'business_model', label:'Business Model', placeholder:'How do you make money? What is your pricing and revenue structure?'},
    {key:'market_opportunity', label:'Market Opportunity', placeholder:'TAM, SAM, SOM — how big is this market?'},
    {key:'go_to_market', label:'Go-to-Market Strategy', placeholder:'How will you acquire your first customers? What are your key channels?'},
    {key:'traction', label:'Traction', placeholder:'What have you achieved so far? Revenue, users, pilots, partnerships?'},
    {key:'team', label:'The Team', placeholder:'Who are the founders and key team members? Why are you uniquely positioned to win?'},
    {key:'investment_ask', label:'Investment Ask', placeholder:'How much are you raising? What will you use it for?'},
    {key:'timing', label:'Why Now?', placeholder:'Why is this the right moment for this business?'},
    {key:'strategic_risks', label:'Strategic Risks', placeholder:'What are the biggest risks to your plan and how are you mitigating them?'},
  ]},
  'smart_plus': { name:'SMART+ Canvas', description:'Extended SMART goal framework with Added Dimensions: accountability, resilience, stakeholder impact, innovation, and sustainability.', sections:[
    {key:'objective', label:'Objective Statement', placeholder:'State your goal clearly in one sentence.'},
    {key:'specific', label:'Strategically Specific', placeholder:'What exactly will be accomplished? Who is involved? What are the boundaries?'},
    {key:'measurable', label:'Measurable Impact', placeholder:'How will you measure success? What are the quantitative targets?'},
    {key:'achievable', label:'Achievable Capacity', placeholder:'What resources and capabilities are required? Is this realistic given constraints?'},
    {key:'relevant', label:'Relevant Alignment', placeholder:'How does this goal align to your strategic priorities and stakeholder expectations?'},
    {key:'time_bound', label:'Time-Bound Horizon', placeholder:'What is the deadline? What are the key milestones along the way?'},
    {key:'added_dimensions', label:'Added Dimensions (accountability, resilience, sustainability)', placeholder:'Who is accountable? What could derail this goal? What is the sustainability impact?'},
    {key:'kpis', label:'KPIs & Success Metrics', placeholder:'List the specific KPIs you will track to measure progress toward this objective.'},
  ]},
  'swot': { name:'SWOT Analysis', description:'Classic SWOT with ESG and sustainability overlays — go beyond traditional analysis to surface long-term resilience factors.', sections:[
    {key:'strengths', label:'Strengths', placeholder:'Internal advantages: capabilities, resources, competitive advantages, ESG leadership'},
    {key:'weaknesses', label:'Weaknesses', placeholder:'Internal limitations: skill gaps, resource constraints, ESG exposure, operational weaknesses'},
    {key:'opportunities', label:'Opportunities', placeholder:'External opportunities: market trends, regulatory tailwinds, sustainability demand, technology'},
    {key:'threats', label:'Threats', placeholder:'External threats: competitive pressure, regulatory risk, climate risk, market disruption'},
    {key:'esg_overlays', label:'ESG Overlays', placeholder:'How do ESG factors (carbon exposure, governance gaps, social risk) affect each SWOT quadrant?'},
    {key:'strategic_priorities', label:'Strategic Priorities', placeholder:'Based on this SWOT, what are your top 3 strategic priorities for the next 12 months?'},
  ]},
  'strategic_channel': { name:'Strategic Channel Experience Canvas', description:'Map your customer channel experience across touchpoints and design a cohesive multi-channel strategy.', sections:[
    {key:'channel_inventory', label:'Channel Inventory', placeholder:'List all channels through which you reach or serve customers (digital, physical, partner)'},
    {key:'customer_journey', label:'Customer Journey per Channel', placeholder:'Map the key touchpoints a customer experiences in each channel from awareness to retention'},
    {key:'experience_gaps', label:'Experience Gaps & Friction Points', placeholder:'Where do customers drop off or face friction? What is inconsistent across channels?'},
    {key:'channel_performance', label:'Channel Performance Metrics', placeholder:'What are the conversion rates, CAC, and LTV for each channel?'},
    {key:'optimisation_strategy', label:'Channel Optimisation Strategy', placeholder:'What changes will you make to improve performance and consistency across channels?'},
    {key:'integration_plan', label:'Omnichannel Integration Plan', placeholder:'How will you create a seamless experience as customers move between channels?'},
  ]},
  'competitor_analysis': { name:'Strategic Competitor Analysis', description:'Comprehensive competitor intelligence across strategy, positioning, ESG, financial strength, and digital maturity.', sections:[
    {key:'competitor_map', label:'Competitor Identification & Market Map', placeholder:'List your top 5 direct and 3 indirect competitors. Draw the competitive landscape.'},
    {key:'market_positioning', label:'Market Positioning Comparison', placeholder:'How does each competitor position itself? What segment do they target?'},
    {key:'product_value', label:'Products, Services & Value Proposition', placeholder:'What do they offer? How does their value proposition compare to yours?'},
    {key:'pricing', label:'Pricing & Revenue Model', placeholder:'What are their prices? What revenue model do they use?'},
    {key:'marketing_branding', label:'Marketing & Branding Strategy', placeholder:'What channels do they use? What is their brand identity and messaging?'},
    {key:'operations_tech', label:'Operations & Technology', placeholder:'What operational advantages do they have? What technology powers their business?'},
    {key:'esg_positioning', label:'ESG & Sustainability Positioning', placeholder:'How do competitors address ESG? Is this a differentiator in your market?'},
    {key:'financial_strength', label:'Financial Strength & Funding', placeholder:'What is their revenue, funding, or market share? Are they growing or declining?'},
    {key:'vulnerabilities', label:'Risks & Vulnerabilities', placeholder:'Where are they weak? What gaps can you exploit?'},
    {key:'benchmarking', label:'Competitive Benchmarking Matrix', placeholder:'Rate yourself vs. top 3 competitors across 5 key dimensions (1-10).'},
  ]},
  'circular_bmc': { name:'Circular Business Model Canvas', description:'Redesign your business model around circular economy principles — reduce, reuse, recover, and regenerate.', sections:[
    {key:'circular_loop', label:'Circular Loop (Take → Make → Use → Reuse → Return)', placeholder:'How do resources flow through your business model in a circular way?'},
    {key:'cooperation_model', label:'Cooperation Model', placeholder:'What partnerships enable your circular model? Who handles reverse logistics, recycling, or remanufacturing?'},
    {key:'circular_value_loops', label:'Circular Value Loops', placeholder:'What loops do you create — product life extension, sharing platforms, material recovery?'},
    {key:'circular_value_promise', label:'Circular Value Promise', placeholder:'What circular economy value do you promise customers and society?'},
    {key:'reverse_logistics', label:'Reverse Logistics & Recovery', placeholder:'How do you take back, recycle, or regenerate products and materials at end of life?'},
    {key:'circular_metrics', label:'Circular Economy Metrics', placeholder:'How will you measure circularity? Material recovery rates, waste diverted, lifecycle carbon?'},
  ]},
  'integrated_scorecard': { name:'Integrated Value Creation Scorecard', description:'A modernised Balanced Scorecard embedding sustainability, climate resilience, ESG governance, and double materiality.', sections:[
    {key:'purpose_layer', label:'Purpose Layer', placeholder:"What is your organisation's purpose beyond profit? How does it connect to societal and environmental value?"},
    {key:'financial_impact_materiality', label:'Financial Materiality', placeholder:'What sustainability issues create financial risk or opportunity for your business?'},
    {key:'impact_materiality', label:'Impact Materiality', placeholder:"What are your organisation's most significant impacts on people, planet, and prosperity?"},
    {key:'esg_governance', label:'ESG Governance & Board Oversight', placeholder:'How is sustainability governed at board and executive level?'},
    {key:'climate_resilience', label:'Climate Resilience', placeholder:'How is your strategy resilient to physical and transition climate risks?'},
    {key:'innovation_readiness', label:'Innovation & Future Readiness', placeholder:'What innovations will drive long-term sustainable value creation?'},
    {key:'stakeholder_value', label:'Stakeholder Value Creation', placeholder:'How do you create and measure value for all stakeholders — not just shareholders?'},
    {key:'long_term_targets', label:'Long-term Targets & KPIs', placeholder:'What are your 5-10 year integrated value creation targets across financial and impact dimensions?'},
  ]},
  'materiality_matrix': { name:'Materiality Matrix', description:'Two-stage materiality assessment: Stakeholder Materiality Mapping (Stage 1) then Matrix prioritisation (Stage 2).', sections:[
    {key:'stakeholder_groups', label:'Stage 1 — Stakeholder Groups', placeholder:'List your key stakeholder groups: investors, employees, customers, regulators, communities, NGOs'},
    {key:'esg_topics', label:'Stage 1 — ESG Topics to Assess', placeholder:'List 10-15 ESG topics relevant to your business (climate, water, labour, governance, etc.)'},
    {key:'stakeholder_scores', label:'Stage 1 — Stakeholder Materiality Scores (1-5)', placeholder:'For each topic, rate importance to each stakeholder group (1=low, 5=very high)'},
    {key:'business_impact_scores', label:'Stage 2 — Business Impact Scores (1-5)', placeholder:'For each topic, rate the potential business impact/risk (1=low, 5=critical)'},
    {key:'high_priority_issues', label:'Stage 2 — High Priority Issues (top right of matrix)', placeholder:'Which topics score highest on both stakeholder importance AND business impact?'},
    {key:'strategic_response', label:'Strategic Response', placeholder:'For your top 5 material topics, what is your strategic response and target?'},
  ]},
  'stakeholder_insight': { name:'Stakeholder Insight Canvas', description:'Strategic stakeholder intelligence and engagement framework — from profiling to action planning.', sections:[
    {key:'stakeholder_profile', label:'Stakeholder Profile', placeholder:'Who is this stakeholder? Type, organisation, role, relationship to your business'},
    {key:'power_priority', label:'Power & Priority Matrix', placeholder:'What is their power/influence level? What is their priority or interest in your organisation?'},
    {key:'psychology_expectations', label:'Stakeholder Psychology & Expectations', placeholder:'What motivates them? What do they fear? What outcomes do they expect from you?'},
    {key:'engagement_strategy', label:'Engagement Strategy', placeholder:'How, when, and through what channels will you engage this stakeholder?'},
    {key:'risk_conflict', label:'Risk & Conflict Mapping', placeholder:'What risks does this stakeholder pose? What conflicts might arise and how will you manage them?'},
    {key:'value_collaboration', label:'Value Creation & Collaboration', placeholder:'How can you create mutual value with this stakeholder? What joint initiatives are possible?'},
    {key:'action_plan', label:'Action Plan', placeholder:'What specific actions, owners, and timelines are in place for this stakeholder relationship?'},
  ]},
  'sustainable_swot': { name:'Sustainable SWOT Analysis', description:'SWOT enhanced with ESG intelligence, double materiality, and climate exposure — for sustainability-aware strategic planning.', sections:[
    {key:'pre_swot_intelligence', label:'Pre-SWOT Intelligence Stage', placeholder:'Financial materiality findings, impact materiality findings, climate risk exposure, stakeholder expectations'},
    {key:'esg_strengths', label:'Sustainable Strengths', placeholder:'ESG capabilities, sustainability credentials, circular economy assets, governance strengths'},
    {key:'esg_weaknesses', label:'Sustainable Weaknesses', placeholder:'ESG gaps, carbon exposure, social risks, governance weaknesses that need addressing'},
    {key:'esg_opportunities', label:'Sustainable Opportunities', placeholder:'Green market growth, regulatory tailwinds, sustainability-driven customer demand, impact investment access'},
    {key:'esg_threats', label:'Sustainable Threats', placeholder:'Physical climate risks, transition risks, stranded assets, regulatory penalties, reputational ESG risk'},
    {key:'strategic_actions', label:'Sustainable Strategic Actions', placeholder:'Based on this analysis, what are your top sustainability-informed strategic priorities?'},
  ]},
}

function getConfig(key) {
  return CANVAS_CONFIGS[key] || {
    name: key.replace(/_/g,' ').replace(/\b\w/g, l => l.toUpperCase()),
    description: 'Fill in each section of this strategic canvas.',
    sections: Array.from({length:6},(_,i)=>({key:'s'+i,label:'Section '+(i+1),placeholder:'Enter your content here...'}))
  }
}

export default function CanvasPage() {
  const { canvasKey } = useParams()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const canvasRef = useRef()

  const config = getConfig(canvasKey)
  const isFree = FREE_CANVAS_KEYS.includes(canvasKey)

  const [fieldFiles, setFieldFiles] = useState(() => Object.fromEntries(config.sections.map(s => [s.key, []])))
  const [canvasFiles, setCanvasFiles] = useState([])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [collapsed, setCollapsed] = useState({})
  const [showAttachments, setShowAttachments] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const location = useLocation()
  const [data, setData] = useState(() => location.state?.savedCanvas?.data || Object.fromEntries(config.sections.map(s => [s.key, ''])))
  const [title, setTitle] = useState(location.state?.savedCanvas?.title || 'Untitled')

  if (!isFree && !isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <AuthGate toolName={config.name} />
      </div>
    )
  }

  const handleChange = (key, html) => setData(prev => ({ ...prev, [key]: html }))
  const toggleCollapse = key => setCollapsed(prev => ({ ...prev, [key]: !prev[key] }))

  const save = async () => {
    if (!isAuthenticated) { navigate('/register'); return }
    setSaving(true)
    try {
      await api.post('/tools/canvas/' + canvasKey + '/', {
        title,
        data,
        field_attachments: fieldFiles,
        canvas_attachments: canvasFiles.map(f => f.id),
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (e) { console.error(e) }
    finally { setSaving(false) }
  }

  const exportPDF = async () => {
     setExporting(true)
     try {
       await exportCanvasPDF({
         canvasName: config.name,
         sections: config.sections,
         data,
         orgName: '',
         accent: null, // null = emerald (Ecoveritas) — pass '#0FA3B1' for EcoStart-up
       })
     } catch(e) { console.error(e) }
     finally { setExporting(false) }
   }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-2 ${isFree ? 'bg-teal-100 text-teal-700' : 'bg-slate-100 text-slate-600'}`}>
              {isFree ? 'FREE CANVAS' : 'PREMIUM CANVAS'}
            </span>
            <h1 className="text-3xl font-bold text-slate-900">{config.name}</h1>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={exportPDF} disabled={exporting}
              className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-slate-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
              <Download className="w-4 h-4" /> {exporting ? 'Exporting...' : 'PDF'}
            </button>
            <button onClick={save} disabled={saving}
              className={`flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors ${saved ? 'bg-teal-500' : 'bg-teal-600 hover:bg-teal-700'}`}>
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : saved ? 'Saved!' : 'Save'}
            </button>
          </div>
        </div>
        <p className="text-gray-500 text-sm">{config.description}</p>
        {!isAuthenticated && (
          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-sm text-amber-800">
            You're filling this canvas as a guest. <strong>Create a free account</strong> to save your work, attach files, and export.
          </div>
        )}
      </div>

      {/* Canvas title */}
      <div className="mb-6">
        <input value={title} onChange={e => setTitle(e.target.value)}
          className="w-full border-b-2 border-gray-200 focus:border-teal-500 outline-none text-xl font-semibold text-slate-800 pb-2 bg-transparent transition-colors"
          placeholder="Canvas title (e.g. Q3 2025 Strategy)" />
      </div>

      {/* Sections — rich text + inline attachment */}
      <div className="space-y-4" ref={canvasRef}>
        {config.sections.map((section, i) => (
          <div key={section.key} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-b border-gray-100 cursor-pointer"
              onClick={() => toggleCollapse(section.key)}>
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 text-xs font-bold flex items-center justify-center shrink-0">{i+1}</span>
                <span className="font-semibold text-slate-800 text-sm">{section.label}</span>
                {data[section.key] && data[section.key] !== '<p></p>' && (
                  <span className="w-2 h-2 rounded-full bg-teal-400 shrink-0" title="Has content" />
                )}
              </div>
              <div className="flex items-center gap-2">
                <div onClick={e => e.stopPropagation()}>
                  <FileUpload
                    mode="inline"
                    accent={ACCENT}
                    files={fieldFiles[section.key] || []}
                    onFilesChange={(files) => setFieldFiles(prev => ({ ...prev, [section.key]: files }))}
                    uploadUrl="/uploads/"
                  />
                </div>
                {collapsed[section.key] ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronUp className="w-4 h-4 text-gray-400" />}
              </div>
            </div>
            {!collapsed[section.key] && (
              <div className="p-4">
                <RichTextEditor
                  content={data[section.key]}
                  onChange={html => handleChange(section.key, html)}
                  placeholder={section.placeholder}
                  accent={ACCENT}
                  minHeight="120px"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Canvas-level Attachments panel */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <button
          onClick={() => setShowAttachments(v => !v)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            <Paperclip className="w-4 h-4 text-gray-400" />
            <span className="font-semibold text-slate-800 text-sm">Supporting Files & Documents</span>
            {canvasFiles.length > 0 && (
              <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full font-semibold">{canvasFiles.length}</span>
            )}
          </div>
          {showAttachments ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </button>
        {showAttachments && (
          <div className="mt-4">
            <FileUpload
              mode="panel"
              accent={ACCENT}
              files={canvasFiles}
              onFilesChange={setCanvasFiles}
              uploadUrl="/uploads/"
              label=""
            />
          </div>
        )}
      </div>

      {/* Bottom save */}
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={() => setPreviewOpen(true)}
          className="flex items-center gap-2 border border-gray-200 hover:bg-gray-50 text-slate-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
          <Eye className="w-4 h-4" /> Preview
        </button>
        <button onClick={exportPDF} disabled={exporting}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
          <Download className="w-4 h-4" /> {exporting ? 'Exporting...' : 'PDF'}
        </button>
        <button onClick={save} disabled={saving}
          className={`flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors ${saved ? 'bg-teal-500' : 'bg-teal-600 hover:bg-teal-700'}`}>
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Canvas'}
        </button>
      </div>

      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        type="canvas"
        title={title || config.name}
        accent="teal"
        data={{
          canvasName: config.name,
          sections: config.sections,
          sectionData: data,
          fieldFiles: fieldFiles,
          canvasFiles: canvasFiles,
        }}
        onExportPDF={exportPDF}
      />

    </div>
  )
}
