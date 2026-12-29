#!/usr/bin/env node
/**
 * ClimbScience Lab — Automated 12-Hour Layout & Anti-AI-Style Auditor
 * Checks:
 *  1. Layout & mobile hygiene (viewport meta, responsive tables, broken LaTeX, guide H1s)
 *  2. Plain-language anti-AI cliché lint (enforced strictly on UI JSON files; tracked across docs/*.md)
 *  3. Writes human-readable summary to data/editorial-report.json
 *
 * Run: node scripts/audit-style-and-layout.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

const AI_CLICHES = [
  '深度拆解',
  '全面解析',
  '系統性地',
  '值得注意的是',
  '不容忽視',
  '至關重要',
  '總而言之',
  '綜上所述',
  '雙面刃',
  '實證全攻略',
  '黃金標準',
  '隱形元兇',
  '賦能'
];

const STRICT_UI_FILES = [
  'index.html',
  'data/manifest.json',
  'data/guides.json',
  'data/daily-feed.json'
];

function countMatches(text, phrase) {
  const re = new RegExp(phrase, 'g');
  return (text.match(re) || []).length;
}

function getTaipeiTimestamp() {
  const fmt = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  return `${fmt.format(new Date())} UTC+8`;
}

let errors = 0;
const layoutChecks = [];

// 1. Layout & Mobile Hygiene Audit on index.html
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const hasViewport = /<meta\s+name="viewport"[^>]*width=device-width/i.test(indexHtml);
layoutChecks.push({ check: 'mobile-viewport-meta', pass: hasViewport });
if (!hasViewport) { console.error('❌ [LAYOUT] Missing mobile viewport meta in index.html'); errors++; }

const tableMatches = indexHtml.match(/<table\b[^>]*>/gi) || [];
const nonResponsiveTables = tableMatches.filter(t => !/responsive-cards/.test(t));
layoutChecks.push({ check: 'all-html-tables-responsive', pass: nonResponsiveTables.length === 0, count: tableMatches.length });
if (nonResponsiveTables.length > 0) {
  console.error(`❌ [LAYOUT] Found ${nonResponsiveTables.length} non-responsive <table> in index.html`);
  errors++;
}

// 2. Strict Anti-AI Cliché Check on UI Surface Files
const uiFindings = [];
for (const rel of STRICT_UI_FILES) {
  const full = path.join(rootDir, rel);
  if (!fs.existsSync(full)) continue;
  const text = fs.readFileSync(full, 'utf8');
  for (const phrase of AI_CLICHES) {
    const cnt = countMatches(text, phrase);
    if (cnt > 0) {
      uiFindings.push({ file: rel, phrase, count: cnt });
      console.error(`❌ [STYLE] AI-cliché "${phrase}" (${cnt}x) found in UI file ${rel}`);
      errors++;
    }
  }
}

// 3. Long-Form Guides Readability & Style Audit (Advisory Tracking for Continuous Improvement)
const guidesJson = JSON.parse(fs.readFileSync(path.join(dataDir, 'guides.json'), 'utf8'));
const docStats = [];
let totalDocCliches = 0;
let guidesMissingH1 = 0;
let brokenRawLatex = 0;

for (const g of guidesJson.guides || []) {
  const full = path.join(rootDir, g.path);
  if (!fs.existsSync(full)) continue;
  const text = fs.readFileSync(full, 'utf8');
  const hasH1 = /^#\s+\S+/m.test(text);
  if (!hasH1) guidesMissingH1++;

  const rawLatexHits = (text.match(/\$\s*[^$]*\\(frac|sum|int)\b/g) || []).length;
  brokenRawLatex += rawLatexHits;

  const hits = [];
  for (const phrase of AI_CLICHES) {
    const cnt = countMatches(text, phrase);
    if (cnt > 0) {
      hits.push(`${phrase}(${cnt})`);
      totalDocCliches += cnt;
    }
  }
  docStats.push({
    id: g.id,
    path: g.path,
    hasH1,
    clicheCount: hits.length,
    cliches: hits
  });
}

layoutChecks.push({ check: 'all-guides-have-h1', pass: guidesMissingH1 === 0, totalGuides: docStats.length });
if (guidesMissingH1 > 0) {
  console.error(`❌ [LAYOUT] ${guidesMissingH1} guide(s) missing top-level H1 heading`);
  errors++;
}

const uiScore = Math.max(0, 100 - uiFindings.length * 10);
const report = {
  auditedAt: getTaipeiTimestamp(),
  styleGuide: 'docs/WRITING_STYLE_GUIDE.md',
  uiNaturalnessScore: uiScore,
  uiClicheHits: uiFindings,
  layoutChecks,
  docsTotal: docStats.length,
  docsWithZeroCliches: docStats.filter(d => d.clicheCount === 0).length,
  totalDocClicheHits: totalDocCliches,
  brokenRawLatexHits: brokenRawLatex,
  nextGuidesToHumanize: docStats
    .filter(d => d.clicheCount > 0)
    .sort((a, b) => b.clicheCount - a.clicheCount)
    .slice(0, 5)
    .map(d => ({ id: d.id, path: d.path, cliches: d.cliches }))
};

fs.writeFileSync(path.join(dataDir, 'editorial-report.json'), JSON.stringify(report, null, 2) + '\n');

console.log(`✅ [AUDIT] UI Naturalness Score: ${uiScore}/100 (${uiFindings.length} UI cliché hits)`);
console.log(`✅ [AUDIT] Guides clean of blacklisted clichés: ${report.docsWithZeroCliches}/${report.docsTotal}`);
console.log(`✅ [AUDIT] Layout hygiene checks: ${layoutChecks.every(c => c.pass) ? 'ALL PASS' : 'ISSUES FOUND'}`);

if (errors > 0) {
  console.error(`\n❌ Style & layout audit failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('🎉 Style & layout audit passed!');
