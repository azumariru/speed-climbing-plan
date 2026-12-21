/* ==========================================================================
   ClimbScience Lab — Interactive Application Engine
   ========================================================================== */

(function () {
  'use strict';

  const KNOWLEDGE = window.CLIMB_KNOWLEDGE;
  const TRAINING = window.CLIMB_TRAINING;

  /* ------------------------------------------------------------------------
     1. Theme Management (Preserves `sc_theme` localStorage key)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById('theme-toggle');
  function updateThemeLabel() {
    const isDark = document.documentElement.classList.contains('dark');
    if (themeBtn) {
      themeBtn.textContent = isDark ? '淺色模式' : '深色模式';
      themeBtn.setAttribute('aria-pressed', String(isDark));
    }
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('sc_theme', isDark ? 'dark' : 'light'); } catch (e) {}
      updateThemeLabel();
    });
  }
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

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => navigateTo(tab.dataset.section));
  });

  document.addEventListener('click', e => {
    const jumpEl = e.target.closest('[data-jump]');
    if (jumpEl) {
      navigateTo(jumpEl.dataset.jump);
    }
  });

  window.addEventListener('hashchange', () => {
    const id = location.hash.replace('#', '');
    if (validSections.has(id)) navigateTo(id, false);
  });

  const initHash = location.hash.replace('#', '');
  if (validSections.has(initHash)) {
    navigateTo(initHash, false);
  }

  /* ------------------------------------------------------------------------
     3. Overview 6-Pillar Atlas Rendering
     ------------------------------------------------------------------------ */
  const atlasEl = document.getElementById('pillar-atlas');
  if (atlasEl) {
    atlasEl.innerHTML = KNOWLEDGE.pillars.map(p => `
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
        if (card) {
          e.preventDefault();
          navigateTo(card.dataset.jump);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Science Section: F-V-P & 1RM Power Zone Calculator
     ------------------------------------------------------------------------ */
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
      notes.push(`<strong>上肢引體分析</strong>：你自重拉引佔 1RM 達 <strong>${bwPctOf1RM.toFixed(1)}%</strong>（國際級峰值功率約在 <strong>59.7% 1RM</strong>）。優先用 3–5 RM 大重量拉高最大力 F0；當外掛推至約 <strong>+${targetAdd.toFixed(0)} kg</strong> 時，你的體重就剛好落入黃金爆發區！`);
    } else {
      notes.push(`<strong>上肢引體分析</strong>：你自重已低於 <strong>${bwPctOf1RM.toFixed(1)}% 1RM</strong>，最大拉引地基極佳！可加入 <strong>5RM 負重引體＋爆發拍高（PAPE）</strong> 與低負重高速拉引（V0）把力量轉成極速。`);
    }

    if (squatRatio > 0 && squatRatio < 1.35) {
      notes.push(`<strong>下肢力量分析</strong>：推估下肢最大肌力為 <strong>${squatRatio.toFixed(2)}× BW</strong>，低於國家級基準（1.40×）與國際級（1.60×），下肢最大肌力是最快見效的提速／動態起跳槓桿！`);
    } else if (squatRatio >= 1.35) {
      notes.push(`<strong>下肢力量分析</strong>：推估下肢達 <strong>${squatRatio.toFixed(2)}× BW</strong>，具備良好力量門檻，建議搭配 <strong>CMJ / SJ 靜蹲跳與 Pogo 增強式跳躍</strong> 轉換發力率（RFD）。`);
    }
    verdictEl.innerHTML = notes.join('<br style="margin-bottom:0.4rem;">');
  }

  ['fvp-bw', 'fvp-pull', 'fvp-squat5'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateFvpCalculator);
  });
  updateFvpCalculator();

  /* ------------------------------------------------------------------------
     5. Training Section: Goal-Based Weekly Template Builder
     ------------------------------------------------------------------------ */
  let activeGoal = 'speed';
  const goalSelector = document.getElementById('goal-selector');
  const goalMeta = document.getElementById('goal-meta');
  const goalGrid = document.getElementById('goal-grid');

  function renderGoalTemplates() {
    if (!goalSelector || !goalGrid) return;
    const keys = Object.keys(TRAINING.goalTemplates);
    const labels = {
      speed: '速度攀登（週 5 練）',
      boulder: '抱石力量突破（週 4 練）',
      lead: '先鋒臨界力耐力（週 4–5 練）',
      busy: '上班族 3 天效率版'
    };

    goalSelector.innerHTML = keys.map(k => `
      <button class="seg-btn seg-btn-teal" aria-pressed="${k === activeGoal}" data-goal="${k}">${labels[k]}</button>
    `).join('');

    goalSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGoal = btn.dataset.goal;
        renderGoalTemplates();
      });
    });

    const tpl = TRAINING.goalTemplates[activeGoal];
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

  /* ------------------------------------------------------------------------
     6. Training Section: Preserved Personal 8-Week Schedule (W1–W8)
     ------------------------------------------------------------------------ */
  let currentWeek = 1;
  const weekSelector = document.getElementById('week-selector');
  const weekBadge = document.getElementById('week-badge');
  const weekSummary = document.getElementById('week-summary');
  const scheduleGrid = document.getElementById('schedule-grid');

  function renderPersonalWeeks() {
    if (!weekSelector || !scheduleGrid) return;
    weekSelector.innerHTML = TRAINING.personalWeeks.map(w => `
      <button class="seg-btn" aria-pressed="${w.id === currentWeek}" data-week="${w.id}">
        ${(w.id === 4 || w.id === 8) ? `W${w.id} 減量` : `W${w.id}`}
      </button>
    `).join('');

    weekSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentWeek = Number(btn.dataset.week);
        renderPersonalWeeks();
      });
    });

    const w = TRAINING.personalWeeks.find(x => x.id === currentWeek);
    weekBadge.textContent = w.tag;
    weekSummary.textContent = w.summary;

    const days = [
      {
        day: '週一（固定）', title: '動態抱石', time: '60–75 分',
        items: [
          '專挑大點動態、跑酷協調、單手定位路線（對應未來 One-Arm）。',
          '避免狂摳極小邊緣把手指榨乾（留恢復給週三指力）。',
          '避免高處硬摔震傷腰椎／SIJ。'
        ]
      },
      {
        day: '週二（固定）', title: 'Zone 2 有氧 ＋ 活動度／SIJ 專課', time: '55 分',
        items: [
          '輕鬆有氧 30–40 分鐘（能講話心率，促進血液循環排疲勞）。',
          '20 分鐘專屬活動度：腳踝背屈推膝、高跪姿弓箭步夾臀伸展、仰臥直腿上抬、夾磚臀橋停 5 秒。'
        ]
      },
      {
        day: '週三', title: '指力 Day 1 ＋ Tomoa Skip 拆解', time: '65 分',
        items: [
          '熱身 10 分（指力板輕拉＋踝背屈推膝）。',
          `<strong>【先練指力】</strong>${w.wedFinger}`,
          `<strong>【Tomoa Skip】</strong>${w.wedTomoa}`
        ]
      },
      {
        day: '週四', title: '重訓 Day 1：純下肢肌力＋SIJ 穩定', time: '55 分',
        items: [
          'DMA 10 分鐘啟動（滾筒→踝／高跪姿夾臀伸展→夾磚臀橋＋鳥狗）。',
          w.thuTrap,
          w.thuSplit,
          w.thuHip,
          '收尾：Pallof Press 抗旋轉推舉 3 組 × 10 下/邊（不碰引體）。'
        ]
      },
      {
        day: '週五', title: '指力 Day 2 ＋ 純上肢拉引＋肩防護', time: '60 分',
        items: [
          '肩胛與手指熱身 8 分（彈力帶外旋、肩胛引體）。',
          `<strong>【指力】</strong>${w.friFinger}`,
          w.friPull,
          '胸靠式划船 3 組 × 8 下（快拉，零下背壓力）。',
          '防護：肩部 I/Y/T 2×10 ＋ 指力伸肌橡皮筋 3×20 ＋ 側棒式 3×30s/邊。'
        ]
      },
      {
        day: '週六（固定）', title: '完全休息', time: '全休',
        items: [
          '徹底放空、睡飽吃夠，讓週四下肢＋週五上肢／指力完整超補償。',
          '可輕鬆散步或做 5 分鐘腳踝伸展。'
        ]
      },
      {
        day: '週日', title: 'Tomoa Skip 打磨 ＋ 體能與下肢彈性', time: '55 分（累可休）',
        items: [
          'DMA 10 分鐘啟動。',
          'Tomoa Skip 技術打磨 8–10 趟（只爬到 H5，重點聽模擬蜂鳴器反應）。',
          `<strong>【下肢彈性】</strong>${w.sunPlyo}`,
          '若當週工作很累或 CMJ 掉 > 5%，這天直接改全休！'
        ]
      }
    ];

    scheduleGrid.innerHTML = days.map(d => `
      <div class="card-subtle stack-sm">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <span class="tag">${d.day}</span>
          <span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">${d.time}</span>
        </div>
        <h4 class="card-title" style="font-size:0.95rem;">${d.title}</h4>
        <ul class="card-list">
          ${d.items.map(i => `<li>${i}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }
  renderPersonalWeeks();

  /* ------------------------------------------------------------------------
     7. 7-Item Testing Tracker (Preserves `speed_climbing_8w_tests_v1`)
     ------------------------------------------------------------------------ */
  const TEST_STORAGE_KEY = 'speed_climbing_8w_tests_v1';
  let savedTests = {};
  try { savedTests = JSON.parse(localStorage.getItem(TEST_STORAGE_KEY) || '{}'); } catch (e) {}

  function getLatestVal(key) {
    for (const wk of ['w8', 'w4', 'w1']) {
      const v = parseFloat(savedTests[`${key}_${wk}`]);
      if (!isNaN(v)) return v;
    }
    return NaN;
  }

  function updateTestCalculators() {
    const cmj = getLatestVal('cmj');
    const sj = getLatestVal('sj');
    const eurEl = document.getElementById('calc-eur');
    const eurTip = document.getElementById('calc-eur-tip');
    if (eurEl && eurTip) {
      if (!isNaN(cmj) && !isNaN(sj) && sj > 0) {
        const eur = (cmj / sj).toFixed(2);
        eurEl.textContent = eur;
        if (eur < 1.10) eurTip.textContent = '偏向缺彈性 → 後期多加 Pogo 與增強式跳躍';
        else if (eur > 1.20) eurTip.textContent = '偏向缺純肌力 → 優先衝高六角槓與分腿蹲力量';
        else eurTip.textContent = '黃金平衡區間 (1.10–1.20)！肌力與彈性同步推進';
      } else {
        eurEl.textContent = '待輸入 CMJ / SJ';
        eurTip.textContent = '< 1.10 缺彈性 · > 1.20 缺肌力';
      }
    }

    const trap5 = getLatestVal('trap5');
    const trapEl = document.getElementById('calc-trap');
    if (trapEl) {
      if (!isNaN(trap5) && trap5 > 0) {
        const est1rm = trap5 * (1 + 5 / 30);
        const ratio = (est1rm / 60).toFixed(2);
        trapEl.textContent = `~${est1rm.toFixed(1)} kg (${ratio}× BW)`;
      } else {
        trapEl.textContent = '待輸入 5RM';
      }
    }

    const al = getLatestVal('ankle_l');
    const ar = getLatestVal('ankle_r');
    const ankleEl = document.getElementById('calc-ankle');
    if (ankleEl) {
      if (!isNaN(al) && !isNaN(ar)) {
        const diff = Math.abs(al - ar).toFixed(1);
        ankleEl.textContent = `差 ${diff} cm（左 ${al} / 右 ${ar}）`;
      } else {
        ankleEl.textContent = '待輸入左右 cm';
      }
    }
  }

  function renderTestTable() {
    const tbody = document.getElementById('test-rows');
    if (!tbody) return;
    tbody.innerHTML = TRAINING.testDefs.map(t => `
      <tr>
        <td>${t.name}</td>
        ${['w1', 'w4', 'w8'].map(wk => `
          <td>
            <input type="number" step="any" data-field="${t.key}_${wk}" value="${savedTests[`${t.key}_${wk}`] ?? ''}" placeholder="—" class="input input-sm mono" style="max-width:92px;" />
          </td>
        `).join('')}
        <td style="font-size:0.8rem;color:var(--ink-muted);">${t.goal}</td>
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
    try { localStorage.removeItem(TEST_STORAGE_KEY); } catch (e) {}
    renderTestTable();
  });
  renderTestTable();

  /* ------------------------------------------------------------------------
     8. 2-Min Fatigue Monitor (sRPE × CMJ)
     ------------------------------------------------------------------------ */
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
      status = `<strong style="color:var(--status-danger)">紅燈（神經疲勞警告！CMJ 下降 ${diffPct.toFixed(1)}%）</strong>：今日建議直接將課表總量砍 30–40%，或改為純活動度與休息。`;
    } else if (diffPct >= 3) {
      status = `<strong style="color:var(--status-success)">綠燈巔峰（CMJ 提升 +${diffPct.toFixed(1)}%）</strong>：中樞神經極度新鮮，適合測驗或高品質衝刺！`;
    } else {
      status = `<strong style="color:var(--accent-secondary)">正常區間（CMJ 變化 ${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%）</strong>：可照原定課表穩定推進。`;
    }
    el.innerHTML = `今日單次負荷 <strong class="mono">sRPE = ${srpe} 分</strong>（菁英日均約 527 分）｜${status}`;
  }
  ['srpe-min', 'srpe-rpe', 'cmj-base', 'cmj-today'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateFatigueMonitor);
  });
  updateFatigueMonitor();

  /* ------------------------------------------------------------------------
     9. Maintenance Section: Interactive Prehab Body Map + Multi-Mode Timer
     ------------------------------------------------------------------------ */
  let activePrehab = 'pulley';
  const prehabSel = document.getElementById('prehab-selector');
  const prehabDetail = document.getElementById('prehab-detail');

  function renderPrehabMap() {
    if (!prehabSel || !prehabDetail) return;
    prehabSel.innerHTML = KNOWLEDGE.prehabRegions.map(r => `
      <button class="seg-btn" aria-pressed="${r.id === activePrehab}" data-region="${r.id}">${r.label}</button>
    `).join('');

    prehabSel.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activePrehab = btn.dataset.region;
        renderPrehabMap();
      });
    });

    const reg = KNOWLEDGE.prehabRegions.find(r => r.id === activePrehab);
    prehabDetail.innerHTML = `
      <div class="stack-md">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
          <h3 class="card-title" style="font-size:1.12rem;">${reg.label}</h3>
          <span class="tag tag-${reg.riskTone}">${reg.riskTag}</span>
        </div>
        <p class="card-body">${reg.mechanism}</p>
        <div class="callout callout-warn">
          <strong>臨床紅黃燈與負荷判別：</strong>
          <ul class="card-list">
            ${reg.signals.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 class="card-title" style="font-size:0.95rem;margin-bottom:0.4rem;">實證保養與強化 SOP</h4>
          <ul class="card-list">
            ${reg.protocols.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }
  renderPrehabMap();

  // Upgraded Multi-Mode Interval Timer
  let timerId = null;
  let timerRemain = 45;
  const timerDisplay = document.getElementById('timer-display');
  const timerLabel = document.getElementById('timer-mode-label');

  function renderTimer() {
    if (!timerDisplay) return;
    const m = String(Math.floor(timerRemain / 60)).padStart(2, '0');
    const s = String(timerRemain % 60).padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer(sec, label) {
    stopTimer();
    timerRemain = sec;
    if (timerLabel) timerLabel.textContent = label || `${sec} 秒倒數`;
    renderTimer();
    timerId = setInterval(() => {
      timerRemain--;
      renderTimer();
      if (timerRemain <= 0) {
        stopTimer();
        if (timerDisplay) timerDisplay.textContent = '完成!';
      }
    }, 1000);
  }

  document.querySelectorAll('[data-timer-sec]').forEach(btn => {
    btn.addEventListener('click', () => {
      startTimer(Number(btn.dataset.timerSec), btn.dataset.timerLabel);
    });
  });
  document.getElementById('timer-stop')?.addEventListener('click', () => {
    stopTimer();
    if (timerLabel) timerLabel.textContent = '已暫停';
  });

  // Daily mobility checklist persistence (resets automatically next calendar day)
  const MOBILITY_KEY = 'sc_mobility_daily_v1';
  const todayKey = new Date().toISOString().slice(0, 10);
  let mobState = { date: todayKey, checks: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(MOBILITY_KEY) || '{}');
    if (raw.date === todayKey && raw.checks) mobState = raw;
  } catch (e) {}

  document.querySelectorAll('.mobility-check').forEach(cb => {
    cb.checked = Boolean(mobState.checks[cb.dataset.mobId]);
    cb.addEventListener('change', () => {
      mobState.checks[cb.dataset.mobId] = cb.checked;
      mobState.date = todayKey;
      try { localStorage.setItem(MOBILITY_KEY, JSON.stringify(mobState)); } catch (e) {}
    });
  });

  /* ------------------------------------------------------------------------
     10. Nutrition Section: Calculator & Supplement Tier Matrix
     ------------------------------------------------------------------------ */
  function updateNutritionCalc() {
    const bw = parseFloat(document.getElementById('nutri-bw')?.value) || 60;
    const goal = document.getElementById('nutri-goal')?.value || 'recomp';
    const out = document.getElementById('nutri-output');
    if (!out || bw <= 0) return;

    const presets = {
      recomp: { pMin: 1.8, pMax: 2.2, cMin: 3.5, cMax: 5.0, note: '增肌減脂體態重組：維持高蛋白防肌肉流失，訓練前後集中碳水，絕不跌破能量可用性 30 kcal/kg FFM 紅線。' },
      speed: { pMin: 1.8, pMax: 2.1, cMin: 4.5, cMax: 6.0, note: '速度／爆發高強度期：確保肝醣與磷酸肌酸滿載，支援高 CNS 衝刺與重訓輸出。' },
      endurance: { pMin: 1.6, pMax: 1.9, cMin: 5.0, cMax: 7.0, note: '先鋒高量耐力期：提高碳水比例補充前臂與全身肝醣，搭配每日 β-丙胺酸抗酸化。' },
      rest: { pMin: 1.6, pMax: 2.0, cMin: 3.0, cMax: 4.0, note: '休息日／減量週：蛋白質維持不降以利組織修復，碳水略降即可。' }
    };
    const cfg = presets[goal] || presets.recomp;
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
  ['nutri-bw', 'nutri-goal'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updateNutritionCalc);
    document.getElementById(id)?.addEventListener('change', updateNutritionCalc);
  });
  updateNutritionCalc();

  let activeSuppTier = 'all';
  const suppFilter = document.getElementById('supp-filter');
  const suppGrid = document.getElementById('supp-grid');

  function renderSupplements() {
    if (!suppFilter || !suppGrid) return;
    const tiers = [
      { id: 'all', label: '全部補劑 (10)' },
      { id: 'A', label: 'Tier A · 強實證' },
      { id: 'B', label: 'Tier B · 專項／缺乏矯正' },
      { id: 'C', label: 'Tier C · 迷思與避雷' }
    ];

    suppFilter.innerHTML = tiers.map(t => `
      <button class="seg-btn" aria-pressed="${t.id === activeSuppTier}" data-tier="${t.id}">${t.label}</button>
    `).join('');

    suppFilter.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSuppTier = btn.dataset.tier;
        renderSupplements();
      });
    });

    const filtered = KNOWLEDGE.supplements.filter(s => activeSuppTier === 'all' || s.tier === activeSuppTier);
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
     11. Recovery Section: Interactive Parasympathetic Breathing Pacer
     ------------------------------------------------------------------------ */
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
    if (breathOrb) {
      breathOrb.className = 'breath-orb';
      breathOrb.textContent = '準備';
    }
    if (breathPhaseEl) breathPhaseEl.textContent = '按下開始，花 2 分鐘在練後或睡前把交感神經切換回修復模式。';
    if (breathToggleBtn) breathToggleBtn.textContent = '開始引導';
  }

  function startBreathing() {
    const modeKey = breathModeSel?.value || 'sigh';
    const seq = breathModes[modeKey];
    let stepIdx = 0;
    let stepSec = seq[0].sec;
    breathRunning = true;
    if (breathToggleBtn) breathToggleBtn.textContent = '停止引導';

    function tickUI() {
      const st = seq[stepIdx];
      if (breathOrb) {
        breathOrb.className = 'breath-orb ' + st.cls;
        breathOrb.textContent = `${st.label} ${stepSec}s`;
      }
      if (breathPhaseEl) {
        breathPhaseEl.innerHTML = `<strong>${st.label}（剩餘 ${stepSec} 秒）</strong> — ${st.tip}`;
      }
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

  breathToggleBtn?.addEventListener('click', () => {
    if (breathRunning) stopBreathing();
    else startBreathing();
  });
  breathModeSel?.addEventListener('change', () => {
    if (breathRunning) {
      stopBreathing();
      startBreathing();
    }
  });

  /* ------------------------------------------------------------------------
     12. Climbing Section: Grip Biomechanics & Benchmark Bars
     ------------------------------------------------------------------------ */
  const gripGrid = document.getElementById('grip-grid');
  if (gripGrid) {
    gripGrid.innerHTML = KNOWLEDGE.grips.map(g => `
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
  }

  const benchBarsEl = document.getElementById('benchmark-bars');
  if (benchBarsEl) {
    benchBarsEl.innerHTML = TRAINING.benchmarks.map(b => {
      const pct = v => Math.max(4, Math.min(100, ((v - b.min) / (b.max - b.min)) * 100)).toFixed(1);
      return `
        <div class="stack-sm" style="padding-bottom:1rem;border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.4rem;">
            <strong style="font-size:0.9rem;">${b.label}</strong>
            <span style="font-size:0.78rem;color:var(--ink-muted);">${b.note}</span>
          </div>
          <div class="bench-row">
            <span style="color:var(--ink-muted);">你</span>
            <div class="bar-track"><div class="bar-fill" style="width:${pct(b.you)}%;background:var(--viz-1);"></div></div>
            <span class="mono" style="text-align:right;font-weight:700;">${b.you}${b.unit}</span>
          </div>
          <div class="bench-row">
            <span style="color:var(--ink-muted);">國家級</span>
            <div class="bar-track"><div class="bar-fill" style="width:${pct(b.nat)}%;background:var(--viz-2);"></div></div>
            <span class="mono" style="text-align:right;">${b.nat}${b.unit}</span>
          </div>
          <div class="bench-row">
            <span style="color:var(--ink-muted);">國際級</span>
            <div class="bar-track"><div class="bar-fill" style="width:${pct(b.intl)}%;background:var(--viz-3);"></div></div>
            <span class="mono" style="text-align:right;">${b.intl}${b.unit}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     13. Research Library (28 Verified Papers with Category & Keyword Filter)
     ------------------------------------------------------------------------ */
  let activePaperCat = 'all';
  const paperFilter = document.getElementById('paper-filter');
  const paperSearch = document.getElementById('paper-search');
  const paperList = document.getElementById('paper-list');
  const paperCount = document.getElementById('paper-count');

  const paperCats = [
    { id: 'all', label: '全部 (28)' },
    { id: 'speed', label: '速度與生物力學' },
    { id: 'science', label: '運動科學' },
    { id: 'training', label: '訓練與指力' },
    { id: 'maintenance', label: '保養與防護' },
    { id: 'nutrition', label: '營養與補劑' },
    { id: 'recovery', label: '恢復與睡眠' },
    { id: 'climbing', label: '抓握與專項' }
  ];

  function renderPaperFilters() {
    if (!paperFilter) return;
    paperFilter.innerHTML = paperCats.map(c => `
      <button class="seg-btn" aria-pressed="${c.id === activePaperCat}" data-cat="${c.id}">${c.label}</button>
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
    if (!paperList) return;
    const q = (paperSearch?.value || '').trim().toLowerCase();
    const filtered = KNOWLEDGE.papers.filter(p => {
      const catOk = activePaperCat === 'all' || p.category === activePaperCat;
      if (!catOk) return false;
      if (!q) return true;
      return (p.title + ' ' + p.journal + ' ' + p.takeaway + ' ' + p.year).toLowerCase().includes(q);
    });

    if (paperCount) paperCount.textContent = `顯示 ${filtered.length} / ${KNOWLEDGE.papers.length} 篇文獻`;

    if (filtered.length === 0) {
      paperList.innerHTML = `<div class="card-subtle" style="text-align:center;color:var(--ink-muted);">找不到符合「${q}」的論文，請嘗試其他關鍵字（例如：肌酸、CMJ、滑車、睡眠、冰浴）。</div>`;
      return;
    }

    const catLabelMap = Object.fromEntries(paperCats.map(c => [c.id, c.label]));
    paperList.innerHTML = filtered.map(p => `
      <article class="paper-card">
        <div class="paper-head">
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" style="font-weight:700;font-size:0.93rem;">
            [${String(p.id).padStart(2, '0')}] ${p.title} ↗
          </a>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <span class="tag">${catLabelMap[p.category] || p.category}</span>
            <span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">${p.journal}</span>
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
     14. Global Instant Search Modal (`/` or `Ctrl+K`)
     ------------------------------------------------------------------------ */
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const searchIndex = [
    ...KNOWLEDGE.pillars.map(p => ({
      title: p.title,
      snippet: p.desc,
      badge: '知識專區',
      section: p.id
    })),
    ...KNOWLEDGE.prehabRegions.map(r => ({
      title: `傷痛防護：${r.label}`,
      snippet: r.mechanism,
      badge: '保養與防護',
      section: 'maintenance',
      onSelect: () => { activePrehab = r.id; renderPrehabMap(); }
    })),
    ...KNOWLEDGE.supplements.map(s => ({
      title: `補劑實證：${s.name}`,
      snippet: `${s.dose} — ${s.climbingFit}`,
      badge: s.tierLabel,
      section: 'nutrition',
      onSelect: () => { activeSuppTier = s.tier; renderSupplements(); }
    })),
    ...KNOWLEDGE.grips.map(g => ({
      title: `抓握力學：${g.name}`,
      snippet: `PIP ${g.pipAngle} — ${g.mechanics}`,
      badge: '攀岩知識',
      section: 'climbing'
    })),
    ...Object.entries(TRAINING.goalTemplates).map(([k, t]) => ({
      title: `訓練課表範本：${t.name}`,
      snippet: t.principle,
      badge: '訓練安排',
      section: 'training',
      onSelect: () => { activeGoal = k; renderGoalTemplates(); }
    })),
    ...KNOWLEDGE.papers.map(p => ({
      title: p.title,
      snippet: p.takeaway,
      badge: `論文 ${p.year}`,
      section: 'papers',
      onSelect: () => {
        activePaperCat = 'all';
        renderPaperFilters();
        if (paperSearch) paperSearch.value = p.title.split('·')[0].trim();
        renderPapers();
      }
    }))
  ];

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('is-open');
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    renderSearchResults('');
  }

  function closeSearch() {
    searchModal?.classList.remove('is-open');
  }

  function renderSearchResults(query) {
    if (!searchResults) return;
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
        <span class="search-result-snippet">${m.snippet.slice(0, 110)}${m.snippet.length > 110 ? '…' : ''}</span>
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
  searchModal?.addEventListener('click', e => {
    if (e.target === searchModal) closeSearch();
  });
  searchInput?.addEventListener('input', e => renderSearchResults(e.target.value));

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && searchModal?.classList.contains('is-open')) {
      closeSearch();
    }
  });
})();
