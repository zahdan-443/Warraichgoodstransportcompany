// Grep gate: fails if banned public-copy patterns appear in source/content.
// Excludes this gate's own pattern definitions (scripts/bannedPatterns.mjs),
// node_modules, dist and .git.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { findBanned } from './bannedPatterns.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const targets = ['src', 'index.html', 'README.md', 'public/llms.txt', 'public/sitemap.txt', 'sitemap.xml', 'scripts/prerender.tsx', 'scripts/submit-indexnow.mjs'];
const textExt = new Set(['.ts', '.tsx', '.js', '.mjs', '.html', '.txt', '.md', '.xml', '.json']);

function walk(p, out) {
  const stat = fs.statSync(p);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(p)) walk(path.join(p, entry), out);
  } else if (textExt.has(path.extname(p))) out.push(p);
  return out;
}

let failures = 0;
for (const target of targets) {
  const abs = path.join(root, target);
  if (!fs.existsSync(abs)) continue;
  for (const file of walk(abs, [])) {
    const hits = findBanned(fs.readFileSync(file, 'utf-8'));
    if (hits.length) {
      failures += 1;
      console.error(`BANNED ${path.relative(root, file)}: ${hits.join(', ')}`);
    }
  }
}
// Owner screenshots (images) under public/assets/aistudio are allowed;
// internal SEO *reports* (html/md/txt/json/xml/csv) must never be public.
const aistudioDir = path.join(root, 'public/assets/aistudio');
if (fs.existsSync(aistudioDir)) {
  const reportFiles = fs
    .readdirSync(aistudioDir)
    .filter((f) => /\.(html?|md|txt|json|xml|csv)$/i.test(f));
  if (reportFiles.length > 0) {
    failures += 1;
    console.error(
      `BANNED internal SEO reports in public/assets/aistudio: ${reportFiles.join(', ')}`
    );
  }
}
if (failures) {
  console.error(`check-banned: ${failures} file(s) failed`);
  process.exit(1);
}
console.log('check-banned: clean (0 banned patterns in public-facing source)');
