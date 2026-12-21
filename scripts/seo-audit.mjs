import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('docs/.vitepress/dist');
const guideDir = path.resolve('docs/guide');
const siteUrl = 'https://2027clashjichang.blog';

if (!fs.existsSync(distDir)) {
  console.error('dist directory not found. Run npm run docs:build first.');
  process.exit(1);
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function countValidChars(md) {
  const clean = md
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[#>*`|_\-\[\]\(\)!:]/g, '')
    .replace(/\s+/g, '');
  return clean.length;
}

const allFiles = walk(distDir);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
const titles = new Map();
const descs = new Map();
const issues = [];
let jsonLdOk = 0;
let missingAltCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  // Title
  const tMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!tMatch) issues.push({ type: 'MISSING_TITLE', file: rel });
  else {
    const t = tMatch[1].trim();
    if (titles.has(t)) issues.push({ type: 'DUP_TITLE', file: rel, detail: `${t} (also in ${titles.get(t)})` });
    else titles.set(t, rel);
  }

  // Description
  const dMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!dMatch) issues.push({ type: 'MISSING_DESC', file: rel });
  else {
    const d = dMatch[1].trim();
    if (descs.has(d)) issues.push({ type: 'DUP_DESC', file: rel, detail: rel });
    else descs.set(d, rel);
  }

  // Canonical
  const cMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!cMatch) issues.push({ type: 'MISSING_CANONICAL', file: rel });
  else if (!cMatch[1].startsWith(siteUrl)) {
    issues.push({ type: 'BAD_CANONICAL', file: rel, detail: cMatch[1] });
  }

  // Localhost leak (only check HTML attributes / canonical / meta URLs, not tutorial proxy examples like 127.0.0.1:7890)
  if (/(href|src|content)="http:\/\/(localhost|127\.0\.0\.1)/i.test(html)) {
    issues.push({ type: 'LOCALHOST_LEAK', file: rel });
  }

  // JSON-LD parse check
  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
      jsonLdOk++;
    } catch {
      issues.push({ type: 'BAD_JSONLD', file: rel });
    }
  }

  // Img alt check (content images)
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const img of imgs) {
    if (!/alt="[^"]+"/i.test(img) && !/alt=""/i.test(img)) missingAltCount++;
  }

  // Internal link existence check
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/gi)].map((m) => m[1]);
  for (const h of hrefs) {
    if (
      h === '/' ||
      h.startsWith('/assets/') ||
      h.startsWith('/images/') ||
      h.startsWith('/logos/') ||
      h === '/favicon.svg' ||
      h === '/sitemap.xml' ||
      h === '/feed.xml'
    ) continue;
    const clean = h.replace(/^\/+/, '').replace(/\/+$/, '');
    const cand1 = path.join(distDir, clean + '.html');
    const cand2 = path.join(distDir, clean, 'index.html');
    const cand3 = path.join(distDir, clean);
    if (!fs.existsSync(cand1) && !fs.existsSync(cand2) && !fs.existsSync(cand3)) {
      issues.push({ type: 'DEAD_LINK', file: rel, detail: h });
    }
  }
}

// Article valid char count summary
const guideFiles = fs.readdirSync(guideDir).filter((f) => f.endsWith('.md') && f !== 'index.md');
const charStats = guideFiles.map((f) => ({
  file: f,
  chars: countValidChars(fs.readFileSync(path.join(guideDir, f), 'utf8')),
}));
const under5000 = charStats.filter((x) => x.chars < 5000).length;
const avgChars = Math.round(charStats.reduce((s, x) => s + x.chars, 0) / Math.max(1, charStats.length));

const sitemapExists = fs.existsSync(path.join(distDir, 'sitemap.xml'));
const rssExists = fs.existsSync(path.join(distDir, 'feed.xml'));
const robotsExists = fs.existsSync(path.join(distDir, 'robots.txt'));
const htaccessExists = fs.existsSync(path.join(distDir, '.htaccess'));
const sitemapUrls = sitemapExists
  ? (fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8').match(/<loc>/g) || []).length
  : 0;

console.log(
  JSON.stringify(
    {
      htmlPages: htmlFiles.length,
      indexablePages: htmlFiles.length - 1,
      articleCount: guideFiles.length,
      avgArticleValidChars: avgChars,
      articlesUnder5000Chars: under5000,
      sitemapExists,
      sitemapUrls,
      rssExists,
      robotsExists,
      htaccessExists,
      jsonLdValidBlocks: jsonLdOk,
      missingAltCount,
      issueCount: issues.length,
      issues: issues.slice(0, 20),
    },
    null,
    2
  )
);

if (issues.length > 0) process.exitCode = 1;
