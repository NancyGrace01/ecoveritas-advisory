"""
Scoring logic for all assessment tools.
Faithfully implements the weighted formulas from the client-supplied Excel files.
"""

# ── ESG READINESS SCORE ──────────────────────────────────────────────────────
ESG_DOMAINS = {
    'environmental': {
        'weight': 0.35,
        'label': 'Environmental',
        'subdomains': {
            'climate_carbon': {'weight': 0.20, 'label': 'Climate & Carbon Intelligence'},
            'energy_efficiency': {'weight': 0.18, 'label': 'Energy Efficiency'},
            'water_stewardship': {'weight': 0.15, 'label': 'Water Stewardship'},
            'circular_economy': {'weight': 0.15, 'label': 'Circular Economy & Waste'},
            'biodiversity': {'weight': 0.12, 'label': 'Biodiversity & Land Use'},
            'supply_chain_env': {'weight': 0.20, 'label': 'Supply Chain (Environmental)'},
        }
    },
    'social': {
        'weight': 0.30,
        'label': 'Social',
        'subdomains': {
            'workforce': {'weight': 0.25, 'label': 'Workforce & Labour Practices'},
            'human_rights': {'weight': 0.20, 'label': 'Human Rights'},
            'health_safety': {'weight': 0.20, 'label': 'Health & Safety'},
            'community': {'weight': 0.15, 'label': 'Community Impact'},
            'diversity': {'weight': 0.20, 'label': 'Diversity, Equity & Inclusion'},
        }
    },
    'governance': {
        'weight': 0.35,
        'label': 'Governance',
        'subdomains': {
            'board_oversight': {'weight': 0.25, 'label': 'Board ESG Oversight'},
            'ethics': {'weight': 0.25, 'label': 'Ethics & Anti-Corruption'},
            'transparency': {'weight': 0.20, 'label': 'Transparency & Disclosure'},
            'risk_management': {'weight': 0.15, 'label': 'ESG Risk Management'},
            'stakeholder': {'weight': 0.15, 'label': 'Stakeholder Engagement'},
        }
    }
}

ESG_MATURITY_LEVELS = [
    (0, 20, 'No Evidence', 'No ESG practices in place. Immediate action required.', '#E74C3C'),
    (20, 40, 'Initial Awareness', 'Some awareness but no structured approach.', '#E67E22'),
    (40, 60, 'Developing', 'Basic ESG practices exist but are inconsistent.', '#F39C12'),
    (60, 75, 'Established', 'Structured ESG programme with measurable outcomes.', '#2ECC71'),
    (75, 90, 'Advanced', 'Comprehensive ESG integration across operations.', '#1ABC9C'),
    (90, 101, 'Industry Leadership', 'Best-in-class ESG performance and disclosure.', '#2980B9'),
]

# ── IFRS S1 & S2 READINESS ────────────────────────────────────────────────────
IFRS_DOMAINS = {
    'governance': {'weight': 0.20, 'label': 'Governance'},
    'strategy': {'weight': 0.30, 'label': 'Strategy'},
    'risk_management': {'weight': 0.15, 'label': 'Risk Management'},
    'metrics_targets': {'weight': 0.25, 'label': 'Metrics & Targets'},
    'quality_assessment': {'weight': 0.10, 'label': 'Quality Assessment'},
}

IFRS_MATURITY_LEVELS = [
    (0, 25, 'Not Ready', 'Significant gaps — not prepared for IFRS S1/S2 disclosure.', '#E74C3C'),
    (25, 50, 'Early Stage', 'Partial readiness — foundational work needed.', '#E67E22'),
    (50, 70, 'Developing', 'Core elements in place — gaps remain in key areas.', '#F39C12'),
    (70, 85, 'Substantially Ready', 'Most requirements met — minor gaps to address.', '#2ECC71'),
    (85, 101, 'Ready', 'Fully prepared for IFRS S1/S2 compliant disclosure.', '#1ABC9C'),
]

