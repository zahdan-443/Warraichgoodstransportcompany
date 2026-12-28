import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = 'warraichgoods.eu.cc';
const KEY = '4f8a2e9c7d1b6305a4e8c2f19b7d306e';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

const sitemapPath = path.resolve(__dirname, '../public/sitemap.txt');
const urlList = [
  ...new Set(
    fs
      .readFileSync(sitemapPath, 'utf-8')
      .split(/\r?\n/)
      .map((u) => u.trim())
      .filter((u) => u.startsWith(`https://${HOST}/`))
  ),
];

// Sitemap is generated from ALL_SEO_ENTRIES at build time and must include
// every indexable route; fail loudly instead of submitting a partial list.
for (const required of ['/verify/', '/privacy-policy/', '/terms/']) {
  if (!urlList.includes(`https://${HOST}${required}`)) {
    console.error(`IndexNow: sitemap.txt is missing ${required}; regenerate sitemaps first`);
    process.exit(1);
  }
}

async function submit() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow (${INDEXNOW_ENDPOINT})...`);
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    console.error(body);
    process.exit(1);
  }
  console.log('Done! Bing, Yandex, and participating IndexNow engines have been notified.');
}

submit().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exit(1);
});
