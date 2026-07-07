import os, sys

# Add project to path
sys.path.insert(0, os.path.dirname(__file__))

# Django settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')

# WSGI application
from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