# ── QNV2030 ───────────────────────────────────────────────────────────────────
QNV_DOMAINS = {
    'human_development': {'weight': 0.25, 'label': 'Human Development'},
    'social_development': {'weight': 0.25, 'label': 'Social Development'},
    'economic_development': {'weight': 0.25, 'label': 'Economic Development'},
    'environmental_development': {'weight': 0.25, 'label': 'Environmental Development'},
}

QNV_MATURITY_LEVELS = [
    (0, 20, 'Not Available', 'No alignment with QNV2030 pillars.', '#E74C3C'),
    (20, 40, 'Ad Hoc', 'Awareness exists but no structured alignment.', '#E67E22'),
    (40, 60, 'Developing', 'Some practices aligned to QNV2030 goals.', '#F39C12'),
    (60, 80, 'Established', 'Clear alignment with measurable contribution.', '#2ECC71'),
    (80, 101, 'Leading Practice', 'Exemplary QNV2030 alignment and contribution.', '#1ABC9C'),
]

# ── ENVIRONMENTAL IMPACT ASSESSMENT ──────────────────────────────────────────
EIA_DOMAINS = {
    'executive_summary': {'weight': 0.048, 'label': 'Executive Summary'},
    'legal_framework': {'weight': 0.0945, 'label': 'Legal & Regulatory Framework'},
    'project_description': {'weight': 0.2045, 'label': 'Project Description'},
    'env_social_baseline': {'weight': 0.135, 'label': 'Environmental & Social Baseline'},
    'impact_assessment': {'weight': 0.273, 'label': 'Impact Assessment'},
    'alternatives_analysis': {'weight': 0.107, 'label': 'Alternatives Analysis'},
    'management_plan': {'weight': 0.094, 'label': 'Environmental Management Plan'},
    'stakeholder_consultation': {'weight': 0.044, 'label': 'Stakeholder Consultation'},
}

EIA_MATURITY_LEVELS = [
    (0, 30, 'Inadequate', 'Assessment falls significantly short of requirements.', '#E74C3C'),
    (30, 50, 'Poor', 'Major deficiencies across critical sections.', '#E67E22'),
    (50, 65, 'Moderate', 'Acceptable in some areas but important gaps remain.', '#F39C12'),
    (65, 80, 'Good', 'Meets most requirements with minor improvements needed.', '#2ECC71'),
    (80, 90, 'Very Good', 'High quality assessment with minor enhancements possible.', '#1ABC9C'),
    (90, 101, 'Excellent', 'Comprehensive, best-practice ESIA quality.', '#2980B9'),
]

# ── CARBON FOOTPRINT (emission factors from DEFRA 2024) ───────────────────────
EMISSION_FACTORS = {
    'scope1': {
        'natural_gas': {'factor': 0.18286, 'unit': 'kWh', 'label': 'Natural Gas'},
        'diesel': {'factor': 2.68796, 'unit': 'litres', 'label': 'Diesel (company vehicles)'},
        'petrol': {'factor': 2.31492, 'unit': 'litres', 'label': 'Petrol (company vehicles)'},
        'lpg': {'factor': 1.55486, 'unit': 'litres', 'label': 'LPG'},
    },
    'scope2': {
        'electricity_qatar': {'factor': 0.47684, 'unit': 'kWh', 'label': 'Purchased Electricity (Qatar grid)'},
        'electricity_uk': {'factor': 0.20705, 'unit': 'kWh', 'label': 'Purchased Electricity (UK grid)'},
    },
    'scope3': {
        'car_commute': {'factor': 0.16844, 'unit': 'km', 'label': 'Car commuting'},
        'taxi': {'factor': 0.20369, 'unit': 'km', 'label': 'Taxi / rideshare'},
        'bus': {'factor': 0.10283, 'unit': 'km', 'label': 'Bus'},
        'rail': {'factor': 0.03549, 'unit': 'km', 'label': 'Rail'},
        'flight_domestic': {'factor': 0.25471, 'unit': 'km', 'label': 'Domestic flights'},
        'flight_short_haul': {'factor': 0.15353, 'unit': 'km', 'label': 'Short-haul flights (<3700km)'},
        'flight_long_haul': {'factor': 0.19085, 'unit': 'km', 'label': 'Long-haul flights (>3700km)'},
        'homeworking': {'factor': 0.00857, 'unit': 'hours', 'label': 'Homeworking'},
        'water': {'factor': 0.000344, 'unit': 'litres', 'label': 'Water consumption'},
    }
}

