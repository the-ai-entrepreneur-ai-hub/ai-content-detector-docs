// AI Content Detector - Node.js example
// Requires: Node 18+ (built-in fetch), APIFY_TOKEN env var

const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
    console.error('Set APIFY_TOKEN env var. Get one at https://console.apify.com/account/integrations');
    process.exit(1);
}

const text = process.argv.slice(2).join(' ') || 'The quick brown fox jumps over the lazy dog. This sentence is short.';

const url = `https://api.apify.com/v2/acts/george.the.developer~ai-content-detector/run-sync-get-dataset-items?token=${TOKEN}`;

const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
});

const items = await response.json();
console.log(JSON.stringify(items[0], null, 2));
