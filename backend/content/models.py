from django.db import models


class ResourceItem(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    url = models.URLField(max_length=500)
    source = models.CharField(max_length=100)
    item_type = models.CharField(max_length=50)
    category = models.CharField(max_length=100)
    color = models.CharField(max_length=20, default='emerald')
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title


class GuideItem(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    url = models.URLField(max_length=500)
    source = models.CharField(max_length=100)
    item_type = models.CharField(max_length=50)
    category = models.CharField(max_length=100)
    color = models.CharField(max_length=20, default='emerald')
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title