def get_maturity(score, levels):
    for low, high, label, description, color in levels:
        if low <= score < high:
            return {'label': label, 'description': description, 'color': color}
    return levels[-1][2:5]

def calculate_weighted_score(domain_scores, domains):
    """Calculate weighted total score from domain scores (0-5 scale → percentage)."""
    total = 0
    result = {}
    for key, config in domains.items():
        raw = domain_scores.get(key, 0)
        pct = (raw / 5) * 100
        weighted = pct * config['weight']
        total += weighted
        result[key] = {
            'raw': raw,
            'percentage': round(pct, 1),
            'weighted': round(weighted, 2),
            'label': config['label'],
            'weight': config['weight'],
        }
    return round(total, 1), result

def calculate_ifrs_score(domain_scores):
    """IFRS uses 0-2 scale per question, aggregated per domain."""
    total = 0
    result = {}
    for key, config in IFRS_DOMAINS.items():
        raw = domain_scores.get(key, 0)
        pct = (raw / 2) * 100
        weighted = pct * config['weight']
        total += weighted
        result[key] = {
            'raw': raw,
            'percentage': round(pct, 1),
            'weighted': round(weighted, 2),
            'label': config['label'],
        }
    return round(total, 1), result

def calculate_carbon(inputs):
    """Calculate Scope 1, 2, 3 emissions. Returns kg CO2e."""
    scope1 = sum(
        inputs.get(k, 0) * v['factor']
        for k, v in EMISSION_FACTORS['scope1'].items()
    )
    scope2 = sum(
        inputs.get(k, 0) * v['factor']
        for k, v in EMISSION_FACTORS['scope2'].items()
    )
    scope3 = sum(
        inputs.get(k, 0) * v['factor']
        for k, v in EMISSION_FACTORS['scope3'].items()
    )
    return {
        'scope1': round(scope1, 2),
        'scope2': round(scope2, 2),
        'scope3': round(scope3, 2),
        'total': round(scope1 + scope2 + scope3, 2),
        'breakdown': {
            k: round(inputs.get(k, 0) * v['factor'], 2)
            for scope in EMISSION_FACTORS.values()
            for k, v in scope.items()
        }
    }

# ── IMPROVEMENT TIPS ─────────────────────────────────────────────────────────
IMPROVEMENT_TIPS = {
    'esg_readiness': {
        'environmental': [
            "Conduct a baseline carbon footprint assessment using the Business Carbon Footprint Calculator.",
            "Set science-based targets (SBTs) aligned with the Paris Agreement 1.5°C pathway.",
            "Implement an energy management system to track and reduce consumption.",
            "Develop a water stewardship policy with reduction targets.",
        ],
        'social': [
            "Establish a formal Human Rights policy aligned with the UN Guiding Principles.",
            "Implement a Diversity, Equity & Inclusion programme with measurable targets.",
            "Conduct annual employee wellbeing surveys and act on findings.",
            "Develop a community engagement strategy with local impact metrics.",
        ],
        'governance': [
            "Appoint at least one board-level ESG champion or sustainability committee.",
            "Develop a formal Anti-Bribery and Corruption (ABC) policy.",
            "Begin publishing an annual sustainability report aligned to GRI or IFRS S1/S2.",
            "Integrate ESG KPIs into executive compensation structures.",
        ],
    },
    'qnv2030': {
        'human_development': [
            "Develop a Qatarization strategy with clear hiring and promotion targets.",
            "Invest in employee training and skills development programmes.",
            "Partner with Qatar universities for internship and graduate programmes.",
        ],
        'environmental_development': [
            "Align with Qatar's National Environment and Climate Change Strategy.",
            "Report Scope 1 and 2 emissions and set reduction targets.",
            "Participate in Qatar Green Building Council initiatives.",
        ],
    },
}


