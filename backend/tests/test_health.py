"""Integration test. Start the local API before running discovery."""
import json
import unittest
from urllib.request import urlopen


class HealthTest(unittest.TestCase):
    def test_health(self):
        with urlopen("http://127.0.0.1:8000/health", timeout=3) as response:
            self.assertEqual(response.status, 200)
            self.assertEqual(response.headers.get_content_type(), "application/json")
            self.assertEqual(json.load(response), {"status": "ok"})
