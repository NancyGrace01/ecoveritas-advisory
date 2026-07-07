from rest_framework import serializers
from .models import ToolResult, CanvasResult

class ToolResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = ToolResult
        fields = '__all__'
        read_only_fields = ['user', 'created_at']

class CanvasResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = CanvasResult
        fields = '__all__'
        read_only_fields = ['user', 'created_at', 'updated_at']