# ── SUSTAINABLE CORPORATE GOVERNANCE INDEX ────────────────────────────────────
CORPORATE_GOVERNANCE_DOMAINS = {
    'governance_foundation':         {'weight': 0.0648, 'label': 'Governance Foundation'},
    'board_operations_control':      {'weight': 0.3512, 'label': 'Board Operations & Control'},
    'shareholder_rights':            {'weight': 0.0653, 'label': 'Shareholder Rights'},
    'stakeholder_relations':         {'weight': 0.0877, 'label': 'Stakeholder Relations'},
    'ethics_social_responsibility':  {'weight': 0.1375, 'label': 'Ethics & Social Responsibility'},
    'accountability_risk_management':{'weight': 0.1441, 'label': 'Accountability & Risk Management'},
    'transparency_disclosure':       {'weight': 0.1494, 'label': 'Transparency & Disclosure'},
}

GOVERNANCE_MATURITY_LEVELS = [
    (0,  20,  'Critical Risk',        'Governance failures expose the organisation to significant legal and reputational risk.', '#E74C3C'),
    (20, 40,  'Developing',           'Basic governance structures exist but lack consistency and enforcement.',                  '#E67E22'),
    (40, 60,  'Established',          'Core governance framework in place with documented policies and oversight.',              '#F39C12'),
    (60, 80,  'Advanced',             'Comprehensive governance with active board engagement and stakeholder accountability.',    '#2ECC71'),
    (80, 101, 'Leading Practice',     'Best-in-class governance — transparent, accountable, and sustainability-integrated.',     '#1ABC9C'),
]

# ── QSE ESG ALIGNMENT ─────────────────────────────────────────────────────────
QSE_DOMAINS = {
    'environmental_policy':     {'weight': 0.0583, 'label': 'Environmental Policy & Management'},
    'climate_emissions':        {'weight': 0.0778, 'label': 'Climate & GHG Emissions'},
    'energy_water_waste':       {'weight': 0.0778, 'label': 'Energy, Water & Waste'},
    'workforce_practices':      {'weight': 0.0778, 'label': 'Workforce & Labour Practices'},
    'health_safety_community':  {'weight': 0.0778, 'label': 'Health, Safety & Community'},
    'human_rights_qatarization':{'weight': 0.0778, 'label': 'Human Rights & Qatarization'},
    'board_governance':         {'weight': 0.0600, 'label': 'Board & Governance Structure'},
    'ethics_anticorruption':    {'weight': 0.0600, 'label': 'Ethics & Anti-Corruption'},
    'transparency_reporting':   {'weight': 0.0600, 'label': 'Transparency & ESG Reporting'},
}

QSE_MATURITY_LEVELS = [
    (0,  25, 'Critical Deficiency', 'Organisation is significantly below QSE ESG requirements.',         '#E74C3C'),
    (25, 50, 'Below Standard',      'Partial alignment — major gaps across multiple pillars.',            '#E67E22'),
    (50, 70, 'Approaching Standard','Moving toward alignment — key gaps remain to be addressed.',         '#F39C12'),
    (70, 85, 'Aligned',             'Substantially aligned with QSE ESG framework requirements.',         '#2ECC71'),
    (85, 101,'ESG Leader',          'Exceeds QSE requirements — a model for ESG disclosure and practice.','#1ABC9C'),
]

