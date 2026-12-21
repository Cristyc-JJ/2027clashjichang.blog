import fs from 'node:fs';
import path from 'node:path';

const HOST = '2027clashjichang.blog';
const KEY = '43c113cbb370447b9d80b855588e4224';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('docs/.vitepress/dist/sitemap.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('Sitemap not found. Run npm run docs:build first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

console.log(`Prepared ${urlList.length} URLs for IndexNow submission...`);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
const body = await res.text();
if (body) console.log(body);
if (!res.ok) process.exitCode = 1;
