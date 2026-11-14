from rest_framework.views import APIView
from rest_framework.generics import ListAPIView, ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import AllowAny, IsAuthenticated, BasePermission
from rest_framework.response import Response
from rest_framework import status

from .models import ResourceItem, GuideItem
from .serializers import ResourceItemSerializer, GuideItemSerializer


class IsStaffUser(BasePermission):
    """Allow access only to staff users."""

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


# ── Public views ──────────────────────────────────────────────────────────────

class PublicResourceListView(APIView):
    """
    GET /api/content/resources/
    Returns published ResourceItem objects grouped by category.
    """
    permission_classes = [AllowAny]

    def get(self, request):
        items = ResourceItem.objects.filter(is_published=True)
        grouped = {}
        for item in items:
            cat = item.category
            if cat not in grouped:
                grouped[cat] = {'category': cat, 'color': item.color, 'items': []}
            grouped[cat]['items'].append(ResourceItemSerializer(item).data)
        # Return as a dict keyed by slugified category for easy frontend lookup
        result = {}
        for cat, data in grouped.items():
            key = cat.lower().replace(' ', '_').replace('&', 'and')
            result[key] = data
        return Response(result)


class PublicGuideListView(APIView):
    """
    GET /api/content/guides/
    Returns published GuideItem objects grouped by category.
    """
    permission_classes = [AllowAny]

    def get(self, request):
        items = GuideItem.objects.filter(is_published=True)
        grouped = {}
        for item in items:
            cat = item.category
            if cat not in grouped:
                grouped[cat] = {'category': cat, 'color': item.color, 'items': []}
            grouped[cat]['items'].append(GuideItemSerializer(item).data)
        result = {}
        for cat, data in grouped.items():
            key = cat.lower().replace(' ', '_').replace('&', 'and')
            result[key] = data
        return Response(result)


# ── Admin CRUD views ──────────────────────────────────────────────────────────

class AdminResourceListCreateView(ListCreateAPIView):
    """GET/POST /api/content/admin/resources/ — staff only."""
    permission_classes = [IsStaffUser]
    queryset = ResourceItem.objects.all()
    serializer_class = ResourceItemSerializer


class AdminResourceDetailView(RetrieveUpdateDestroyAPIView):
    """GET/PUT/DELETE /api/content/admin/resources/<pk>/ — staff only."""
    permission_classes = [IsStaffUser]
    queryset = ResourceItem.objects.all()
    serializer_class = ResourceItemSerializer


class AdminGuideListCreateView(ListCreateAPIView):
    """GET/POST /api/content/admin/guides/ — staff only."""
    permission_classes = [IsStaffUser]
    queryset = GuideItem.objects.all()
    serializer_class = GuideItemSerializer


class AdminGuideDetailView(RetrieveUpdateDestroyAPIView):
    """GET/PUT/DELETE /api/content/admin/guides/<pk>/ — staff only."""
    permission_classes = [IsStaffUser]
    queryset = GuideItem.objects.all()
    serializer_class = GuideItemSerializer


class AdminResourceReorderView(APIView):
    """POST /api/content/admin/resources/reorder/ — bulk-update order field."""
    permission_classes = [IsStaffUser]

    def post(self, request):
        order_data = request.data  # [{id, order}, ...]
        if not isinstance(order_data, list):
            return Response({'error': 'Expected a list of {id, order} objects.'}, status=status.HTTP_400_BAD_REQUEST)
        for entry in order_data:
            try:
                ResourceItem.objects.filter(pk=entry['id']).update(order=entry['order'])
            except (KeyError, TypeError, ValueError):
                return Response({'error': f'Invalid entry: {entry}'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'status': 'ok'})


class AdminGuideReorderView(APIView):
    """POST /api/content/admin/guides/reorder/ — bulk-update order field."""
    permission_classes = [IsStaffUser]

    def post(self, request):
        order_data = request.data
        if not isinstance(order_data, list):
            return Response({'error': 'Expected a list of {id, order} objects.'}, status=status.HTTP_400_BAD_REQUEST)
        for entry in order_data:
            try:
                GuideItem.objects.filter(pk=entry['id']).update(order=entry['order'])
            except (KeyError, TypeError, ValueError):
                return Response({'error': f'Invalid entry: {entry}'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'status': 'ok'})
