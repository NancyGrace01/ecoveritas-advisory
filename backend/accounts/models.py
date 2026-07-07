from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    email = models.EmailField(unique=True)
    organisation = models.CharField(max_length=255, blank=True)
    job_title = models.CharField(max_length=255, blank=True)
    country = models.CharField(max_length=100, blank=True, default='Qatar')
    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email
