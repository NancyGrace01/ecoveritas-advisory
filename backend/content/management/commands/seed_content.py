"""
seed_content — populate ResourceItem and GuideItem tables with
the content originally hardcoded in ResourcesPage.jsx and GuidesPage.jsx.

Usage:
    python manage.py seed_content

The command is idempotent: running it twice will not create duplicates.
"""
from django.core.management.base import BaseCommand
from content.models import ResourceItem, GuideItem


RESOURCE_DATA = [
    # ── IFRS Standards ────────────────────────────────────────────────────────
    {
        'category': 'IFRS Standards', 'color': 'emerald', 'order': 0,
        'title': 'IFRS S1 Standard — Official Text',
        'description': 'Full standard text for IFRS S1 General Requirements for Disclosure of Sustainability-related Financial Information.',
        'url': 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/',
        'item_type': 'Standard', 'source': 'IFRS Foundation',
    },
    {
        'category': 'IFRS Standards', 'color': 'emerald', 'order': 1,
        'title': 'IFRS S2 Standard — Official Text',
        'description': 'Full standard text for IFRS S2 Climate-related Disclosures, including GHG metrics, scenario analysis, and transition plan requirements.',
        'url': 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/',
        'item_type': 'Standard', 'source': 'IFRS Foundation',
    },
    {
        'category': 'IFRS Standards', 'color': 'emerald', 'order': 2,
        'title': 'Introduction to ISSB & IFRS Sustainability Standards',
        'description': 'Knowledge hub overview comparing IFRS S1/S2 with TCFD recommendations and SASB industry guidance.',
        'url': 'https://www.ifrs.org/sustainability/knowledge-hub/introduction-to-issb-and-ifrs-sustainability-disclosure-standards/',
        'item_type': 'Guide', 'source': 'IFRS Foundation',
    },
    # ── Qatar Regulatory ──────────────────────────────────────────────────────
    {
        'category': 'Qatar Regulatory', 'color': 'blue', 'order': 0,
        'title': 'QSE ESG Guidance Document',
        'description': 'Qatar Stock Exchange official ESG guidance and reporting initiative page for listed companies.',
        'url': 'https://www.qe.com.qa/esg-del',
        'item_type': 'Guidance', 'source': 'Qatar Stock Exchange',
    },
    {
        'category': 'Qatar Regulatory', 'color': 'blue', 'order': 1,
        'title': 'QSE Sustainability Dashboard',
        'description': 'Live platform where QSE-listed companies record and monitor their ESG performance and sustainability disclosures.',
        'url': 'https://qse.arabsustainability.com/',
        'item_type': 'Platform', 'source': 'Qatar Stock Exchange',
    },
    {
        'category': 'Qatar Regulatory', 'color': 'blue', 'order': 2,
        'title': 'QDB ESG Guidance Manual for SMEs',
        'description': "Qatar Development Bank's official ESG guidance manual — practical ESG framework for SMEs aligned with QNV 2030, QSE, and QCB requirements.",
        'url': 'https://www.qdb.qa/-/media/qdbapp/publications-pdf/esg-guidance-manual-for-smes-in-qatar-en.pdf',
        'item_type': 'PDF', 'source': 'Qatar Development Bank',
    },
    {
        'category': 'Qatar Regulatory', 'color': 'blue', 'order': 3,
        'title': 'Qatar National Vision 2030 — Official Document',
        'description': "The full QNV 2030 framework from Qatar's National Planning Council, covering all four development pillars.",
        'url': 'https://www.npc.qa/en/QNV/pages/default.aspx',
        'item_type': 'Reference', 'source': 'Qatar NPC',
    },
    # ── Global Standards ──────────────────────────────────────────────────────
    {
        'category': 'Global Standards', 'color': 'purple', 'order': 0,
        'title': 'SBTi Corporate Net-Zero Standard',
        'description': 'Science Based Targets initiative standards and guidance for setting near-term and net-zero emissions targets aligned with the 1.5°C pathway.',
        'url': 'https://sciencebasedtargets.org/standards-and-guidance',
        'item_type': 'Standard', 'source': 'SBTi',
    },
    {
        'category': 'Global Standards', 'color': 'purple', 'order': 1,
        'title': 'GRI Universal Standards 2021',
        'description': "Global Reporting Initiative's universal sustainability reporting standards — the most widely used ESG disclosure framework globally.",
        'url': 'https://www.globalreporting.org/standards/',
        'item_type': 'Standard', 'source': 'GRI',
    },
    {
        'category': 'Global Standards', 'color': 'purple', 'order': 2,
        'title': 'KPMG: IFRS S1 & S2 — Navigating the Standards',
        'description': 'Detailed analysis of IFRS S1/S2 requirements, TCFD alignment, and practical implementation guidance for companies.',
        'url': 'https://kpmg.com/ch/en/services/audit/esg-reporting-assurance/ifrs-s1-s2.html',
        'item_type': 'Guide', 'source': 'KPMG',
    },
    {
        'category': 'Global Standards', 'color': 'purple', 'order': 3,
        'title': 'Greenplaces: QSE ESG Reporting Requirements',
        'description': 'Overview of Qatar Stock Exchange ESG reporting requirements, KPIs, and the roadmap toward mandatory ISSB-aligned disclosure.',
        'url': 'https://greenplaces.com/regulation/qse-esg-reporting/',
        'item_type': 'Guide', 'source': 'Greenplaces',
    },
]

