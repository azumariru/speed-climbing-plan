#!/usr/bin/env node
/**
 * ClimbScience Lab — Multi-Agent Data & Privacy Guardrail Validator
 * Run: node scripts/validate-data.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

const requiredFiles = [
  'manifest.json',
  'science.json',
  'training.json',
  'maintenance.json',
  'nutrition.json',
  'recovery.json',
  'climbing.json',
  'papers.json',
  'guides.json',
  'daily-feed.json'
];

let errors = 0;
function fail(msg) {
  console.error(`❌ [FAIL] ${msg}`);
  errors++;
}
function ok(msg) {
  console.log(`✅ [OK]   ${msg}`);
}

const loaded = {};

// 1. Validate JSON syntax & presence
for (const file of requiredFiles) {
  const fullPath = path.join(dataDir, file);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing required data file: data/${file}`);
    continue;
  }
  try {
    const raw = fs.readFileSync(fullPath, 'utf8');
    loaded[file] = JSON.parse(raw);
    ok(`Valid JSON: data/${file}`);
  } catch (err) {
    fail(`Invalid JSON in data/${file}: ${err.message}`);
  }
}

// 2. Privacy guardrail check (prevent accidental leakage of personal stats)
const forbiddenPersonalPatterns = [
  /10\.291/,
  /171\s*cm.*179\s*cm/i,
  /1\.047/,
  /你的現況/,
  /你的個人/
];

const guideMdFiles = (loaded['guides.json']?.guides || [])
  .map(g => g.path ? path.join(rootDir, g.path) : null)
  .filter(Boolean);

const filesToScanForPrivacy = [
  ...requiredFiles.map(f => path.join(dataDir, f)),
  ...guideMdFiles,
  path.join(rootDir, 'index.html'),
  path.join(rootDir, 'js', 'app.js')
];

for (const filePath of filesToScanForPrivacy) {
  if (!fs.existsSync(filePath)) continue;
  const text = fs.readFileSync(filePath, 'utf8');
  for (const pat of forbiddenPersonalPatterns) {
    if (pat.test(text)) {
      fail(`Privacy guardrail triggered (${pat}) in ${path.relative(rootDir, filePath)}`);
    }
  }
}
ok(`Privacy guardrail passed across ${filesToScanForPrivacy.length} files (no personal athlete records detected)`);

// 3. Schema checks for papers.json
if (loaded['papers.json']) {
  const { categories, papers } = loaded['papers.json'];
  const validCats = new Set((categories || []).map(c => c.id).filter(id => id !== 'all'));
  const seenIds = new Set();

  if (!Array.isArray(papers) || papers.length === 0) {
    fail('papers.json must contain a non-empty papers array');
  } else {
    for (const p of papers) {
      if (typeof p.id !== 'number' || seenIds.has(p.id)) {
        fail(`Invalid or duplicate paper id: ${p.id}`);
      }
      seenIds.add(p.id);
      if (!validCats.has(p.category)) {
        fail(`Paper #${p.id} has unknown category "${p.category}"`);
      }
      if (!p.title || !p.journal || !p.takeaway) {
        fail(`Paper #${p.id} is missing title, journal, or takeaway`);
      }
      if (typeof p.url !== 'string' || !p.url.startsWith('https://')) {
        fail(`Paper #${p.id} must have a valid https:// url`);
      }
    }
    ok(`Validated ${papers.length} peer-reviewed papers with unique IDs & https URLs`);
  }
}

// 4. Schema checks for nutrition.json
if (loaded['nutrition.json']) {
  const validTiers = new Set(['A', 'B', 'C']);
  const supps = loaded['nutrition.json'].supplements || [];
  for (const s of supps) {
    if (!s.name || !validTiers.has(s.tier) || !s.dose || !s.mechanism) {
      fail(`Invalid supplement entry: ${s.name || '(unnamed)'}`);
    }
  }
  ok(`Validated ${supps.length} supplements across Tiers A/B/C`);
}

// 5. Schema checks for maintenance.json
if (loaded['maintenance.json']) {
  const regions = loaded['maintenance.json'].prehabRegions || [];
  const seen = new Set();
  for (const r of regions) {
    if (!r.id || seen.has(r.id) || !r.label || !Array.isArray(r.protocols) || r.protocols.length === 0) {
      fail(`Invalid prehab region entry: ${r.id || '(no id)'}`);
    }
    seen.add(r.id);
  }
  ok(`Validated ${regions.length} prehab anatomical regions`);
}

// 6. Schema checks for training.json
if (loaded['training.json']) {
  const tpls = loaded['training.json'].goalTemplates || {};
  const tplCount = Object.keys(tpls).length;
  for (const [key, tpl] of Object.entries(tpls)) {
    if (!tpl.name || !Array.isArray(tpl.days) || tpl.days.length < 3) {
      fail(`Training template "${key}" must have name and >= 3 days`);
    }
  }
  const weeks = loaded['training.json'].generalWeeks || [];
  if (weeks.length !== 8) {
    fail(`Expected 8 general training weeks, found ${weeks.length}`);
  }
  ok(`Validated ${tplCount} goal templates & ${weeks.length}-week universal block`);
}

// 7. Schema checks for guides.json & linked markdown files + sync per-guide data/guides/<id>.json
if (loaded['guides.json']) {
  const guides = loaded['guides.json'].guides || [];
  const guidesOutDir = path.join(dataDir, 'guides');
  fs.mkdirSync(guidesOutDir, { recursive: true });
  const expectedFiles = new Set();
  for (const g of guides) {
    if (!g.id || !g.title || !g.path) {
      fail(`Invalid guide entry: ${g.id || '(unnamed)'}`);
      continue;
    }
    const mdFull = path.join(rootDir, g.path);
    if (!fs.existsSync(mdFull)) {
      fail(`Guide "${g.id}" references missing markdown file: ${g.path}`);
    } else {
      const mdContent = fs.readFileSync(mdFull, 'utf8');
      const outName = `${g.id}.json`;
      expectedFiles.add(outName);
      fs.writeFileSync(
        path.join(guidesOutDir, outName),
        JSON.stringify({ id: g.id, title: g.title, path: g.path, content: mdContent })
      );
    }
  }
  // Remove stale guide JSONs if any guide was renamed/removed
  for (const f of fs.readdirSync(guidesOutDir)) {
    if (f.endsWith('.json') && !expectedFiles.has(f)) {
      fs.unlinkSync(path.join(guidesOutDir, f));
    }
  }
  // Verify all placement IDs exist in guides[]
  const validGuideIds = new Set(guides.map(g => g.id));
  const placements = loaded['guides.json'].placements || {};
  for (const [slot, items] of Object.entries(placements)) {
    for (const it of items || []) {
      if (!validGuideIds.has(it.id)) {
        fail(`Guide placement "${slot}" references unknown guide id: "${it.id}"`);
      }
    }
  }
  ok(`Validated ${guides.length} deep-dive markdown guides, placements & synced data/guides/*.json`);
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('\n🎉 All ClimbScience Lab data & privacy validations passed!');
