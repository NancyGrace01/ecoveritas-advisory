from django.urls import path
from .views import (
    SubmitToolView, UserToolHistoryView, CanvasView,
    UserDashboardView, ToolCheckView, EcoGapLaunchUrlView,
)

urlpatterns = [
    path('check/<str:tool_key>/', ToolCheckView.as_view()),
    path('submit/<str:tool_key>/', SubmitToolView.as_view()),
    path('history/', UserToolHistoryView.as_view()),
    path('canvas/<str:canvas_key>/', CanvasView.as_view()),
    path('dashboard/', UserDashboardView.as_view()),
    path('launch-url/', EcoGapLaunchUrlView.as_view()),
]