GUIDE_DATA = [
    # ── IFRS S1 & S2 ─────────────────────────────────────────────────────────
    {
        'category': 'IFRS S1 & S2', 'color': 'emerald', 'order': 0,
        'title': 'IFRS S1: General Requirements — Official Standard',
        'description': 'The official IFRS Foundation page for IFRS S1, including the full standard text, amendments, and implementation guidance.',
        'url': 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/',
        'item_type': 'Reference', 'source': 'IFRS Foundation',
    },
    {
        'category': 'IFRS S1 & S2', 'color': 'emerald', 'order': 1,
        'title': 'IFRS S2: Climate-related Disclosures — Official Standard',
        'description': 'The official IFRS Foundation page for IFRS S2, covering climate-related risks, scenario analysis, GHG metrics, and transition plans.',
        'url': 'https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/',
        'item_type': 'Reference', 'source': 'IFRS Foundation',
    },
    {
        'category': 'IFRS S1 & S2', 'color': 'emerald', 'order': 2,
        'title': 'ISSB Standards vs GRI: Key Differences Explained',
        'description': "Grant Thornton's comprehensive overview of IFRS S1 and S2, comparing investor-focused sustainability disclosures against the GRI framework.",
        'url': 'https://www.grantthornton.global/en/insights/articles/overview-of-ifrs-s1-and-ifrs-s2/',
        'item_type': 'Article', 'source': 'Grant Thornton',
    },
    {
        'category': 'IFRS S1 & S2', 'color': 'emerald', 'order': 3,
        'title': 'What are IFRS S1 and S2? Key Differences, Deadlines, and Who It Applies To',
        'description': 'A clear, practical explainer on both standards — what they require, who must comply, and how they differ from TCFD and CSRD.',
        'url': 'https://www.mitigasolutions.com/blog/ifrs-s1-and-ifrs-s2',
        'item_type': 'Article', 'source': 'Mitiga Solutions',
    },
    {
        'category': 'IFRS S1 & S2', 'color': 'emerald', 'order': 4,
        'title': "IFRS S1 & S2: A CFO's Strategic Guide",
        'description': 'In-depth analysis of the new IFRS Sustainability Disclosure Standards with a focus on what CFOs need to know for implementation.',
        'url': 'https://www.houseblend.io/articles/ifrs-s1-s2-sustainability-disclosure-guide-cfo',
        'item_type': 'Article', 'source': 'Houseblend',
    },
    # ── Qatar & GCC Regulatory ────────────────────────────────────────────────
    {
        'category': 'Qatar & GCC Regulatory', 'color': 'blue', 'order': 0,
        'title': 'QSE Sustainability & ESG — Official QSE Page',
        'description': "Qatar Stock Exchange's official sustainability page, including ESG guidance for listed companies and the QSE Sustainability Dashboard.",
        'url': 'https://www.qe.com.qa/sustainability-and-esg',
        'item_type': 'Reference', 'source': 'Qatar Stock Exchange',
    },
    {
        'category': 'Qatar & GCC Regulatory', 'color': 'blue', 'order': 1,
        'title': "The ESG Imperative in Qatar: Why It's No Longer Optional",
        'description': "How Qatar's QSE and QCB are accelerating ESG disclosure expectations, and what businesses should do now ahead of mandatory reporting.",
        'url': 'https://advisory.gord.qa/the-esg-imperative-in-qatar-why-its-no-longer-optional/',
        'item_type': 'Article', 'source': 'GORD Advisory',
    },
    {
        'category': 'Qatar & GCC Regulatory', 'color': 'blue', 'order': 2,
        'title': 'Qatar National Vision 2030 — Official Document',
        'description': "The official QNV 2030 page from Qatar's National Planning Council — economic, social, human, and environmental development pillars.",
        'url': 'https://www.npc.qa/en/QNV/pages/default.aspx',
        'item_type': 'Reference', 'source': 'Qatar NPC',
    },
    {
        'category': 'Qatar & GCC Regulatory', 'color': 'blue', 'order': 3,
        'title': 'Role of QNV 2030 in Business Opportunities',
        'description': "How Qatar National Vision 2030's four pillars create specific business opportunities across finance, healthcare, technology, and tourism.",
        'url': 'https://perfectplanqa.com/blog/role-of-qatar-national-vision-in-business-opportunities',
        'item_type': 'Article', 'source': 'PerfectPlan Qatar',
    },
    {
        'category': 'Qatar & GCC Regulatory', 'color': 'blue', 'order': 4,
        'title': 'QDB ESG Guidance Manual for SMEs in Qatar',
        'description': "Qatar Development Bank's official ESG guidance manual for small and medium enterprises — practical framework aligned with QNV 2030.",
        'url': 'https://www.qdb.qa/-/media/qdbapp/publications-pdf/esg-guidance-manual-for-smes-in-qatar-en.pdf',
        'item_type': 'Reference', 'source': 'Qatar Development Bank',
    },
    # ── ESG Strategy ──────────────────────────────────────────────────────────
    {
        'category': 'ESG Strategy', 'color': 'purple', 'order': 0,
        'title': 'How to Conduct a Materiality Assessment: 5 Steps',
        'description': "Thomson Reuters' step-by-step guide to executing an ESG materiality assessment — from stakeholder mapping to prioritising material issues.",
        'url': 'https://www.thomsonreuters.com/en-us/posts/investigation-fraud-and-risk/esg-materiality-assessment/',
        'item_type': 'Article', 'source': 'Thomson Reuters',
    },
    {
        'category': 'ESG Strategy', 'color': 'purple', 'order': 1,
        'title': 'ESG Materiality Assessments: A Complete Guide',
        'description': "GEP's comprehensive guide to materiality assessments for procurement and supply chain teams, including stakeholder surveys and action planning.",
        'url': 'https://www.gep.com/blog/strategy/esg-materiality-assessments-guide',
        'item_type': 'Article', 'source': 'GEP',
    },
    {
        'category': 'ESG Strategy', 'color': 'purple', 'order': 2,
        'title': 'How to Set Science-Based Carbon Reduction Targets',
        'description': "The SBTi's official guide on setting near-term and net-zero targets aligned with the 1.5°C pathway, including the Getting Started Navigator.",
        'url': 'https://sciencebasedtargets.org/how-to-set-science-based-targets',
        'item_type': 'Article', 'source': 'Science Based Targets initiative',
    },
    {
        'category': 'ESG Strategy', 'color': 'purple', 'order': 3,
        'title': 'SBTi Explained: How to Set Credible Climate Targets',
        'description': "Ecologi's practical explainer on the SBTi process — from emissions inventory to target validation and ongoing progress reporting.",
        'url': 'https://ecologi.com/resources/blog/science-based-targets-(sbti)-how-to-set-credible-targets',
        'item_type': 'Article', 'source': 'Ecologi',
    },
    {
        'category': 'ESG Strategy', 'color': 'purple', 'order': 4,
        'title': 'ESG Governance: Board-Level Sustainability Framework',
        'description': 'How CFOs and boards should embed ESG governance into corporate strategy, including IFRS S1/S2 implications for board-level oversight.',
        'url': 'https://www.houseblend.io/articles/ifrs-s1-s2-sustainability-disclosure-guide-cfo',
        'item_type': 'Article', 'source': 'Houseblend',
    },
]


class Command(BaseCommand):
    help = 'Seed ResourceItem and GuideItem tables with initial content data.'

    def handle(self, *args, **options):
        resources_created = 0
        for data in RESOURCE_DATA:
            obj, created = ResourceItem.objects.get_or_create(
                title=data['title'],
                defaults={k: v for k, v in data.items() if k != 'title'},
            )
            if created:
                resources_created += 1

        guides_created = 0
        for data in GUIDE_DATA:
            obj, created = GuideItem.objects.get_or_create(
                title=data['title'],
                defaults={k: v for k, v in data.items() if k != 'title'},
            )
            if created:
                guides_created += 1

        self.stdout.write(
            self.style.SUCCESS(
                f'Seeded {resources_created} resources, {guides_created} guides.'
            )
        )
