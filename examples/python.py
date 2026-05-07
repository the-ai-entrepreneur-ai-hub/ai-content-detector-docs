"""AI Content Detector - Python example.

Requires: requests, APIFY_TOKEN env var.
    pip install requests
"""

import json
import os
import sys

import requests

TOKEN = os.environ.get('APIFY_TOKEN')
if not TOKEN:
    print('Set APIFY_TOKEN env var. Get one at https://console.apify.com/account/integrations')
    sys.exit(1)

text = ' '.join(sys.argv[1:]) or 'The quick brown fox jumps over the lazy dog. This sentence is short.'

url = (
    'https://api.apify.com/v2/acts/george.the.developer~ai-content-detector'
    f'/run-sync-get-dataset-items?token={TOKEN}'
)

response = requests.post(url, json={'text': text}, timeout=60)
response.raise_for_status()
items = response.json()
print(json.dumps(items[0], indent=2))