# ── ESMS DOMAINS ─────────────────────────────────────────────────────────────
ESMS_DOMAINS = {
    'esms_policy':             {'weight': 0.12, 'label': 'ESMS Policy'},
    'risk_assessment':         {'weight': 0.15, 'label': 'Risk Assessment & Management'},
    'management_programs':     {'weight': 0.14, 'label': 'Management Programs'},
    'organizational_capacity': {'weight': 0.10, 'label': 'Organisational Capacity'},
    'emergency_preparedness':  {'weight': 0.10, 'label': 'Emergency Preparedness'},
    'stakeholder_engagement':  {'weight': 0.12, 'label': 'Stakeholder Engagement'},
    'grievance_mechanism':     {'weight': 0.10, 'label': 'Grievance Mechanism'},
    'reporting_monitoring':    {'weight': 0.10, 'label': 'Monitoring & Reporting'},
    'management_review':       {'weight': 0.07, 'label': 'Management Review'},
}

ESMS_MATURITY_LEVELS = [
    (0,  20, 'Not Established', 'No formal ESMS in place. Significant risk exposure.',                    '#E74C3C'),
    (20, 40, 'Initial',         'Ad hoc environmental and social management with no formal system.',      '#E67E22'),
    (40, 60, 'Developing',      'Basic ESMS elements present but not fully integrated or documented.',    '#F39C12'),
    (60, 80, 'Established',     'Functional ESMS with documented procedures and management accountability.','#2ECC71'),
    (80, 101,'Advanced',        'Comprehensive ESMS aligned with IFC Performance Standards best practice.','#1ABC9C'),
]

IMPROVEMENT_TIPS['corporate_governance'] = {
    'board': [
        'Establish a dedicated board-level ESG or Sustainability Committee with clear mandate.',
        'Ensure at least 30% independent non-executive directors on the board.',
        'Conduct annual board effectiveness reviews with results disclosed.',
        'Implement formal director induction and ongoing ESG training programmes.',
    ],
    'ethics': [
        'Adopt and publish a formal Code of Business Ethics and Anti-Bribery policy.',
        'Implement a confidential whistle-blower hotline with non-retaliation guarantees.',
        'Conduct annual ethics and compliance training for all employees.',
    ],
    'transparency': [
        'Publish an annual integrated/sustainability report aligned to GRI or IFRS S1/S2.',
        'Disclose board remuneration policy and link executive pay to ESG KPIs.',
        'Maintain an up-to-date investor relations page with governance documentation.',
    ],
}

IMPROVEMENT_TIPS['qse'] = {
    'environmental': [
        'Align environmental disclosures to QSE ESG Guidance (34 KPIs).',
        'Set and publicly report annual GHG reduction targets for Scope 1 and 2.',
        'Implement an energy management plan targeting >5% annual efficiency gain.',
    ],
    'social': [
        'Develop a formal Qatarization plan with measurable hiring and promotion targets.',
        'Publish workforce data: headcount, turnover, training hours, diversity breakdown.',
        'Implement a supply chain human rights due diligence process.',
    ],
    'governance': [
        'Ensure board composition disclosure meets QSE listing requirements.',
        'Adopt and publish an Anti-Corruption policy with documented training records.',
        'Submit annual ESG report to QSE using the recommended reporting template.',
    ],
}

IMPROVEMENT_TIPS['esms'] = {
    'policy': [
        'Develop and publish a formal Environmental and Social Management Policy signed by senior management.',
        'Ensure the ESMS policy is communicated to all employees, contractors, and key stakeholders.',
    ],
    'risk': [
        'Conduct a comprehensive E&S risk and impact assessment covering all operations.',
        'Implement a risk register with mitigation measures, owners, and review dates.',
        'Align risk assessment methodology with IFC Performance Standards.',
    ],
    'stakeholder': [
        'Develop a stakeholder engagement plan identifying all affected communities and interest groups.',
        'Establish a formal, accessible grievance mechanism with documented response timelines.',
        'Report grievance resolution outcomes in annual ESMS review.',
    ],
}
