#!/usr/bin/env node
/**
 * ClimbScience Lab — Daily 07:00 (Asia/Taipei) Knowledge & Homepage Feed Updater
 *
 * 1. Fetches newly published peer-reviewed climbing & sports-science studies
 *    from NCBI PubMed E-utilities (free official API, zero fabricated citations)
 *    and appends up to 2 verified unique papers to data/papers.json.
 * 2. Rotates daily homepage featured/random topics & newest papers into
 *    data/daily-feed.json and refreshes data/manifest.json lastUpdated.
 *
 * Run manually: node scripts/daily-update.mjs
 * Automated via: .github/workflows/daily-update.yml (07:00 UTC+8 daily)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

const MAX_NEW_PAPERS_PER_DAY = 2;

function getTaipeiDateStr(now = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return fmt.format(now); // YYYY-MM-DD
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle(arr, seedStr) {
  const copy = [...arr];
  let seed = hashSeed(seedStr) || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function classifyPaper(title) {
  const t = title.toLowerCase();
  if (/pulley|injur|rehab|pain|tendin|elbow|wrist|tfcc|shoulder|knee|menisc|foot|hallux|neck|spine/.test(t)) return 'maintenance';
  if (/nutrit|diet|protein|creatine|caffeine|iron|red-s|energy availability|hydrat|supplement/.test(t)) return 'nutrition';
  if (/sleep|recover|cold water|sauna|fatigue|hrv|heart rate variability/.test(t)) return 'recovery';
  if (/speed climbing|15.?m/.test(t)) return 'speed';
  if (/hangboard|training|campus|periodiz|strength|power|rfd|plyometric|taper/.test(t)) return 'training';
  if (/biomechan|friction|chalk|nirs|oxygen|force|electromyograph|emg|critical force/.test(t)) return 'science';
  return 'climbing';
}

function buildVerifiedTakeaway(item, category) {
  const catNames = {
    maintenance: '傷害防護與復健實證',
    nutrition: '運動營養與補給實證',
    recovery: '恢復與疲勞調控實證',
    speed: '速度攀登專項研究',
    training: '體能與肌力訓練實證',
    science: '運動科學與生物力學實證',
    climbing: '攀岩專項表現研究'
  };
  const label = catNames[category] || '攀岩運動科學研究';
  const pubDate = item.pubdate || item.epubdate || '';
  const source = item.fulljournalname || item.source || 'PubMed Indexed Journal';
  return `PubMed 收錄之同儕審查「${label}」（發表於 ${source}${pubDate ? `，${pubDate}` : ''}），聚焦探討：${item.title.replace(/\.$/, '')}。點擊連結可直接查閱 PubMed 原文摘要與實驗數據。`;
}

async function fetchNewPubMedPapers(existingPapers, todayStr) {
  const queries = [
    '("rock climbing"[Title/Abstract] OR "sport climbing"[Title/Abstract]) AND (2023:2026[dp])',
    '("bouldering"[Title/Abstract] OR "lead climbing"[Title/Abstract]) AND (training[Title/Abstract] OR injury[Title/Abstract] OR finger[Title/Abstract]) AND (2023:2026[dp])',
    '("climbers"[Title]) AND (strength[Title/Abstract] OR endurance[Title/Abstract] OR recovery[Title/Abstract] OR mobility[Title/Abstract]) AND (2023:2026[dp])'
  ];

  // Pick a query rotated by day so daily updates explore varied climbing topics
  const dayIdx = hashSeed(todayStr) % queries.length;
  const term = queries[dayIdx];

  const existingPmids = new Set();
  const existingTitles = new Set();
  for (const p of existingPapers) {
    const m = String(p.url || '').match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/);
    if (m) existingPmids.add(m[1]);
    existingTitles.add(String(p.title || '').toLowerCase());
  }

  const searchUrl =
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&sort=pub+date&retmax=20&term=${encodeURIComponent(term)}`;

  const sRes = await fetch(searchUrl, {
    headers: { 'User-Agent': 'ClimbScienceLabBot/1.0 (https://github.com/azumariru/speed-climbing-plan)' },
    signal: AbortSignal.timeout(12000)
  });
  if (!sRes.ok) throw new Error(`PubMed esearch HTTP ${sRes.status}`);
  const sJson = await sRes.json();
  const idList = (sJson.esearchresult?.idlist || []).filter(id => !existingPmids.has(String(id)));
  if (idList.length === 0) return [];

  const candidateIds = idList.slice(0, 10);
  const sumUrl =
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${candidateIds.join(',')}`;
  const dRes = await fetch(sumUrl, {
    headers: { 'User-Agent': 'ClimbScienceLabBot/1.0 (https://github.com/azumariru/speed-climbing-plan)' },
    signal: AbortSignal.timeout(12000)
  });
  if (!dRes.ok) throw new Error(`PubMed esummary HTTP ${dRes.status}`);
  const dJson = await dRes.json();
  const result = dJson.result || {};

  const added = [];
  let nextId = existingPapers.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

  for (const pmid of candidateIds) {
    if (added.length >= MAX_NEW_PAPERS_PER_DAY) break;
    const item = result[pmid];
    if (!item || !item.title) continue;

    // Filter out non-climbing false positives (e.g. plant climbing, stairs climbing)
    const rawTitle = item.title.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (!/(climb|boulder|hangboard|pulley|crimp|rock|chalk)/i.test(rawTitle)) continue;
    if (/stair|plant|vine|ivy|mouse|rat|drosophila|yeast|robot/i.test(rawTitle)) continue;

    const yearMatch = String(item.pubdate || item.epubdate || '').match(/(20\d{2})/);
    const year = yearMatch ? Number(yearMatch[1]) : Number(todayStr.slice(0, 4));
    const firstAuthor = (item.authors && item.authors[0]?.name) ? item.authors[0].name.split(' ')[0] : 'Research Group';
    const shortTitle = rawTitle.replace(/\.$/, '');
    const formattedTitle = `${firstAuthor} et al. (${year}) · ${shortTitle}`;

    if (existingTitles.has(formattedTitle.toLowerCase())) continue;

    const category = classifyPaper(shortTitle);
    const journal = item.fulljournalname || item.source || 'PubMed';

    added.push({
      id: nextId++,
      category,
      year,
      title: formattedTitle,
      journal,
      url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
      takeaway: buildVerifiedTakeaway({ ...item, title: shortTitle }, category)
    });
    existingTitles.add(formattedTitle.toLowerCase());
  }

  return added;
}

async function main() {
  const todayStr = getTaipeiDateStr();
  console.log(`🕒 ClimbScience Lab Daily Update — Asia/Taipei Date: ${todayStr}`);

  const manifestPath = path.join(dataDir, 'manifest.json');
  const papersPath = path.join(dataDir, 'papers.json');
  const guidesPath = path.join(dataDir, 'guides.json');
  const feedPath = path.join(dataDir, 'daily-feed.json');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const papersData = JSON.parse(fs.readFileSync(papersPath, 'utf8'));
  const guidesData = JSON.parse(fs.readFileSync(guidesPath, 'utf8'));

  // 1. Try fetching fresh peer-reviewed climbing papers from PubMed
  let newPapers = [];
  if (process.env.SKIP_PUBMED !== '1') {
    try {
      newPapers = await fetchNewPubMedPapers(papersData.papers, todayStr);
      if (newPapers.length > 0) {
        papersData.papers.push(...newPapers);
        fs.writeFileSync(papersPath, JSON.stringify(papersData, null, 2) + '\n');
        console.log(`📚 Added ${newPapers.length} new verified PubMed paper(s):`);
        for (const p of newPapers) console.log(`   - [#${p.id}] ${p.title} (${p.url})`);
      } else {
        console.log('📚 PubMed checked: no additional unindexed papers needed today.');
      }
    } catch (err) {
      console.warn(`⚠️  PubMed fetch skipped (${err.message}); continuing homepage feed refresh.`);
    }
  }

  // 2. Refresh manifest lastUpdated
  manifest.lastUpdated = todayStr;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

  // 3. Build concise daily homepage feed: Latest Newly Written Topics + Date-Seeded Random Picks + Newest Papers
  const guides = guidesData.guides || [];

  // Prioritize the newest written monographs (explicit recency order, auto-appending any future guides added at the end)
  const newestPriorityIds = [
    'competition_peaking_tapering',
    'elbow_tendinopathy',
    'masters_longevity',
    'foot_shoe_biomechanics',
    'fingerboard_rfd_cf',
    'neck_thoracic_breathing',
    'pulley_rehab_campus',
    'outdoor_skin_friction'
  ];
  const guideMap = new Map(guides.map(g => [g.id, g]));
  const latestPool = [
    ...newestPriorityIds.map(id => guideMap.get(id)).filter(Boolean),
    ...guides.slice().reverse().filter(g => !newestPriorityIds.includes(g.id) && g.paperCount > 0)
  ];
  // Show top 4 newest monographs cleanly (with gentle daily rotation within newest 6)
  const topLatestWindow = latestPool.slice(0, 6);
  const startOffset = hashSeed(`latest-${todayStr}`) % Math.max(1, topLatestWindow.length - 3);
  const latestGuides = [
    ...topLatestWindow.slice(startOffset, startOffset + 4),
    ...topLatestWindow.slice(0, Math.max(0, 4 - (topLatestWindow.length - startOffset)))
  ].slice(0, 4);

  const latestIds = new Set(latestGuides.map(g => g.id));
  const randomPool = guides.filter(g => !latestIds.has(g.id));
  const dailyRandomGuides = seededShuffle(randomPool, `random-${todayStr}`).slice(0, 4);

  const compactGuide = g => ({
    id: g.id,
    category: g.category,
    tone: g.tone,
    title: g.title,
    paperCount: g.paperCount || 0,
    route: g.primaryRoute || 'training/muscles',
    tagline: (g.highlights || []).slice(0, 3).join(' · ')
  });

  const newestPapers = papersData.papers
    .slice(-3)
    .reverse()
    .map(p => ({
      id: p.id,
      year: p.year,
      category: p.category,
      title: p.title,
      journal: p.journal,
      url: p.url
    }));

  const feed = {
    updatedDate: todayStr,
    scheduleNote: '每日台灣時間 07:00 自動更新',
    paperTotal: papersData.papers.length,
    guideTotal: guides.length,
    newlyAddedToday: newPapers.length,
    latestTopics: latestGuides.map(compactGuide),
    randomTopics: dailyRandomGuides.map(compactGuide),
    newestPapers
  };

  fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2) + '\n');
  console.log(`✅ Updated data/daily-feed.json (${feed.latestTopics.length} latest, ${feed.randomTopics.length} random picks, ${feed.paperTotal} total papers)`);
}

main();
