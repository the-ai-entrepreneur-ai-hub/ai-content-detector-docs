#!/usr/bin/env bash
# AI Content Detector - curl example
# Requires: APIFY_TOKEN env var

set -euo pipefail

if [ -z "${APIFY_TOKEN:-}" ]; then
    echo "Set APIFY_TOKEN env var first. Get one at https://console.apify.com/account/integrations"
    exit 1
fi

TEXT="${1:-The cat sat on the mat. The mat was red. The cat was black.}"

curl -s -X POST \
    "https://api.apify.com/v2/acts/george.the.developer~ai-content-detector/run-sync-get-dataset-items?token=${APIFY_TOKEN}" \
    -H "Content-Type: application/json" \
    -d "$(jq -n --arg t "$TEXT" '{text: $t}')" \
    | jq '.[0]'
