from django.urls import path
from . import views

urlpatterns = [
    path('resources/', views.PublicResourceListView.as_view()),
    path('guides/', views.PublicGuideListView.as_view()),
    # Admin reorder must come before <int:pk> to avoid routing conflict
    path('admin/resources/reorder/', views.AdminResourceReorderView.as_view()),
    path('admin/guides/reorder/', views.AdminGuideReorderView.as_view()),
    path('admin/resources/', views.AdminResourceListCreateView.as_view()),
    path('admin/resources/<int:pk>/', views.AdminResourceDetailView.as_view()),
    path('admin/guides/', views.AdminGuideListCreateView.as_view()),
    path('admin/guides/<int:pk>/', views.AdminGuideDetailView.as_view()),
]
