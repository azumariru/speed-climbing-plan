/* ==========================================================================
   ClimbScience Lab — Modular JSON-Driven Application Engine
   Loads data/*.json in parallel for clean multi-agent extensibility.
   ========================================================================== */

(async function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Management
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');
  function updateThemeLabel() {
    const isDark = document.documentElement.classList.contains('dark');
    if (themeBtn) {
      themeBtn.textContent = isDark ? '淺色' : '深色';
      themeBtn.setAttribute('aria-pressed', String(isDark));
    }
  }
  themeBtn?.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('sc_theme', isDark ? 'dark' : 'light'); } catch (e) {}
    updateThemeLabel();
  });
  updateThemeLabel();

  /* ------------------------------------------------------------------------
     2. Primary Section Navigation & Hash Routing
     ------------------------------------------------------------------------ */
  const navTabs = document.querySelectorAll('.nav-tab[data-section]');
  const sectionViews = document.querySelectorAll('.section-view');
  const validSections = new Set(Array.from(navTabs).map(t => t.dataset.section));

  function navigateTo(sectionId, pushHash = true) {
    if (!validSections.has(sectionId)) sectionId = 'overview';
    navTabs.forEach(tab => {
      const active = tab.dataset.section === sectionId;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    sectionViews.forEach(sec => {
      sec.classList.toggle('is-active', sec.id === 'sec-' + sectionId);
    });
    if (pushHash && location.hash !== '#' + sectionId) {
      history.replaceState(null, '', '#' + sectionId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTabs.forEach(tab => tab.addEventListener('click', () => navigateTo(tab.dataset.section)));
  document.addEventListener('click', e => {
    const jumpEl = e.target.closest('[data-jump]');
    if (jumpEl) navigateTo(jumpEl.dataset.jump);
  });
  window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#', '');
    if (validSections.has(id)) navigateTo(id, false);
  });
  const initHash = location.hash.replace('#', '');
  if (validSections.has(initHash)) navigateTo(initHash, false);

  /* ------------------------------------------------------------------------
     3. Parallel Load of Modular data/*.json Modules
     ------------------------------------------------------------------------ */
  async function loadJson(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`無法載入 ${path} (HTTP ${res.status})`);
    return res.json();
  }

  let DATA = {};
  try {
    const [manifest, science, training, maintenance, nutrition, recovery, climbing, papers, guides] =
      await Promise.all([
        loadJson('data/manifest.json'),
        loadJson('data/science.json'),
        loadJson('data/training.json'),
        loadJson('data/maintenance.json'),
        loadJson('data/nutrition.json'),
        loadJson('data/recovery.json'),
        loadJson('data/climbing.json'),
        loadJson('data/papers.json'),
        loadJson('data/guides.json')
      ]);
    DATA = { manifest, science, training, maintenance, nutrition, recovery, climbing, papers, guides };
  } catch (err) {
    const errBox = document.getElementById('load-error');
    if (errBox) {
      errBox.style.display = 'block';
      errBox.innerHTML = `<strong>資料載入失敗：</strong>${err.message}。若在本地開啟，請使用靜態伺服器（例如 <code>python3 -m http.server 8765</code>）預覽。`;
    }
    return;
  }

  // Update footer version & nav badges
  const navPaperCount = document.getElementById('nav-paper-count');
  if (navPaperCount) navPaperCount.textContent = String(DATA.papers.papers.length);
  const navGuideCount = document.getElementById('nav-guide-count');
  if (navGuideCount) navGuideCount.textContent = String(DATA.guides.guides.length);
  const footerMeta = document.getElementById('footer-meta');
  if (footerMeta) {
    footerMeta.textContent = `v${DATA.manifest.version} · 更新於 ${DATA.manifest.lastUpdated} · 本機運算不收集個資`;
  }

  /* ------------------------------------------------------------------------
     4. Overview: 6-Pillar Atlas
     ------------------------------------------------------------------------ */
  const atlasEl = document.getElementById('pillar-atlas');
  if (atlasEl) {
    atlasEl.innerHTML = DATA.manifest.pillars.map(p => `
      <article class="card card-interactive stack-sm" data-jump="${p.id}" tabindex="0" role="button" aria-label="前往${p.title}" style="display:flex;flex-direction:column;">
        <div class="eyebrow">${p.eyebrow}</div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-body">${p.desc}</p>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.45rem;padding-top:0.6rem;border-top:1px solid var(--border-subtle);margin-top:auto;">
          <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${p.metrics}</span>
          <span style="font-size:0.8rem;font-weight:700;color:var(--accent-primary);white-space:nowrap;">${p.action} →</span>
        </div>
      </article>
    `).join('');

    atlasEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-jump]');
        if (card) { e.preventDefault(); navigateTo(card.dataset.jump); }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Science Section Rendering & F-V-P Calculator
     ------------------------------------------------------------------------ */
  const sci = DATA.science;
  document.getElementById('science-eyebrow').textContent = sci.eyebrow;
  document.getElementById('h-science').textContent = sci.title;
  document.getElementById('science-lead').textContent = sci.lead;
  document.getElementById('energy-citation').textContent = sci.energySystems.citation;

  document.getElementById('energy-visual').innerHTML = `
    <div style="display:flex;height:18px;border-radius:9px;overflow:hidden;border:1px solid var(--border-subtle);">
      ${sci.energySystems.breakdown.map(b => `<div style="width:${b.pct}%;background:var(${b.colorVar});" title="${b.label} ${b.pct}%"></div>`).join('')}
    </div>
    <div class="energy-legend">
      ${sci.energySystems.breakdown.map(b => `<span><span class="legend-dot" style="background:var(${b.colorVar});"></span>${b.label} <strong class="mono">${b.pct}%</strong></span>`).join('')}
    </div>
  `;

  document.getElementById('energy-cards').innerHTML = sci.energySystems.cards.map(c => `
    <div class="card-subtle stack-sm">
      <span class="tag tag-${c.tone}">${c.tag}</span>
      <p class="card-body">${c.body}</p>
    </div>
  `).join('');

  document.getElementById('energy-callout').innerHTML = sci.energySystems.callout;

  document.getElementById('science-topics').innerHTML = sci.coreTopics.map(t => `
    <article class="card stack-sm">
      <span class="tag tag-${t.tone}">${t.tag}</span>
      <h3 class="card-title">${t.title}</h3>
      <ul class="card-list">${t.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
    </article>
  `).join('');

  document.getElementById('stats-literacy').innerHTML = sci.statsLiteracy.map(s => `
    <div class="card-subtle stack-sm">
      <div class="mono" style="font-weight:700;color:var(${s.colorVar});">${s.code}</div>
      <p style="font-size:0.82rem;color:var(--ink-secondary);">${s.desc}</p>
    </div>
  `).join('');

  function updateFvpCalculator() {
    const bw = parseFloat(document.getElementById('fvp-bw')?.value) || 0;
    const pullAdd = parseFloat(document.getElementById('fvp-pull')?.value) || 0;
    const squat5 = parseFloat(document.getElementById('fvp-squat5')?.value) || 0;
    const pullRatioEl = document.getElementById('fvp-pull-ratio');
    const pullZoneEl = document.getElementById('fvp-pull-zone');
    const squat1rmEl = document.getElementById('fvp-squat-1rm');
    const verdictEl = document.getElementById('fvp-verdict');
    if (!pullRatioEl || bw <= 0) return;

    const totalPull1RM = bw + pullAdd;
    const addedRatio = pullAdd / bw;
    const bwPctOf1RM = (bw / totalPull1RM) * 100;
    const estSquat1RM = squat5 > 0 ? squat5 * (1 + 5 / 30) : 0;
    const squatRatio = estSquat1RM / bw;

    pullRatioEl.textContent = `+${pullAdd.toFixed(1)} kg (${addedRatio.toFixed(2)}× BW)`;
    pullZoneEl.textContent = `${bwPctOf1RM.toFixed(1)}% 1RM`;
    squat1rmEl.textContent = estSquat1RM > 0 ? `~${estSquat1RM.toFixed(1)} kg (${squatRatio.toFixed(2)}× BW)` : '—';

    const notes = [];
    if (bwPctOf1RM > 65) {
      const targetAdd = bw / 0.60 - bw;
      notes.push(`<strong>上肢引體分析</strong>：自重佔 1RM 約 <strong>${bwPctOf1RM.toFixed(1)}%</strong>（高爆發峰值功率約落在 <strong>60% 1RM</strong>）。優先以 3–5 RM 大重量拉高最大力 F0；當外掛推至約 <strong>+${targetAdd.toFixed(0)} kg</strong> 時，自重將自然落進黃金爆發區。`);
    } else {
      notes.push(`<strong>上肢引體分析</strong>：自重已低於 <strong>${bwPctOf1RM.toFixed(1)}% 1RM</strong>，最大拉引上限優秀！建議搭配 <strong>5RM 負重引體＋爆發拍高（PAPE）</strong> 與低負重高速拉引把力量轉換成動態爆發。`);
    }

    if (squatRatio > 0 && squatRatio < 1.3) {
      notes.push(`<strong>下肢力量分析</strong>：推估下肢最大肌力為 <strong>${squatRatio.toFixed(2)}× BW</strong>，建議用高位六角槓與短步距分腿蹲逐步推向 1.3–1.5× BW，同步強化高腳蹬牆、起跳與腰薦穩定。`);
    } else if (squatRatio >= 1.3) {
      notes.push(`<strong>下肢力量分析</strong>：推估下肢達 <strong>${squatRatio.toFixed(2)}× BW</strong>，力量地基穩健，可搭配 <strong>靜蹲跳（SJ）與 Pogo 增強式跳躍</strong> 轉換為發力率（RFD）。`);
    }
    verdictEl.innerHTML = notes.join('<br>');
  }
  ['fvp-bw', 'fvp-pull', 'fvp-squat5'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateFvpCalculator);
  });
  updateFvpCalculator();

  /* ------------------------------------------------------------------------
     6. Training Section: Periodization, Logging, 5 Templates, Universal 8W, Diagnostics
     ------------------------------------------------------------------------ */
  const trn = DATA.training;
  document.getElementById('training-eyebrow').textContent = trn.eyebrow;
  document.getElementById('h-training').textContent = trn.title;
  document.getElementById('training-lead').textContent = trn.lead;

  document.getElementById('periodization-grid').innerHTML = trn.periodizationCards.map(c => `
    <article class="card stack-sm">
      <span class="tag tag-${c.tone}">${c.tag}</span>
      <h3 class="card-title">${c.title}</h3>
      <ul class="card-list">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
    </article>
  `).join('');

  // Logging Methodology (SpeedLog / FitLog concepts)
  document.getElementById('log-tag').textContent = trn.loggingMethodology.tag;
  document.getElementById('log-title').textContent = trn.loggingMethodology.title;
  document.getElementById('log-lead').textContent = trn.loggingMethodology.lead;
  document.getElementById('log-types-body').innerHTML = trn.loggingMethodology.trackingTypes.map(t => `
    <tr>
      <td data-label="紀錄追蹤型態">${t.type}</td>
      <td data-label="趨勢圖主指標" class="mono">${t.metric}</td>
      <td data-label="適用攀岩與體能動作">${t.examples}</td>
      <td data-label="實戰紀錄技巧">${t.tip}</td>
    </tr>
  `).join('');
  document.getElementById('log-categories-list').innerHTML = trn.loggingMethodology.categories.map(c => `<li>${c}</li>`).join('');

  // 5-Goal Weekly Template Builder
  let activeGoal = 'boulder';
  const goalSelector = document.getElementById('goal-selector');
  const goalMeta = document.getElementById('goal-meta');
  const goalGrid = document.getElementById('goal-grid');

  function renderGoalTemplates() {
    const entries = Object.entries(trn.goalTemplates);
    goalSelector.innerHTML = entries.map(([k, v]) => `
      <button class="seg-btn seg-btn-teal" aria-pressed="${k === activeGoal}" data-goal="${k}">${v.shortLabel}</button>
    `).join('');

    goalSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGoal = btn.dataset.goal;
        renderGoalTemplates();
      });
    });

    const tpl = trn.goalTemplates[activeGoal];
    goalMeta.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
        <strong style="font-size:0.96rem;color:var(--ink-primary);">${tpl.name}</strong>
        <span class="tag tag-teal">${tpl.badge}</span>
      </div>
      <p style="margin-top:0.45rem;color:var(--ink-secondary);font-size:0.86rem;">${tpl.principle}</p>
    `;
    goalGrid.innerHTML = tpl.days.map(d => `
      <div class="card-subtle stack-sm">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span class="tag tag-primary">${d.day}</span>
          <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${d.load}</span>
        </div>
        <div style="font-weight:700;font-size:0.92rem;color:var(--ink-primary);">${d.focus}</div>
        <p style="font-size:0.83rem;color:var(--ink-secondary);line-height:1.6;">${d.detail}</p>
      </div>
    `).join('');
  }
  renderGoalTemplates();

  // Universal 8-Week Climbing Strength & Finger Block
  let currentWeek = 1;
  const weekSelector = document.getElementById('week-selector');
  const weekBadge = document.getElementById('week-badge');
  const weekSummary = document.getElementById('week-summary');
  const scheduleGrid = document.getElementById('schedule-grid');

  function renderGeneralWeeks() {
    weekSelector.innerHTML = trn.generalWeeks.map(w => `
      <button class="seg-btn" aria-pressed="${w.id === currentWeek}" data-week="${w.id}">
        ${(w.id === 4 || w.id === 8) ? `W${w.id} 減量` : `W${w.id}`}
      </button>
    `).join('');

    weekSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentWeek = Number(btn.dataset.week);
        renderGeneralWeeks();
      });
    });

    const w = trn.generalWeeks.find(x => x.id === currentWeek);
    weekBadge.textContent = w.tag;
    weekSummary.textContent = w.summary;

    const blocks = [
      { tag: '指力板專項', title: '手指最大肌力 / 專項轉換', body: w.finger },
      { tag: '岩牆技術', title: '專項攀爬與腳法品質', body: w.climb },
      { tag: '上肢拉推', title: '上肢力量與肘肩拮抗防護', body: w.upper },
      { tag: '下肢與核心', title: '下肢力量、彈性與腰薦穩定', body: w.lower },
      { tag: '體能與活動度', title: '有氧恢復底盤與居家伸展', body: w.cond }
    ];

    scheduleGrid.innerHTML = blocks.map(b => `
      <div class="card-subtle stack-sm">
        <span class="tag">${b.tag}</span>
        <h4 class="card-title" style="font-size:0.94rem;">${b.title}</h4>
        <p class="card-body">${b.body}</p>
      </div>
    `).join('');
  }
  renderGeneralWeeks();

  // Universal 7-Item Diagnostics Tracker (localStorage)
  const TEST_STORAGE_KEY = 'climbscience_diagnostics_v2';
  let savedTests = {};
  try { savedTests = JSON.parse(localStorage.getItem(TEST_STORAGE_KEY) || '{}'); } catch (e) {}

  const testBwInput = document.getElementById('test-bw');
  if (testBwInput && savedTests._bw) testBwInput.value = savedTests._bw;
  testBwInput?.addEventListener('input', () => {
    savedTests._bw = testBwInput.value;
    try { localStorage.setItem(TEST_STORAGE_KEY, JSON.stringify(savedTests)); } catch (e) {}
    updateTestCalculators();
  });

  function getLatestVal(key) {
    for (const wk of ['w8', 'w4', 'w1']) {
      const v = parseFloat(savedTests[`${key}_${wk}`]);
      if (!isNaN(v)) return v;
    }
    return NaN;
  }

  function updateTestCalculators() {
    const bw = parseFloat(testBwInput?.value);
    const hang20 = getLatestVal('hang20');
    const fingerEl = document.getElementById('calc-finger');
    if (fingerEl) {
      if (!isNaN(bw) && bw > 0 && !isNaN(hang20)) {
        fingerEl.textContent = `${(hang20 / bw).toFixed(2)}× BW`;
      } else {
        fingerEl.textContent = '待輸入';
      }
    }

    const cmj = getLatestVal('cmj');
    const sj = getLatestVal('sj');
    const eurEl = document.getElementById('calc-eur');
    const eurTip = document.getElementById('calc-eur-tip');
    if (eurEl && eurTip) {
      if (!isNaN(cmj) && !isNaN(sj) && sj > 0) {
        const eur = (cmj / sj).toFixed(2);
        eurEl.textContent = eur;
        if (eur < 1.10) eurTip.textContent = '偏缺彈性 → 增加 Pogo 與增強式跳躍';
        else if (eur > 1.20) eurTip.textContent = '偏缺純肌力 → 優先推高六角槓／深蹲力量';
        else eurTip.textContent = '黃金平衡區 (1.10–1.20)！';
      } else {
        eurEl.textContent = '待輸入';
        eurTip.textContent = '<1.10 缺彈性 · >1.20 缺肌力';
      }
    }

    const trap5 = getLatestVal('trap5');
    const trapEl = document.getElementById('calc-trap');
    if (trapEl) {
      if (!isNaN(trap5) && trap5 > 0) {
        const est1rm = trap5 * (1 + 5 / 30);
        const ratioText = (!isNaN(bw) && bw > 0) ? ` (${(est1rm / bw).toFixed(2)}×)` : '';
        trapEl.textContent = `~${est1rm.toFixed(1)} kg${ratioText}`;
      } else {
        trapEl.textContent = '待輸入';
      }
    }

    const al = getLatestVal('ankle_l');
    const ar = getLatestVal('ankle_r');
    const ankleEl = document.getElementById('calc-ankle');
    if (ankleEl) {
      if (!isNaN(al) && !isNaN(ar)) {
        const diff = Math.abs(al - ar).toFixed(1);
        ankleEl.textContent = `踝背屈差 ${diff} cm（左 ${al} / 右 ${ar}）`;
      } else {
        ankleEl.textContent = '目標雙腳 ≥ 10 cm、差 <1.5 cm';
      }
    }
  }

  function renderTestTable() {
    const tbody = document.getElementById('test-rows');
    tbody.innerHTML = trn.testDefs.map(t => `
      <tr>
        <td data-label="檢測項目">${t.name}</td>
        ${['w1', 'w4', 'w8'].map((wk, idx) => `
          <td data-label="${['W1 基線', 'W4 期中', 'W8 驗收'][idx]}">
            <input type="number" inputmode="decimal" step="any" data-field="${t.key}_${wk}" value="${savedTests[`${t.key}_${wk}`] ?? ''}" placeholder="—" class="input input-sm mono" style="max-width:110px;" />
          </td>
        `).join('')}
        <td data-label="通用參考標準" style="font-size:0.8rem;color:var(--ink-muted);">${t.goal}</td>
      </tr>
    `).join('');

    tbody.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('input', e => {
        savedTests[e.target.dataset.field] = e.target.value;
        try { localStorage.setItem(TEST_STORAGE_KEY, JSON.stringify(savedTests)); } catch (err) {}
        updateTestCalculators();
      });
    });
    updateTestCalculators();
  }

  document.getElementById('reset-tests')?.addEventListener('click', () => {
    savedTests = {};
    if (testBwInput) testBwInput.value = '';
    try { localStorage.removeItem(TEST_STORAGE_KEY); } catch (e) {}
    renderTestTable();
  });
  renderTestTable();

  // 2-Min Fatigue Monitor (sRPE x CMJ)
  function updateFatigueMonitor() {
    const mins = parseFloat(document.getElementById('srpe-min')?.value) || 0;
    const rpe = parseFloat(document.getElementById('srpe-rpe')?.value) || 0;
    const base = parseFloat(document.getElementById('cmj-base')?.value) || 0;
    const today = parseFloat(document.getElementById('cmj-today')?.value) || 0;
    const el = document.getElementById('fatigue-verdict');
    if (!el) return;

    const srpe = Math.round(mins * rpe);
    const diffPct = base > 0 ? ((today - base) / base) * 100 : 0;

    let status = '';
    if (diffPct <= -5) {
      status = `<strong style="color:var(--status-danger)">紅燈（神經疲勞警告！CMJ 下降 ${diffPct.toFixed(1)}%）</strong>：建議將今日訓練總量砍 30–40%，或改為純活動度與休息。`;
    } else if (diffPct >= 3) {
      status = `<strong style="color:var(--status-success)">綠燈巔峰（CMJ 提升 +${diffPct.toFixed(1)}%）</strong>：中樞神經極度新鮮，適合衝刺專案、測驗或比賽！`;
    } else {
      status = `<strong style="color:var(--accent-secondary)">正常區間（CMJ 變化 ${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%）</strong>：可照原定課表穩定推進。`;
    }
    el.innerHTML = `今日單次負荷 <strong class="mono">sRPE = ${srpe} 分</strong>（高強度競技日均約 500–550 分）｜${status}`;
  }
  ['srpe-min', 'srpe-rpe', 'cmj-base', 'cmj-today'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateFatigueMonitor);
  });
  updateFatigueMonitor();

  // Universal 4-Phase Macrocycle
  document.getElementById('macrocycle-list').innerHTML = trn.macrocyclePhases.map(p => `
    <div class="phase-row" style="border-left-color:var(${p.colorVar});">
      <strong>${p.phase}</strong>
      <p class="card-body" style="margin-top:0.35rem;">${p.desc}</p>
    </div>
  `).join('');

  /* ------------------------------------------------------------------------
     7. Maintenance Section: Warm-up, Prehab Body Map, Safe Swaps, Timer
     ------------------------------------------------------------------------ */
  const mnt = DATA.maintenance;
  document.getElementById('maint-eyebrow').textContent = mnt.eyebrow;
  document.getElementById('h-maint').textContent = mnt.title;
  document.getElementById('maint-lead').textContent = mnt.lead;

  document.getElementById('warmup-cooldown-grid').innerHTML = mnt.warmupCooldown.map(c => `
    <article class="card stack-sm">
      <span class="tag tag-${c.tone}">${c.tag}</span>
      <h3 class="card-title">${c.title}</h3>
      <p class="card-body">${c.lead}</p>
      <ul class="card-list">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
    </article>
  `).join('');

  let activePrehab = mnt.prehabRegions[0].id;
  const prehabSel = document.getElementById('prehab-selector');
  const prehabDetail = document.getElementById('prehab-detail');

  function renderPrehabMap() {
    prehabSel.innerHTML = mnt.prehabRegions.map(r => `
      <button class="seg-btn" aria-pressed="${r.id === activePrehab}" data-region="${r.id}">${r.label}</button>
    `).join('');

    prehabSel.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activePrehab = btn.dataset.region;
        renderPrehabMap();
      });
    });

    const reg = mnt.prehabRegions.find(r => r.id === activePrehab) || mnt.prehabRegions[0];
    prehabDetail.innerHTML = `
      <div class="stack-md">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
          <h3 class="card-title" style="font-size:1.1rem;">${reg.label}</h3>
          <span class="tag tag-${reg.riskTone}">${reg.riskTag}</span>
        </div>
        <p class="card-body">${reg.mechanism}</p>
        <div class="callout callout-warn">
          <strong>臨床紅黃燈與負荷判別：</strong>
          <ul class="card-list">${reg.signals.map(s => `<li>${s}</li>`).join('')}</ul>
        </div>
        <div>
          <h4 class="card-title" style="font-size:0.95rem;margin-bottom:0.4rem;">實證保養與強化 SOP</h4>
          <ul class="card-list">${reg.protocols.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
      </div>
    `;
  }
  renderPrehabMap();

  document.getElementById('safe-swaps-body').innerHTML = mnt.safeSwaps.map(s => `
    <tr>
      <td data-label="高風險傳統動作" style="color:var(--status-danger);">${s.risky}</td>
      <td data-label="安全升級替代動作"><strong>${s.safe}</strong></td>
      <td data-label="生物力學與攀岩優勢">${s.why}</td>
    </tr>
  `).join('');

  // Multi-Mode Timer
  let timerId = null;
  let timerRemain = 45;
  const timerDisplay = document.getElementById('timer-display');
  const timerLabel = document.getElementById('timer-mode-label');

  function renderTimer() {
    const m = String(Math.floor(timerRemain / 60)).padStart(2, '0');
    const s = String(timerRemain % 60).padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  function startTimer(sec, label) {
    stopTimer();
    timerRemain = sec;
    timerLabel.textContent = label || `${sec} 秒倒數`;
    renderTimer();
    timerId = setInterval(() => {
      timerRemain--;
      renderTimer();
      if (timerRemain <= 0) {
        stopTimer();
        timerDisplay.textContent = '完成!';
      }
    }, 1000);
  }
  document.querySelectorAll('[data-timer-sec]').forEach(btn => {
    btn.addEventListener('click', () => startTimer(Number(btn.dataset.timerSec), btn.dataset.timerLabel));
  });
  document.getElementById('timer-stop')?.addEventListener('click', () => {
    stopTimer();
    timerLabel.textContent = '已暫停';
  });

  // Daily Mobility Checklist (auto resets next day)
  const MOBILITY_KEY = 'sc_mobility_daily_v2';
  const todayKey = new Date().toISOString().slice(0, 10);
  let mobState = { date: todayKey, checks: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(MOBILITY_KEY) || '{}');
    if (raw.date === todayKey && raw.checks) mobState = raw;
  } catch (e) {}

  const mobGrid = document.getElementById('daily-mobility-grid');
  mobGrid.innerHTML = mnt.dailyMobility.map(m => `
    <label class="check-item">
      <input type="checkbox" class="mobility-check" data-mob-id="${m.id}" ${mobState.checks[m.id] ? 'checked' : ''} />
      <div class="stack-sm">
        <strong>${m.title}</strong>
        <span class="card-meta">${m.desc}</span>
      </div>
    </label>
  `).join('');

  mobGrid.querySelectorAll('.mobility-check').forEach(cb => {
    cb.addEventListener('change', () => {
      mobState.checks[cb.dataset.mobId] = cb.checked;
      mobState.date = todayKey;
      try { localStorage.setItem(MOBILITY_KEY, JSON.stringify(mobState)); } catch (e) {}
    });
  });

  /* ------------------------------------------------------------------------
     8. Nutrition Section: Calculator & Supplement Tier Matrix
     ------------------------------------------------------------------------ */
  const nut = DATA.nutrition;
  document.getElementById('nutri-eyebrow').textContent = nut.eyebrow;
  document.getElementById('h-nutri').textContent = nut.title;
  document.getElementById('nutri-lead').textContent = nut.lead;
  document.getElementById('reds-warning').innerHTML = nut.redsWarning;

  const nutriGoalSel = document.getElementById('nutri-goal');
  nutriGoalSel.innerHTML = Object.entries(nut.calcPresets).map(([k, v]) => `
    <option value="${k}">${v.label}</option>
  `).join('');

  function updateNutritionCalc() {
    const bw = parseFloat(document.getElementById('nutri-bw')?.value) || 65;
    const goal = nutriGoalSel.value;
    const out = document.getElementById('nutri-output');
    if (!out || bw <= 0) return;

    const cfg = nut.calcPresets[goal];
    const pLo = Math.round(bw * cfg.pMin), pHi = Math.round(bw * cfg.pMax);
    const cLo = Math.round(bw * cfg.cMin), cHi = Math.round(bw * cfg.cMax);
    const fatLo = Math.round(bw * 0.8), fatHi = Math.round(bw * 1.1);
    const crDose = Math.max(3, Math.min(6, +(bw * 0.06).toFixed(1)));
    const cafLo = Math.round(bw * 3), cafHi = Math.round(bw * 5);

    out.innerHTML = `
      <div class="grid-4">
        <div class="kpi-box">
          <div class="kpi-label">每日蛋白質建議</div>
          <div class="kpi-value">${pLo}–${pHi} g</div>
          <div class="kpi-note">${cfg.pMin}–${cfg.pMax} g/kg · 分 3–4 餐</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">每日碳水化合物</div>
          <div class="kpi-value">${cLo}–${cHi} g</div>
          <div class="kpi-note">${cfg.cMin}–${cfg.cMax} g/kg · 預防 LEA</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">一水肌酸 / 賽前咖啡因</div>
          <div class="kpi-value">${crDose} g · ${cafLo}–${cafHi} mg</div>
          <div class="kpi-note">肌酸天天吃 · 咖啡因賽前 50 分</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">肌腱膠原＋維 C / 脂肪底線</div>
          <div class="kpi-value">15 g + 50 mg</div>
          <div class="kpi-note">指力前 45–60 分 · 脂肪 ≥ ${fatLo}–${fatHi} g</div>
        </div>
      </div>
      <p style="margin-top:0.75rem;font-size:0.84rem;color:var(--ink-secondary);">${cfg.note}</p>
    `;
  }
  document.getElementById('nutri-bw')?.addEventListener('input', updateNutritionCalc);
  nutriGoalSel.addEventListener('change', updateNutritionCalc);
  updateNutritionCalc();

  let activeSuppTier = 'all';
  const suppFilter = document.getElementById('supp-filter');
  const suppGrid = document.getElementById('supp-grid');

  function renderSupplements() {
    const tiers = [
      { id: 'all', label: `全部補劑 (${nut.supplements.length})` },
      { id: 'A', label: 'Tier A · 強實證' },
      { id: 'B', label: 'Tier B · 專項／矯正' },
      { id: 'C', label: 'Tier C · 迷思避雷' }
    ];
    suppFilter.innerHTML = tiers.map(t => `
      <button class="seg-btn" aria-pressed="${t.id === activeSuppTier}" data-tier="${t.id}">${t.label}</button>
    `).join('');
    suppFilter.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => { activeSuppTier = btn.dataset.tier; renderSupplements(); });
    });

    const filtered = nut.supplements.filter(s => activeSuppTier === 'all' || s.tier === activeSuppTier);
    const toneMap = { A: 'success', B: 'teal', C: 'warning' };
    suppGrid.innerHTML = filtered.map(s => `
      <article class="card stack-sm">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.4rem;">
          <h3 class="card-title">${s.name}</h3>
          <span class="tag tag-${toneMap[s.tier]}">${s.tierLabel}</span>
        </div>
        <p class="card-body"><strong>生理機制：</strong>${s.mechanism}</p>
        <p class="card-body"><strong>實證劑量與時機：</strong>${s.dose}</p>
        <p class="card-body"><strong>攀岩實戰定位：</strong>${s.climbingFit}</p>
        <div class="card-meta mono" style="padding-top:0.35rem;border-top:1px solid var(--border-subtle);">文獻依據：${s.ref}</div>
      </article>
    `).join('');
  }
  renderSupplements();

  /* ------------------------------------------------------------------------
     9. Recovery Section: Sleep, Modalities, Breathing Pacer
     ------------------------------------------------------------------------ */
  const rec = DATA.recovery;
  document.getElementById('rec-eyebrow').textContent = rec.eyebrow;
  document.getElementById('h-rec').textContent = rec.title;
  document.getElementById('rec-lead').textContent = rec.lead;

  document.getElementById('sleep-points-list').innerHTML = rec.sleepPoints.map(p => `<li>${p}</li>`).join('');
  document.getElementById('recovery-modalities-body').innerHTML = rec.modalities.map(m => `
    <tr>
      <td data-label="恢復手段">${m.method}</td>
      <td data-label="生理機制與實證結論">${m.mechanism}</td>
      <td data-label="什麼時候該用？">${m.whenUse}</td>
      <td data-label="什麼時候應避免？" style="${m.avoidDanger ? 'color:var(--status-danger);' : ''}">${m.whenAvoid}</td>
    </tr>
  `).join('');

  // Guided Parasympathetic Breathing Pacer
  let breathTimer = null;
  let breathRunning = false;
  const breathOrb = document.getElementById('breath-orb');
  const breathPhaseEl = document.getElementById('breath-phase');
  const breathToggleBtn = document.getElementById('breath-toggle');
  const breathModeSel = document.getElementById('breath-mode');

  const breathModes = {
    sigh: [
      { label: '第一口深吸', sec: 2, cls: 'inhale', tip: '用鼻子吸至約 80% 肺活量' },
      { label: '補吸一口氣', sec: 1, cls: 'inhale', tip: '再短吸一口氣撐開塌陷肺泡' },
      { label: '緩慢長吐氣', sec: 6, cls: 'exhale', tip: '嘴巴輕吐拉長吐氣，啟動迷走神經降心率' }
    ],
    box: [
      { label: '吸氣', sec: 4, cls: 'inhale', tip: '鼻吸 4 秒，肋骨橫向擴張' },
      { label: '閉氣', sec: 4, cls: 'inhale', tip: '溫和屏息 4 秒，肩膀放鬆' },
      { label: '吐氣', sec: 4, cls: 'exhale', tip: '平穩吐氣 4 秒' },
      { label: '空肺停頓', sec: 4, cls: 'exhale', tip: '輕鬆停 4 秒，準備下一輪' }
    ]
  };

  function stopBreathing() {
    breathRunning = false;
    if (breathTimer) clearInterval(breathTimer);
    breathTimer = null;
    breathOrb.className = 'breath-orb';
    breathOrb.textContent = '準備';
    breathPhaseEl.textContent = '按下開始，花 2 分鐘在練後或睡前把交感神經切換回修復模式。';
    breathToggleBtn.textContent = '開始引導';
  }
  function startBreathing() {
    const seq = breathModes[breathModeSel.value];
    let stepIdx = 0;
    let stepSec = seq[0].sec;
    breathRunning = true;
    breathToggleBtn.textContent = '停止引導';

    function tickUI() {
      const st = seq[stepIdx];
      breathOrb.className = 'breath-orb ' + st.cls;
      breathOrb.textContent = `${st.label} ${stepSec}s`;
      breathPhaseEl.innerHTML = `<strong>${st.label}（剩餘 ${stepSec} 秒）</strong> — ${st.tip}`;
    }
    tickUI();
    breathTimer = setInterval(() => {
      stepSec--;
      if (stepSec <= 0) {
        stepIdx = (stepIdx + 1) % seq.length;
        stepSec = seq[stepIdx].sec;
      }
      tickUI();
    }, 1000);
  }
  breathToggleBtn?.addEventListener('click', () => (breathRunning ? stopBreathing() : startBreathing()));
  breathModeSel?.addEventListener('change', () => { if (breathRunning) { stopBreathing(); startBreathing(); } });

  /* ------------------------------------------------------------------------
     10. Climbing Section: Disciplines, Grips, Tactics, Universal Grade Norms
     ------------------------------------------------------------------------ */
  const clm = DATA.climbing;
  document.getElementById('climb-eyebrow').textContent = clm.eyebrow;
  document.getElementById('h-climb').textContent = clm.title;
  document.getElementById('climb-lead').textContent = clm.lead;

  document.getElementById('disciplines-body').innerHTML = clm.disciplines.map(d => `
    <tr>
      <td data-label="比較維度">${d.dim}</td>
      <td data-label="抱石 (Bouldering)">${d.boulder}</td>
      <td data-label="先鋒難度 (Lead)">${d.lead}</td>
      <td data-label="速度攀登 (Speed 15m)">${d.speed}</td>
    </tr>
  `).join('');

  document.getElementById('grip-grid').innerHTML = clm.grips.map(g => `
    <article class="card stack-sm">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.4rem;">
        <h3 class="card-title">${g.name}</h3>
        <span class="tag tag-${g.stressTone}">${g.stressLabel}</span>
      </div>
      <div class="mono" style="font-size:0.78rem;color:var(--ink-muted);">PIP 屈曲角度實測：${g.pipAngle}</div>
      <div>
        <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:0.25rem;color:var(--ink-muted);">
          <span>A2 / A4 滑車相對剪力負荷</span>
          <span class="mono">${g.pulleyStress}%</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${g.pulleyStress}%;background:var(--status-${g.stressTone === 'teal' ? 'success' : g.stressTone});"></div>
        </div>
      </div>
      <p class="card-body"><strong>力學機制：</strong>${g.mechanics}</p>
      <p class="card-body"><strong>適用情境：</strong>${g.bestFor}</p>
      <p class="card-body" style="color:var(--ink-muted);"><strong>風險提醒：</strong>${g.caution}</p>
    </article>
  `).join('');

  document.getElementById('tactics-grid').innerHTML = clm.tacticsCards.map(c => `
    <article class="card stack-sm">
      <span class="tag tag-${c.tone}">${c.tag}</span>
      <h3 class="card-title">${c.title}</h3>
      <ul class="card-list">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
    </article>
  `).join('');

  document.getElementById('norms-body').innerHTML = clm.gradeNorms.map(n => `
    <tr>
      <td data-label="攀登程度區間">${n.level}</td>
      <td data-label="20mm 10s 指力總負荷" class="mono">${n.finger20}</td>
      <td data-label="負重引體 1RM" class="mono">${n.pullup}</td>
      <td data-label="下肢最大肌力" class="mono">${n.lower}</td>
      <td data-label="優先訓練重點">${n.priority}</td>
    </tr>
  `).join('');

  document.getElementById('speed-highlights-grid').innerHTML = clm.speedHighlights.map(h => `
    <div class="card-subtle stack-sm">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.4rem;align-items:center;">
        <span class="tag tag-primary">${h.tag}</span>
        <span class="mono" style="font-size:0.76rem;color:var(--accent-secondary);font-weight:700;">${h.stat}</span>
      </div>
      <p class="card-body">${h.desc}</p>
    </div>
  `).join('');

  /* ------------------------------------------------------------------------
     10b. Deep-Dive Research Guides Section & Lightweight Markdown Reader
     ------------------------------------------------------------------------ */
  const gData = DATA.guides;
  document.getElementById('guides-eyebrow').textContent = gData.eyebrow;
  document.getElementById('h-guides').textContent = `${gData.title}（${gData.guides.length} 篇）`;
  document.getElementById('guides-lead').textContent = gData.lead;

  const guideModal = document.getElementById('guide-modal');
  const guideModalCat = document.getElementById('guide-modal-cat');
  const guideModalTitle = document.getElementById('guide-modal-title');
  const guideModalBody = document.getElementById('guide-modal-body');
  const guideRawLink = document.getElementById('guide-raw-link');

  function formatInlineMd(str) {
    return str
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/&lt;a id=&quot;([^&]+)&quot;&gt;&lt;\/a&gt;/g, '<span id="$1"></span>')
      .replace(/&lt;a id="([^"]+)"&gt;&lt;\/a&gt;/g, '<span id="$1"></span>')
      .replace(/&lt;br\s*\/?&gt;/gi, '<br>')
      .replace(/\[\[(\d+)\]\]\(#ref-\d+\)/g, '<sup>[$1]</sup>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>')
      .replace(/\[([^\]]+)\]\((#[^)]+)\)/g, '<span>$1</span>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\$([^$]+)\$/g, (_, expr) => {
        const clean = expr
          .replace(/\\text\{([^}]+)\}/g, '$1')
          .replace(/\\mathrm\{([^}]+)\}/g, '$1')
          .replace(/\\ge(q)?\b/g, '≥')
          .replace(/\\le(q)?\b/g, '≤')
          .replace(/\\pm\b/g, '±')
          .replace(/\\times\b/g, '×')
          .replace(/\\cdot\b/g, '·')
          .replace(/\\sim\b/g, '~')
          .replace(/\\approx\b/g, '≈')
          .replace(/\\rightarrow|\\to\b/g, '→')
          .replace(/\\mu\b/g, 'μ')
          .replace(/\\alpha\b/g, 'α')
          .replace(/\\beta\b/g, 'β')
          .replace(/\\Delta\b/g, 'Δ')
          .replace(/\\tau\b/g, 'τ')
          .replace(/\\eta_p\^2/g, 'ηp²')
          .replace(/\^\s*\{?\s*\\circ\s*\}?/g, '°')
          .replace(/\\circ\b/g, '°')
          .replace(/\\%/g, '%')
          .replace(/_\{?(\d+)\}?/g, (_, d) => d.replace(/\d/g, ch => '₀₁₂₃₄₅₆₇₈₉'[Number(ch)]))
          .replace(/\^\{?2\}?/g, '²');
        return `<span class="mono">${clean}</span>`;
      });
  }

  function renderMarkdownToHtml(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;
    let inList = null;

    function closeList() {
      if (inList) { out.push(`</${inList}>`); inList = null; }
    }

    while (i < lines.length) {
      const line = lines[i];

      // Fenced code / mermaid block
      if (line.trim().startsWith('```')) {
        closeList();
        const lang = line.trim().slice(3).trim();
        const block = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          block.push(lines[i]);
          i++;
        }
        i++;
        const label = lang === 'mermaid' ? '【流程圖結構摘要（於 GitHub 可見圖形化版本）】\n' : '';
        const escaped = block.join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        out.push(`<pre class="md-diagram-note">${label}${escaped}</pre>`);
        continue;
      }

      // Markdown table
      if (line.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        closeList();
        const splitRow = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
        const headers = splitRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(splitRow(lines[i]));
          i++;
        }
        out.push(`<div class="md-table-wrap"><table><thead><tr>${headers.map(h => `<th>${formatInlineMd(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${formatInlineMd(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
        continue;
      }

      // Horizontal rule
      if (/^\s*---+\s*$/.test(line)) {
        closeList();
        out.push('<hr>');
        i++;
        continue;
      }

      // Headings
      const hMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        closeList();
        const lvl = hMatch[1].length;
        out.push(`<h${lvl}>${formatInlineMd(hMatch[2])}</h${lvl}>`);
        i++;
        continue;
      }

      // Blockquote / GitHub Alert
      if (line.trim().startsWith('>')) {
        closeList();
        const qLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          qLines.push(lines[i].replace(/^\s*>\s?/, ''));
          i++;
        }
        const alertLabels = {
          IMPORTANT: '重點提醒', NOTE: '補充說明', TIP: '實戰技巧', WARNING: '注意事項', CAUTION: '安全警示'
        };
        const cleaned = qLines
          .map(l => {
            const m = l.match(/^\[!(IMPORTANT|NOTE|TIP|WARNING|CAUTION)\]\s*(.*)$/i);
            if (m) {
              const key = m[1].toUpperCase();
              return `<strong>【${alertLabels[key] || key}】</strong>${formatInlineMd(m[2])}`;
            }
            return formatInlineMd(l);
          })
          .join('<br>');
        out.push(`<blockquote>${cleaned}</blockquote>`);
        continue;
      }

      // Unordered list
      const ulMatch = line.match(/^\s*[-*]\s+(.*)$/);
      if (ulMatch) {
        if (inList !== 'ul') { closeList(); out.push('<ul>'); inList = 'ul'; }
        out.push(`<li>${formatInlineMd(ulMatch[1])}</li>`);
        i++;
        continue;
      }

      // Ordered list
      const olMatch = line.match(/^\s*\d+\.\s+(.*)$/);
      if (olMatch) {
        if (inList !== 'ol') { closeList(); out.push('<ol>'); inList = 'ol'; }
        out.push(`<li>${formatInlineMd(olMatch[1])}</li>`);
        i++;
        continue;
      }

      // Blank line
      if (!line.trim()) {
        closeList();
        i++;
        continue;
      }

      // Normal paragraph
      closeList();
      out.push(`<p>${formatInlineMd(line)}</p>`);
      i++;
    }
    closeList();
    return out.join('\n');
  }

  const guideContentCache = new Map();

  async function openGuideReader(guide) {
    guideModalCat.textContent = guide.category;
    guideModalTitle.textContent = guide.title;
    guideRawLink.href = guide.path;
    guideModalBody.innerHTML = '<p>正在載入專題全文…</p>';
    guideModal.classList.add('is-open');
    try {
      let mdText = guideContentCache.get(guide.id) || null;
      if (!mdText) {
        try {
          const jRes = await fetch(`data/guides/${encodeURIComponent(guide.id)}.json`);
          if (jRes.ok) {
            const payload = await jRes.json();
            if (payload && typeof payload.content === 'string') mdText = payload.content;
          }
        } catch (e) {}
      }
      if (!mdText) {
        const res = await fetch(guide.path);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        mdText = await res.text();
      }
      guideContentCache.set(guide.id, mdText);
      guideModalBody.innerHTML = renderMarkdownToHtml(mdText);
      guideModalBody.scrollTop = 0;
    } catch (err) {
      guideModalBody.innerHTML = `<p style="color:var(--status-danger);">載入全文失敗（${err.message}），請直接前往 GitHub 檢視 <code>${guide.path}</code>。</p>`;
    }
  }

  function closeGuideReader() {
    guideModal?.classList.remove('is-open');
  }
  document.getElementById('close-guide')?.addEventListener('click', closeGuideReader);
  guideModal?.addEventListener('click', e => { if (e.target === guideModal) closeGuideReader(); });

  const guidesGrid = document.getElementById('guides-grid');
  const guideFilter = document.getElementById('guide-filter');
  let activeGuideGroup = 'all';

  function renderGuideFilters() {
    if (!guideFilter || !Array.isArray(gData.groups)) return;
    guideFilter.innerHTML = gData.groups.map(grp => {
      const cnt = grp.id === 'all'
        ? gData.guides.length
        : gData.guides.filter(g => g.group === grp.id).length;
      return `<button class="seg-btn ${activeGuideGroup === grp.id ? 'is-active' : ''}" data-ggrp="${grp.id}">${grp.label} (${cnt})</button>`;
    }).join('');
  }

  function renderGuidesGrid() {
    const list = gData.guides
      .map((g, idx) => ({ g, idx }))
      .filter(({ g }) => activeGuideGroup === 'all' || g.group === activeGuideGroup);
    guidesGrid.innerHTML = list.map(({ g, idx }) => `
      <article class="card card-interactive stack-sm" data-guide-idx="${idx}" tabindex="0" role="button" style="display:flex;flex-direction:column;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.4rem;">
          <span class="tag tag-${g.tone}">${g.category}</span>
          ${g.paperCount > 0 ? `<span class="mono card-meta">${g.paperCount} 篇文獻</span>` : '<span class="mono card-meta">實務評估指南</span>'}
        </div>
        <h3 class="card-title">${g.title}</h3>
        <p class="card-body">${g.summary}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.2rem;">
          ${g.highlights.map(h => `<span class="tag">${h}</span>`).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.45rem;padding-top:0.65rem;border-top:1px solid var(--border-subtle);margin-top:auto;">
          <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g.path}</span>
          <span style="font-size:0.82rem;font-weight:700;color:var(--accent-primary);white-space:nowrap;">閱讀全文 →</span>
        </div>
      </article>
    `).join('');
  }

  guideFilter?.addEventListener('click', e => {
    const btn = e.target.closest('[data-ggrp]');
    if (!btn) return;
    activeGuideGroup = btn.dataset.ggrp;
    renderGuideFilters();
    renderGuidesGrid();
  });
  renderGuideFilters();
  renderGuidesGrid();

  guidesGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-guide-idx]');
    if (card) openGuideReader(gData.guides[Number(card.dataset.guideIdx)]);
  });
  guidesGrid.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-guide-idx]');
      if (card) { e.preventDefault(); openGuideReader(gData.guides[Number(card.dataset.guideIdx)]); }
    }
  });

  /* ------------------------------------------------------------------------
     11. Research Library (Dynamic from data/papers.json)
     ------------------------------------------------------------------------ */
  const pap = DATA.papers;
  document.getElementById('papers-eyebrow').textContent = pap.eyebrow;
  document.getElementById('h-papers').textContent = `${pap.title}（${pap.papers.length} 篇）`;
  document.getElementById('papers-lead').textContent = pap.lead;

  let activePaperCat = 'all';
  const paperFilter = document.getElementById('paper-filter');
  const paperSearch = document.getElementById('paper-search');
  const paperList = document.getElementById('paper-list');
  const paperCount = document.getElementById('paper-count');
  const catLabelMap = Object.fromEntries(pap.categories.map(c => [c.id, c.label]));

  function renderPaperFilters() {
    paperFilter.innerHTML = pap.categories.map(c => `
      <button class="seg-btn" aria-pressed="${c.id === activePaperCat}" data-cat="${c.id}">
        ${c.id === 'all' ? `${c.label} (${pap.papers.length})` : c.label}
      </button>
    `).join('');
    paperFilter.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activePaperCat = btn.dataset.cat;
        renderPaperFilters();
        renderPapers();
      });
    });
  }

  function renderPapers() {
    const q = (paperSearch?.value || '').trim().toLowerCase();
    const filtered = pap.papers.filter(p => {
      const catOk = activePaperCat === 'all' || p.category === activePaperCat;
      if (!catOk) return false;
      if (!q) return true;
      return (p.title + ' ' + p.journal + ' ' + p.takeaway + ' ' + p.year).toLowerCase().includes(q);
    });

    paperCount.textContent = `顯示 ${filtered.length} / ${pap.papers.length} 篇文獻`;
    if (filtered.length === 0) {
      paperList.innerHTML = `<div class="card-subtle" style="text-align:center;color:var(--ink-muted);">找不到符合「${q}」的論文，請嘗試其他關鍵字（如：肌酸、滑車、臨界力、睡眠、冰浴）。</div>`;
      return;
    }

    paperList.innerHTML = filtered.map(p => `
      <article class="paper-card">
        <div class="paper-head">
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" style="font-weight:700;font-size:0.93rem;">
            [${String(p.id).padStart(2, '0')}] ${p.title} ↗
          </a>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem;">
            <span class="tag">${catLabelMap[p.category] || p.category}</span>
            <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${p.journal}</span>
          </div>
        </div>
        <p style="font-size:0.84rem;color:var(--ink-secondary);line-height:1.6;">${p.takeaway}</p>
      </article>
    `).join('');
  }
  renderPaperFilters();
  renderPapers();
  paperSearch?.addEventListener('input', renderPapers);

  /* ------------------------------------------------------------------------
     12. Global Instant Search Modal (Auto-indexed from all data/*.json)
     ------------------------------------------------------------------------ */
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const searchIndex = [
    ...DATA.manifest.pillars.map(p => ({
      title: p.title, snippet: p.desc, badge: '知識專區', section: p.id
    })),
    ...gData.guides.map(g => ({
      title: `深度專題：${g.title}`, snippet: g.summary, badge: '專題長文', section: 'guides',
      onSelect: () => openGuideReader(g)
    })),
    ...mnt.prehabRegions.map(r => ({
      title: `傷痛防護：${r.label}`, snippet: r.mechanism, badge: '保養防護', section: 'maintenance',
      onSelect: () => { activePrehab = r.id; renderPrehabMap(); }
    })),
    ...nut.supplements.map(s => ({
      title: `補劑實證：${s.name}`, snippet: `${s.dose} — ${s.climbingFit}`, badge: s.tierLabel, section: 'nutrition',
      onSelect: () => { activeSuppTier = s.tier; renderSupplements(); }
    })),
    ...clm.grips.map(g => ({
      title: `抓握力學：${g.name}`, snippet: `PIP ${g.pipAngle} — ${g.mechanics}`, badge: '攀岩知識', section: 'climbing'
    })),
    ...Object.entries(trn.goalTemplates).map(([k, t]) => ({
      title: `訓練課表範本：${t.name}`, snippet: t.principle, badge: '體能訓練', section: 'training',
      onSelect: () => { activeGoal = k; renderGoalTemplates(); }
    })),
    ...pap.papers.map(p => ({
      title: p.title, snippet: p.takeaway, badge: `論文 ${p.year}`, section: 'papers',
      onSelect: () => {
        activePaperCat = 'all';
        renderPaperFilters();
        paperSearch.value = p.title.split('·')[0].trim();
        renderPapers();
      }
    }))
  ];

  function openSearch() {
    searchModal.classList.add('is-open');
    searchInput.value = '';
    searchInput.focus();
    renderSearchResults('');
  }
  function closeSearch() {
    searchModal.classList.remove('is-open');
  }
  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter(item => (item.title + ' ' + item.snippet + ' ' + item.badge).toLowerCase().includes(q)).slice(0, 14)
      : searchIndex.slice(0, 8);

    if (matches.length === 0) {
      searchResults.innerHTML = `<div style="padding:1.5rem;text-align:center;color:var(--ink-muted);font-size:0.86rem;">沒有找到與「${query}」相符的內容。</div>`;
      return;
    }

    searchResults.innerHTML = matches.map((m, i) => `
      <button class="search-result-item" data-idx="${i}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;width:100%;">
          <span class="search-result-title">${m.title}</span>
          <span class="tag" style="flex-shrink:0;">${m.badge}</span>
        </div>
        <span class="search-result-snippet">${m.snippet.slice(0, 108)}${m.snippet.length > 108 ? '…' : ''}</span>
      </button>
    `).join('');

    searchResults.querySelectorAll('button').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const item = matches[idx];
        closeSearch();
        navigateTo(item.section);
        if (typeof item.onSelect === 'function') item.onSelect();
      });
    });
  }

  document.getElementById('open-search')?.addEventListener('click', openSearch);
  document.getElementById('close-search')?.addEventListener('click', closeSearch);
  searchModal?.addEventListener('click', e => { if (e.target === searchModal) closeSearch(); });
  searchInput?.addEventListener('input', e => renderSearchResults(e.target.value));
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); openSearch();
    } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault(); openSearch();
    } else if (e.key === 'Escape') {
      if (guideModal?.classList.contains('is-open')) closeGuideReader();
      else if (searchModal?.classList.contains('is-open')) closeSearch();
    }
  });
})();
