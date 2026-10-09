import hmac
import hashlib
import base64
import json
import time

from django.conf import settings


def _b64url(data: bytes) -> str:
    """Base64url encode bytes with no padding."""
    return base64.urlsafe_b64encode(data).rstrip(b'=').decode()


def generate_ecogap_launch_url(user_email: str, company_name: str, tool: str = 'upload') -> str:
    """
    Build a signed EcoGap deep-link URL for the given user context.

    Args:
        user_email:   Logged-in user's email address, or '' for guests.
        company_name: User's company/organisation name, or '' if not known.
        tool:         EcoGap tool type — defaults to 'upload'.

    Returns:
        Full signed launch URL:
        https://eco-gap-analyzer-eo0e.onrender.com/launch/?token=<token>&source=ecoveritas

    Raises:
        ValueError: If PARTNER_LAUNCH_SECRET is not configured in settings.
    """
    secret = getattr(settings, 'PARTNER_LAUNCH_SECRET', '') or ''
    if not secret:
        raise ValueError(
            'PARTNER_LAUNCH_SECRET is not configured. '
            'Set the environment variable before using EcoGap integration.'
        )

    # Header
    header_json = json.dumps({'alg': 'HS256'}, separators=(',', ':'))
    header_b64 = _b64url(header_json.encode())

    # Payload — exp is current time + 600 seconds (10 minutes)
    payload = {
        'email':   user_email,
        'company': company_name,
        'tool':    tool,
        'source':  'ecoveritas',
        'exp':     int(time.time()) + 600,
    }
    payload_json = json.dumps(payload, separators=(',', ':'))
    payload_b64 = _b64url(payload_json.encode())

    # Signature — HMAC-SHA256 over "<header_b64>.<payload_b64>"
    signing_input = f'{header_b64}.{payload_b64}'
    sig = hmac.new(secret.encode(), signing_input.encode(), hashlib.sha256).digest()
    sig_b64 = _b64url(sig)

    token = f'{header_b64}.{payload_b64}.{sig_b64}'
    return f'https://eco-gap-analyzer-eo0e.onrender.com/launch/?token={token}&source=ecoveritas'
