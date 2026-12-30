#!/usr/bin/env node
/**
 * ClimbScience Lab — 12-Hour Automated Knowledge & Homepage Feed Updater
 * Runs at 07:00 & 19:00 Asia/Taipei via .github/workflows/daily-update.yml
 *
 * 1. Fetches up to 2 newly published peer-reviewed climbing studies from
 *    NCBI PubMed E-utilities with proper multi-word surname parsing and
 *    plain-spoken, non-robotic Traditional Chinese summaries.
 * 2. Rotates homepage latest & random topics every 12h slot (AM/PM Taipei)
 *    into data/daily-feed.json and refreshes data/manifest.json lastUpdated.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

const MAX_NEW_PAPERS_PER_RUN = 2;

function getTaipeiSlot(now = new Date()) {
  const dateFmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const hourFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Taipei',
    hour: '2-digit',
    hour12: false
  });
  const dateStr = dateFmt.format(now);
  const hour = Number(hourFmt.format(now));
  const half = hour < 13 ? 'AM' : 'PM';
  return { dateStr, half, slotKey: `${dateStr}-${half}` };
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

function extractSurname(rawAuthorName) {
  if (!rawAuthorName) return 'Research Group';
  const parts = rawAuthorName.trim().split(/\s+/);
  // PubMed format is usually "Surname Initials" (e.g. "da Silva JMR", "Schöffl V")
  if (parts.length > 1 && /^[A-Z]{1,4}$/.test(parts[parts.length - 1])) {
    return parts.slice(0, -1).join(' ');
  }
  return parts[0];
}

function classifyPaper(title) {
  const t = title.toLowerCase();
  if (/pulley|injur|rehab|pain|tendin|elbow|wrist|tfcc|shoulder|knee|menisc|foot|hallux|neck|spine|synov/.test(t)) return 'maintenance';
  if (/nutrit|diet|protein|creatine|caffeine|iron|red-s|energy availability|hydrat|supplement/.test(t)) return 'nutrition';
  if (/sleep|recover|cold water|sauna|fatigue|hrv|heart rate variability|oxygen recovery/.test(t)) return 'recovery';
  if (/speed climbing|15.?m/.test(t)) return 'speed';
  if (/hangboard|training|campus|periodiz|strength|power|rfd|plyometric|taper/.test(t)) return 'training';
  if (/biomechan|friction|chalk|nirs|oxygen|force|electromyograph|emg|critical force/.test(t)) return 'science';
  return 'climbing';
}

function buildPlainTakeaway(item, category) {
  const topicLead = {
    maintenance: '傷痛防護與復健',
    nutrition: '飲食與營養補充',
    recovery: '疲勞與恢復',
    speed: '速度攀登',
    training: '體能與指力訓練',
    science: '動作力學與生理',
    climbing: '攀岩表現'
  }[category] || '攀岩相關';
  const source = item.source || item.fulljournalname || 'PubMed';
  const cleanTitle = item.title.replace(/\.$/, '');
  return `發表於 ${source} 的${topicLead}新論文：「${cleanTitle}」，點連結可看 PubMed 實驗摘要與完整數據。`;
}

async function fetchNewPubMedPapers(existingPapers, slotKey) {
  const queries = [
    '("rock climbing"[Title/Abstract] OR "sport climbing"[Title/Abstract]) AND (2024:2027[dp])',
    '("bouldering"[Title/Abstract] OR "lead climbing"[Title/Abstract]) AND (training[Title/Abstract] OR injury[Title/Abstract] OR finger[Title/Abstract]) AND (2024:2027[dp])',
    '("climbers"[Title]) AND (strength[Title/Abstract] OR endurance[Title/Abstract] OR recovery[Title/Abstract] OR mobility[Title/Abstract]) AND (2024:2027[dp])'
  ];

  const qIdx = hashSeed(slotKey) % queries.length;
  const term = queries[qIdx];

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
    headers: { 'User-Agent': 'ClimbScienceLabBot/1.1 (https://github.com/azumariru/speed-climbing-plan)' },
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
    headers: { 'User-Agent': 'ClimbScienceLabBot/1.1 (https://github.com/azumariru/speed-climbing-plan)' },
    signal: AbortSignal.timeout(12000)
  });
  if (!dRes.ok) throw new Error(`PubMed esummary HTTP ${dRes.status}`);
  const dJson = await dRes.json();
  const result = dJson.result || {};

  const added = [];
  let nextId = existingPapers.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

  for (const pmid of candidateIds) {
    if (added.length >= MAX_NEW_PAPERS_PER_RUN) break;
    const item = result[pmid];
    if (!item || !item.title) continue;

    const rawTitle = item.title.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (!/(climb|boulder|hangboard|pulley|crimp|rock|chalk)/i.test(rawTitle)) continue;
    if (/stair|plant|vine|ivy|mouse|rat|drosophila|yeast|robot/i.test(rawTitle)) continue;

    const yearMatch = String(item.pubdate || item.epubdate || '').match(/(20\d{2})/);
    const year = yearMatch ? Number(yearMatch[1]) : Number(slotKey.slice(0, 4));
    const surname = extractSurname(item.authors?.[0]?.name);
    const shortTitle = rawTitle.replace(/\.$/, '');
    const formattedTitle = `${surname} et al. (${year}) · ${shortTitle}`;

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
      takeaway: buildPlainTakeaway({ ...item, title: shortTitle }, category)
    });
    existingTitles.add(formattedTitle.toLowerCase());
  }

  return added;
}

async function main() {
  const { dateStr, half, slotKey } = getTaipeiSlot();
  console.log(`🕒 ClimbScience Lab 12h Update — Asia/Taipei: ${dateStr} (${half})`);

  const manifestPath = path.join(dataDir, 'manifest.json');
  const papersPath = path.join(dataDir, 'papers.json');
  const guidesPath = path.join(dataDir, 'guides.json');
  const feedPath = path.join(dataDir, 'daily-feed.json');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const papersData = JSON.parse(fs.readFileSync(papersPath, 'utf8'));
  const guidesData = JSON.parse(fs.readFileSync(guidesPath, 'utf8'));

  // 1. Fetch fresh climbing papers from PubMed
  let newPapers = [];
  if (process.env.SKIP_PUBMED !== '1') {
    try {
      newPapers = await fetchNewPubMedPapers(papersData.papers, slotKey);
      if (newPapers.length > 0) {
        papersData.papers.push(...newPapers);
        fs.writeFileSync(papersPath, JSON.stringify(papersData, null, 2) + '\n');
        console.log(`📚 Added ${newPapers.length} new verified PubMed paper(s):`);
        for (const p of newPapers) console.log(`   - [#${p.id}] ${p.title} (${p.url})`);
      } else {
        console.log('📚 PubMed checked: no new unindexed papers in this 12h slot.');
      }
    } catch (err) {
      console.warn(`⚠️  PubMed fetch skipped (${err.message}); continuing feed refresh.`);
    }
  }

  // 2. Refresh manifest lastUpdated
  manifest.lastUpdated = dateStr;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

  // 3. Build 12h homepage feed: Latest newly written guides + 12h-rotated random topics + newest papers
  const guides = guidesData.guides || [];
  const newestPriorityIds = [
    'barbell_squat',
    'weighted_pullup',
    'deadlift_hinge',
    'portable_hangboard_cable',
    'competition_peaking_tapering',
    'elbow_tendinopathy',
    'masters_longevity'
  ];
  const guideMap = new Map(guides.map(g => [g.id, g]));
  const latestPool = [
    ...newestPriorityIds.map(id => guideMap.get(id)).filter(Boolean),
    ...guides.slice().reverse().filter(g => !newestPriorityIds.includes(g.id) && g.paperCount > 0)
  ];

  // Keep the 3 newest guides pinned at the top, and rotate slot #4 across recent guides every 12h
  const pinnedNewest = latestPool.slice(0, 3);
  const rotatingFourth = seededShuffle(latestPool.slice(3, 7), `latest-${slotKey}`).slice(0, 1);
  const latestGuides = [...pinnedNewest, ...rotatingFourth].filter(Boolean);

  const latestIds = new Set(latestGuides.map(g => g.id));
  const randomPool = guides.filter(g => !latestIds.has(g.id));
  const randomGuides = seededShuffle(randomPool, `random-${slotKey}`).slice(0, 4);

  const compactGuide = g => ({
    id: g.id,
    category: g.category,
    tone: g.tone,
    title: g.title,
    paperCount: g.paperCount || 0,
    route: g.primaryRoute || 'training/lifts',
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
    updatedDate: dateStr,
    updatedSlot: half === 'AM' ? '07:00' : '19:00',
    scheduleNote: '每 12 小時自動更新（07:00 / 19:00）',
    paperTotal: papersData.papers.length,
    guideTotal: guides.length,
    newlyAddedThisRun: newPapers.length,
    latestTopics: latestGuides.map(compactGuide),
    randomTopics: randomGuides.map(compactGuide),
    newestPapers
  };

  fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2) + '\n');
  console.log(`✅ Updated data/daily-feed.json (${feed.updatedDate} ${feed.updatedSlot}, ${feed.guideTotal} guides, ${feed.paperTotal} papers)`);
}

main();
