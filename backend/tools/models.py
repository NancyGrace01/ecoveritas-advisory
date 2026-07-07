from django.db import models
from django.conf import settings

class ToolResult(models.Model):
    TOOL_CHOICES = [
        ('esg_readiness', 'ESG Readiness Score'),
        ('ifrs_readiness', 'IFRS S1 & S2 Readiness Score'),
        ('qnv2030', 'QNV2030 Alignment Score'),
        ('carbon_footprint', 'Business Carbon Footprint Calculator'),
        ('eia', 'Environmental Impact Assessment'),
        ('corporate_governance', 'Sustainable Corporate Governance Index'),
        ('qdb_sme', 'QDB SME ESG Alignment'),
        ('qse', 'Qatar Stock Exchange ESG Alignment'),
        ('esms', 'ESMS Self Assessment'),
    ]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='tool_results')
    tool_key = models.CharField(max_length=50, choices=TOOL_CHOICES)
    score = models.FloatField()
    domain_scores = models.JSONField(default=dict)
    answers = models.JSONField(default=dict)
    maturity_level = models.CharField(max_length=100)
    improvement_tips = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.email} — {self.tool_key} — {self.score}%"

class CanvasResult(models.Model):
    CANVAS_CHOICES = [
        ('startup_canvas', 'Startup Canvas'),
        ('lean_canvas', 'The Lean Canvas'),
        ('business_model_canvas', 'Business Model Canvas'),
        ('value_proposition', 'Value Proposition Canvas'),
        ('tows_matrix', 'TOWS Matrix'),
        ('3factor_tows', '3-Factor TOWS Matrix'),
        ('4factor_tows', '4-Factor TOWS Matrix'),
        ('4quarters', '4 Quarters Canvas'),
        ('balanced_scorecard', 'Balanced Scorecard'),
        ('client_insight', 'Client Insight Matrix'),
        ('market_research', 'Market Research Template'),
        ('pestel', 'PESTEL Analysis'),
        ('pitch_canvas', 'Pitch Canvas'),
        ('smart_plus', 'SMART+ Canvas'),
        ('swot', 'SWOT Analysis'),
        ('strategic_channel', 'Strategic Channel Experience Canvas'),
        ('competitor_analysis', 'Strategic Competitor Analysis'),
        ('sustainable_bmc', 'Sustainable Business Model Canvas'),
        ('iro_canvas', 'Stakeholder IRO Assessment'),
        ('esg_bmc', 'ESG Business Model Canvas'),
        ('circular_bmc', 'Circular Business Model Canvas'),
        ('integrated_scorecard', 'Integrated Value Creation Scorecard'),
        ('materiality_matrix', 'Materiality Matrix'),
        ('stakeholder_insight', 'Stakeholder Insight Canvas'),
        ('sustainable_swot', 'Sustainable SWOT Analysis'),
    ]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='canvas_results')
    canvas_key = models.CharField(max_length=50, choices=CANVAS_CHOICES)
    title = models.CharField(max_length=255, default='Untitled')
    data = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']

    def __str__(self):
        return f"{self.user.email} — {self.canvas_key} — {self.title}"
