from django.db import models
from django.conf import settings
import os
import uuid


def attachment_upload_path(instance, filename):
    """Generate a unique storage path: uploads/<user_id>/<uuid>_<filename>"""
    ext = filename.split('.')[-1]
    unique_name = f"{uuid.uuid4().hex}.{ext}"
    return os.path.join('uploads', str(instance.user_id), unique_name)


class Attachment(models.Model):
    """
    Generic file attachment. Can be linked to:
    - A specific canvas/tool result (via content_key + content_id), OR
    - A specific field within a canvas (via field_key), OR
    - Nothing specific yet (e.g. logo uploaded before the pitch deck is saved)
    """
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='attachments')
    file = models.FileField(upload_to=attachment_upload_path)
    original_name = models.CharField(max_length=255)
    size = models.PositiveIntegerField(default=0)
    content_type = models.CharField(max_length=100, blank=True)

    # Optional linkage — which canvas/tool/field this belongs to
    context_type = models.CharField(max_length=50, blank=True, help_text="e.g. 'canvas', 'pitch_deck_logo', 'business_plan'")
    context_id = models.CharField(max_length=100, blank=True, help_text="ID of the related canvas/tool/deck")
    field_key = models.CharField(max_length=100, blank=True, help_text="Specific field this is attached to, if inline")

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.email} — {self.original_name}"

    @property
    def url(self):
        if self.file:
            return self.file.url
        return None
