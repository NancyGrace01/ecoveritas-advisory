from rest_framework import serializers
from .models import ResourceItem, GuideItem


class ResourceItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResourceItem
        fields = '__all__'


class GuideItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = GuideItem
        fields = '__all__'
