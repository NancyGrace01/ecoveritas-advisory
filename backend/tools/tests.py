import base64
import hmac
import hashlib
import json
import time

from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from .ecogap import generate_ecogap_launch_url

SECRET = 'test-secret-key-for-ecogap-integration'
ECOGAP_BASE = 'https://eco-gap-analyzer-eo0e.onrender.com/launch/'


def _b64url_decode(s: str) -> bytes:
    """Decode a base64url string that may be missing padding."""
    padding = 4 - len(s) % 4
    if padding != 4:
        s += '=' * padding
    return base64.urlsafe_b64decode(s)


class EcoGapLaunchUrlTests(TestCase):
    """Tests for generate_ecogap_launch_url()."""

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_url_structure(self):
        """Happy path: URL starts with the EcoGap launch endpoint and has the source param."""
        url = generate_ecogap_launch_url('user@example.com', 'ACME Corp', 'upload')
        self.assertTrue(
            url.startswith(ECOGAP_BASE),
            f'URL should start with {ECOGAP_BASE}, got: {url}',
        )
        self.assertIn('&source=ecoveritas', url)
        # Token query param present
        self.assertIn('?token=', url)

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_token_three_parts(self):
        """Token must be a 3-part dot-separated string."""
        url = generate_ecogap_launch_url('user@example.com', 'ACME Corp', 'upload')
        # Extract token value
        token = url.split('?token=')[1].split('&')[0]
        parts = token.split('.')
        self.assertEqual(len(parts), 3, f'Token must have 3 parts, got {len(parts)}: {token}')

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_token_payload_structure(self):
        """Decoded header and payload must contain expected fields."""
        url = generate_ecogap_launch_url('user@example.com', 'ACME Corp', 'upload')
        token = url.split('?token=')[1].split('&')[0]
        header_b64, payload_b64, _ = token.split('.')

        header = json.loads(_b64url_decode(header_b64))
        payload = json.loads(_b64url_decode(payload_b64))

        self.assertEqual(header['alg'], 'HS256')
        self.assertEqual(payload['source'], 'ecoveritas')
        self.assertEqual(payload['tool'], 'upload')
        self.assertEqual(payload['email'], 'user@example.com')
        self.assertEqual(payload['company'], 'ACME Corp')

        # exp should be within 600 ± 5 seconds of now
        now = int(time.time())
        self.assertAlmostEqual(payload['exp'], now + 600, delta=5)

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_signature_verification(self):
        """Re-computed HMAC-SHA256 must match the token's third segment."""
        url = generate_ecogap_launch_url('user@example.com', 'ACME Corp', 'upload')
        token = url.split('?token=')[1].split('&')[0]
        header_b64, payload_b64, sig_b64 = token.split('.')

        signing_input = f'{header_b64}.{payload_b64}'.encode()
        expected_sig = base64.urlsafe_b64encode(
            hmac.new(SECRET.encode(), signing_input, hashlib.sha256).digest()
        ).rstrip(b'=').decode()

        self.assertEqual(sig_b64, expected_sig)

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_token_freshness(self):
        """Two consecutive calls must produce different tokens (different exp timestamps)."""
        url1 = generate_ecogap_launch_url('user@example.com', 'ACME', 'upload')
        time.sleep(1)
        url2 = generate_ecogap_launch_url('user@example.com', 'ACME', 'upload')
        token1 = url1.split('?token=')[1].split('&')[0]
        token2 = url2.split('?token=')[1].split('&')[0]
        self.assertNotEqual(token1, token2, 'Each call must generate a fresh token.')

    @override_settings(PARTNER_LAUNCH_SECRET='')
    def test_empty_secret_raises(self):
        """Empty PARTNER_LAUNCH_SECRET must raise ValueError."""
        with self.assertRaises(ValueError):
            generate_ecogap_launch_url('user@example.com', 'ACME', 'upload')


class EcoGapLaunchUrlViewTests(TestCase):
    """View-layer tests for EcoGapLaunchUrlView (GET /api/tools/launch-url/)."""

    def setUp(self):
        self.client = APIClient()

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_guest_gets_url(self):
        """Unauthenticated request returns a 200 with a url key."""
        response = self.client.get('/api/tools/launch-url/?tool=esms')
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn('url', data)
        self.assertTrue(data['url'].startswith(ECOGAP_BASE))

    @override_settings(PARTNER_LAUNCH_SECRET=SECRET)
    def test_authenticated_user_email_in_payload(self):
        """Authenticated user email and organisation appear in the token payload."""
        from django.contrib.auth import get_user_model
        User = get_user_model()
        user = User.objects.create_user(
            username='teststaff',
            email='staff@example.com',
            password='testpass123',
            organisation='Test Corp',
        )
        self.client.force_authenticate(user=user)
        response = self.client.get('/api/tools/launch-url/?tool=esms')
        self.assertEqual(response.status_code, 200)
        url = response.json()['url']
        token = url.split('?token=')[1].split('&')[0]
        _, payload_b64, _ = token.split('.')
        # Decode payload
        padding = 4 - len(payload_b64) % 4
        if padding != 4:
            payload_b64 += '=' * padding
        payload = json.loads(base64.urlsafe_b64decode(payload_b64))
        self.assertEqual(payload['email'], 'staff@example.com')
        self.assertEqual(payload['company'], 'Test Corp')

    @override_settings(PARTNER_LAUNCH_SECRET='')
    def test_missing_secret_returns_500(self):
        """Missing PARTNER_LAUNCH_SECRET must return HTTP 500."""
        response = self.client.get('/api/tools/launch-url/?tool=esms')
        self.assertEqual(response.status_code, 500)
        self.assertIn('error', response.json())
