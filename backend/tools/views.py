import logging

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status
from .models import ToolResult, CanvasResult
from .serializers import ToolResultSerializer, CanvasResultSerializer
from . import scoring
from .ecogap import generate_ecogap_launch_url

logger = logging.getLogger(__name__)

FREE_TOOLS = ['esg_readiness', 'ifrs_readiness', 'qnv2030', 'carbon_footprint', 'eia']
FREE_CANVASES = ['startup_canvas', 'lean_canvas', 'business_model_canvas', 'value_proposition', 'tows_matrix',
                 'sustainable_bmc', 'iro_canvas', 'esg_bmc']

class ToolCheckView(APIView):
    """Check if a tool is free or requires auth."""
    permission_classes = [AllowAny]

    def get(self, request, tool_key):
        return Response({
            'tool_key': tool_key,
            'is_free': tool_key in FREE_TOOLS,
            'requires_auth': tool_key not in FREE_TOOLS,
        })

class SubmitToolView(APIView):
    """
    Anyone can submit tool answers (free tools).
    But results are only saved + returned for authenticated users.
    Guests receive a prompt to register.
    """
    permission_classes = [AllowAny]

    def post(self, request, tool_key):
        answers = request.data.get('answers', {})
        domain_scores = request.data.get('domain_scores', {})

        # Gate non-free tools
        if tool_key not in FREE_TOOLS and not request.user.is_authenticated:
            return Response({
                'requires_auth': True,
                'message': 'Please log in or create a free account to access this tool.',
                'redirect': '/login'
            }, status=status.HTTP_403_FORBIDDEN)

        # Calculate score
        result_data = self._calculate(tool_key, answers, domain_scores)

        # Save if authenticated
        if request.user.is_authenticated:
            result = ToolResult.objects.create(
                user=request.user,
                tool_key=tool_key,
                score=result_data['score'],
                domain_scores=result_data['domain_scores'],
                answers=answers,
                maturity_level=result_data['maturity']['label'],
                improvement_tips=result_data['improvement_tips'],
            )
            result_data['id'] = result.id
            result_data['saved'] = True
        else:
            # Guest: completed tool freely but must register to see results
            result_data['requires_auth'] = True
            result_data['message'] = 'Create a free account to view your full results and save your progress.'
            result_data['redirect'] = '/register'

        return Response(result_data)

    def _calculate(self, tool_key, answers, domain_scores):
        tips = []
        if tool_key == 'esg_readiness':
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.ESG_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.ESG_MATURITY_LEVELS)
            for d, t in scoring.IMPROVEMENT_TIPS.get('esg_readiness', {}).items():
                tips.extend(t[:2])
        elif tool_key == 'ifrs_readiness':
            score, domains = scoring.calculate_ifrs_score(domain_scores)
            maturity = scoring.get_maturity(score, scoring.IFRS_MATURITY_LEVELS)
            tips = ["Map your existing disclosures to IFRS S1 and S2 clause references.",
                    "Engage your board in establishing climate governance structures.",
                    "Conduct a climate scenario analysis covering physical and transition risks."]
        elif tool_key == 'qnv2030':
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.QNV_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.QNV_MATURITY_LEVELS)
            for d, t in scoring.IMPROVEMENT_TIPS.get('qnv2030', {}).items():
                tips.extend(t[:2])
        elif tool_key == 'carbon_footprint':
            result = scoring.calculate_carbon(answers)
            score = 0
            domains = result
            maturity = {'label': 'Calculated', 'description': 'Your carbon footprint has been calculated.', 'color': '#2ECC71'}
            tips = ["Set annual carbon reduction targets of at least 5% year-on-year.",
                    "Prioritise Scope 1 reductions through fuel switching and efficiency.",
                    "Engage your supply chain to measure and reduce Scope 3 emissions."]
        elif tool_key == 'eia':
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.EIA_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.EIA_MATURITY_LEVELS)
            tips = ["Strengthen the impact assessment section — this carries the highest weighting (27.3%).",
                    "Ensure stakeholder consultation is documented with evidence of engagement.",
                    "Review the legal framework section against current Qatar environmental legislation."]
        elif tool_key == 'corporate_governance':
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.CORPORATE_GOVERNANCE_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.GOVERNANCE_MATURITY_LEVELS)
            tips_raw = scoring.IMPROVEMENT_TIPS.get('corporate_governance', {})
            for t in tips_raw.values(): tips.extend(t[:2])
        elif tool_key == 'qse':
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.QSE_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.QSE_MATURITY_LEVELS)
            tips_raw = scoring.IMPROVEMENT_TIPS.get('qse', {})
            for t in tips_raw.values(): tips.extend(t[:1])
        elif tool_key == 'esms':
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.ESMS_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.ESMS_MATURITY_LEVELS)
            tips_raw = scoring.IMPROVEMENT_TIPS.get('esms', {})
            for t in tips_raw.values(): tips.extend(t[:1])
        elif tool_key == 'qdb_sme':
            # QDB SME uses same weighted approach as ESG readiness
            score, domains = scoring.calculate_weighted_score(domain_scores, scoring.ESG_DOMAINS)
            maturity = scoring.get_maturity(score, scoring.ESG_MATURITY_LEVELS)
            tips = ['Align your ESG policy with QDB SME financing requirements.',
                    'Prepare an ESG disclosure summary for QDB loan/grant applications.',
                    'Document your environmental and social risk management processes.']
        else:
            score = 0
            domains = {}
            maturity = {'label': 'Unknown', 'description': '', 'color': '#7F8C8D'}

        return {
            'score': score,
            'domain_scores': domains,
            'maturity': maturity,
            'improvement_tips': tips,
        }

class UserToolHistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        results = ToolResult.objects.filter(user=request.user)[:20]
        return Response(ToolResultSerializer(results, many=True).data)

class CanvasView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, canvas_key):
        """List user's saved canvases for this type."""
        if not request.user.is_authenticated:
            return Response({'requires_auth': True, 'redirect': '/login'}, status=status.HTTP_403_FORBIDDEN)
        canvases = CanvasResult.objects.filter(user=request.user, canvas_key=canvas_key)
        return Response(CanvasResultSerializer(canvases, many=True).data)

    def post(self, request, canvas_key):
        """Save a canvas."""
        if canvas_key not in FREE_CANVASES and not request.user.is_authenticated:
            return Response({'requires_auth': True, 'redirect': '/login'}, status=status.HTTP_403_FORBIDDEN)
        if not request.user.is_authenticated:
            return Response({'requires_auth': True, 'message': 'Create a free account to save your canvas.', 'redirect': '/register'})

        canvas_id = request.data.get('id')
        if canvas_id:
            try:
                canvas = CanvasResult.objects.get(id=canvas_id, user=request.user)
                canvas.data = request.data.get('data', {})
                canvas.title = request.data.get('title', canvas.title)
                canvas.save()
            except CanvasResult.DoesNotExist:
                canvas = CanvasResult.objects.create(
                    user=request.user, canvas_key=canvas_key,
                    title=request.data.get('title', 'Untitled'),
                    data=request.data.get('data', {})
                )
        else:
            canvas = CanvasResult.objects.create(
                user=request.user, canvas_key=canvas_key,
                title=request.data.get('title', 'Untitled'),
                data=request.data.get('data', {})
            )
        return Response(CanvasResultSerializer(canvas).data)

class UserDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        tool_results = ToolResult.objects.filter(user=request.user)[:10]
        canvas_results = CanvasResult.objects.filter(user=request.user)[:10]
        return Response({
            'tool_results': ToolResultSerializer(tool_results, many=True).data,
            'canvas_results': CanvasResultSerializer(canvas_results, many=True).data,
            'stats': {
                'total_tools_completed': ToolResult.objects.filter(user=request.user).count(),
                'total_canvases_saved': CanvasResult.objects.filter(user=request.user).count(),
            }
        })


# Maps frontend tool slugs to the EcoGap tool type accepted by the deep-link endpoint.
# All current tools use 'upload' — EcoGap's AI engine handles all frameworks via PDF upload.
TOOL_SLUG_MAP = {
    'qnv2030':             'upload',
    'eia':                 'upload',
    'corporate_governance': 'upload',
    'qse':                 'upload',
    'esms':                'upload',
}


class EcoGapLaunchUrlView(APIView):
    """
    Returns a fresh signed EcoGap deep-link URL for the requesting user.

    GET /api/tools/launch-url/?tool=<slug>

    Query params:
        tool — one of: qnv2030, eia, corporate_governance, qse, esms (defaults to 'upload')

    Response:
        200 { "url": "https://eco-gap-analyzer-eo0e.onrender.com/launch/?token=...&source=ecoveritas" }
        500 { "error": "Integration not configured." }  — when PARTNER_LAUNCH_SECRET is missing
    """
    permission_classes = [AllowAny]

    def get(self, request):
        tool_slug = request.query_params.get('tool', 'upload')
        tool_type = TOOL_SLUG_MAP.get(tool_slug, 'upload')

        if request.user.is_authenticated:
            email = request.user.email
            company = request.user.organisation if request.user.organisation else ''
        else:
            email = ''
            company = ''

        try:
            launch_url = generate_ecogap_launch_url(email, company, tool_type)
        except ValueError:
            logger.error(
                'EcoGap launch failed: PARTNER_LAUNCH_SECRET is not configured. '
                'Set this environment variable before the integration can be used.'
            )
            return Response({'error': 'Integration not configured.'}, status=500)

        return Response({'url': launch_url})
