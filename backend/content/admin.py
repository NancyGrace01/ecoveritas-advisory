from django.contrib import admin
from .models import ResourceItem, GuideItem


@admin.register(ResourceItem)
class ResourceItemAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'item_type', 'order', 'is_published']
    list_editable = ['order', 'is_published']
    list_filter = ['category', 'is_published']
    search_fields = ['title', 'source']


@admin.register(GuideItem)
class GuideItemAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'item_type', 'order', 'is_published']
    list_editable = ['order', 'is_published']
    list_filter = ['category', 'is_published']
    search_fields = ['title', 'source']
