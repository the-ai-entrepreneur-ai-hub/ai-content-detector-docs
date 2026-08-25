# AI Content Detector Docs

[![Runs](https://img.shields.io/badge/runs-927-blue)](https://apify.com/george.the.developer/ai-content-detector?fpr=bbquoh)
[![Users](https://img.shields.io/badge/users-11-green)](https://apify.com/george.the.developer/ai-content-detector?fpr=bbquoh)
[![Apify Store](https://img.shields.io/badge/Apify-Store-orange)](https://apify.com/george.the.developer/ai-content-detector?fpr=bbquoh)
[![License](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

Consumer documentation and examples for the AI Content Detector actor on Apify. Single-endpoint API. Text in, score out. Pay per call.

The actor lives on Apify Store: https://apify.com/george.the.developer/ai-content-detector?fpr=bbquoh

This repo contains documentation, request/response shape, and integration examples in curl, Node, and Python. The actor source itself is not in this repo.

## What it does

You send a block of text. The actor returns a probability score that the text was AI-generated, a verdict label, and the linguistic factors that drove the score (perplexity, burstiness, repetition signal, etc).

## Architecture

```mermaid
flowchart LR
    A[Your pipeline] -->|POST text| B[Apify Standby]
    B --> C[Detector model]
    C -->|score + factors| B
    B -->|verdict + reasoning| D[JSON response]
    D --> A
```

## Request flow

```mermaid
sequenceDiagram
    participant App as Your App
    participant API as Apify API
    participant Actor as Detector Actor
    App->>API: POST /acts/.../run-sync-get-dataset-items
    API->>Actor: Spin up standby instance
    Actor->>Actor: Score text
    Actor->>Actor: Compute factors + verdict
    Actor-->>API: Validated JSON record
    API-->>App: Single record array
```

## Response shape

```json
{
  "verdict": "likely_ai",
  "score": 0.87,
  "factors": [
    "low burstiness",
    "consistent perplexity",
    "uniform sentence length"
  ],
  "text_excerpt": "first 200 chars of input..."
}
```

`verdict` is one of `likely_human`, `mixed`, or `likely_ai`. `score` is a float 0.0 to 1.0 where higher means more likely to be AI-generated. `factors` lists the top signals that drove the score, in order.

## Pricing

- $0.003 per text analysis
- No subscription
- No minimum monthly
- Failed analyses do not charge

If the actor cannot return a validated score (model error, input outside supported language), no charge event fires.

## Use cases

1. Editorial pipelines that flag user submissions before a human editor reviews them.
2. Classroom tools that surface essays needing a follow-up conversation.
3. Evaluation harnesses that score how human-sounding model outputs are across iterations.
4. Content desks running pre-publish sanity checks on freelancer drafts.
5. Forum moderation tools that surface bot-generated comments for triage.

## Examples

See [examples/curl.sh](examples/curl.sh), [examples/node.js](examples/node.js), [examples/python.py](examples/python.py) for working consumer-side snippets that call the public Apify API.

## Authentication

You need an Apify API token. Get one at https://console.apify.com/account/integrations.

```
APIFY_TOKEN=apify_api_xxxxxxxxxxxxxxxxxxxxx
```

The examples in this repo read from `APIFY_TOKEN`.

## Honest tradeoffs

The score is a probability, not a verdict. Use it as one signal in a pipeline that includes human review. Edge cases like translated text, heavily edited AI drafts, and short inputs (under 100 words) score with lower confidence and the actor flags those in `factors`.

## Related actors

- [Domain WHOIS Lookup](https://github.com/the-ai-entrepreneur-ai-hub/domain-whois-lookup-docs) - registrar info as JSON
- [URL Metadata Extractor](https://github.com/the-ai-entrepreneur-ai-hub/url-metadata-extractor-docs) - HTML head metadata as JSON

## License

MIT, see [LICENSE](LICENSE).

The actor source is hosted on Apify and is not included in this repo. This repo is for consumer documentation and examples only.
