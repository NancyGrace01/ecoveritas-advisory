from django.urls import path
from .views import UploadAttachmentView, DeleteAttachmentView, ListAttachmentsView

urlpatterns = [
    path('', UploadAttachmentView.as_view(), name='upload-attachment'),
    path('list/', ListAttachmentsView.as_view(), name='list-attachments'),
    path('<int:pk>/', DeleteAttachmentView.as_view(), name='delete-attachment'),
]