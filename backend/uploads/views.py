from rest_framework import serializers, generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Attachment

ALLOWED_EXTENSIONS = {
    'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx',
    'png', 'jpg', 'jpeg', 'gif', 'svg', 'webp',
    'txt', 'csv',
}
MAX_SIZE_BYTES = 10 * 1024 * 1024  # 10MB


class AttachmentSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='original_name', read_only=True)
    url = serializers.SerializerMethodField()

    class Meta:
        model = Attachment
        fields = ['id', 'name', 'url', 'size', 'content_type', 'context_type', 'context_id', 'field_key', 'created_at']

    def get_url(self, obj):
        request = self.context.get('request')
        if obj.file and request:
            return request.build_absolute_uri(obj.file.url)
        return obj.file.url if obj.file else None


class UploadAttachmentView(generics.CreateAPIView):
    """
    POST /api/uploads/
    multipart/form-data with:
      file: <binary>
      context_type: optional string
      context_id: optional string
      field_key: optional string

    Anonymous (guest) uploads are allowed for free tools/canvases —
    files are tied to session temporarily until the user registers.
    For simplicity here, uploads require authentication; guests are
    prompted to register first (consistent with ResultsGate pattern).
    """
    serializer_class = AttachmentSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def create(self, request, *args, **kwargs):
        file_obj = request.FILES.get('file')
        if not file_obj:
            return Response({'error': 'No file provided.'}, status=status.HTTP_400_BAD_REQUEST)

        ext = file_obj.name.split('.')[-1].lower()
        if ext not in ALLOWED_EXTENSIONS:
            return Response(
                {'error': f'File type ".{ext}" is not allowed.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if file_obj.size > MAX_SIZE_BYTES:
            return Response(
                {'error': 'File exceeds the 10MB size limit.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        attachment = Attachment.objects.create(
            user=request.user,
            file=file_obj,
            original_name=file_obj.name,
            size=file_obj.size,
            content_type=file_obj.content_type or '',
            context_type=request.data.get('context_type', ''),
            context_id=request.data.get('context_id', ''),
            field_key=request.data.get('field_key', ''),
        )

        serializer = self.get_serializer(attachment)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class DeleteAttachmentView(generics.DestroyAPIView):
    serializer_class = AttachmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Attachment.objects.filter(user=self.request.user)


class ListAttachmentsView(generics.ListAPIView):
    """GET /api/uploads/?context_type=canvas&context_id=123"""
    serializer_class = AttachmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Attachment.objects.filter(user=self.request.user)
        context_type = self.request.query_params.get('context_type')
        context_id = self.request.query_params.get('context_id')
        if context_type:
            qs = qs.filter(context_type=context_type)
        if context_id:
            qs = qs.filter(context_id=context_id)
        return qs