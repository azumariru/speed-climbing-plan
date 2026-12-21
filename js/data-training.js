/* ==========================================================================
   ClimbScience Lab — Training Templates & Personal 8-Week Speed Plan Data
   Preserves all personal diagnostics, SIJ-safe progression, and benchmarks.
   ========================================================================== */

window.CLIMB_TRAINING = {
  /* --- 4 Goal-Based Weekly Microcycle Templates (Generalizable Climbing Coaching) --- */
  goalTemplates: {
    speed: {
      name: '速度攀登爆發與技術型（週 5 練）',
      badge: 'ATP-PCr ＋ 下肢 RFD ＋ 動作自動化',
      principle: '核心原則：高低 CNS 日交替！技術衝刺永遠排在神經最新鮮的課前，組間嚴守 3–5 分鐘完全回補 PCr，避免在酸化疲勞下練出變形動作。',
      days: [
        { day: '週一', focus: '動態協調抱石', detail: '60–75 分：大點動態、跑酷協調、單手定位，避開榨乾手指的極小邊緣與高處硬摔。', load: '中 CNS' },
        { day: '週二', focus: 'Zone 2 有氧 ＋ 活動度專課', detail: '55 分：輕鬆有氧 35 分加速微循環 ＋ 踝背屈／屈髖／膕繩肌／SIJ 穩定 20 分。', load: '低負荷恢復' },
        { day: '週三', focus: '最大指力 ＋ 速度分段拆解', detail: '65 分：20mm 半開放 Max Hang（85%×10s，休 3 分）＋ 起跑／中段模組單點打磨。', load: '高 CNS' },
        { day: '週四', focus: '下肢最大肌力 ＋ SIJ 穩定', detail: '55 分：高位六角槓硬舉 ＋ SIJ 友善分腿蹲 ＋ 臀推 ＋ 抗旋轉核心（Pallof Press）。', load: '高力量' },
        { day: '週五', focus: 'RFD 指力 ＋ 上肢拉引防護', detail: '60 分：3 秒快拉指力 ＋ 負重引體（3–5 下）＋ 胸靠划船 ＋ 肩 I/Y/T 與伸指拮抗。', load: '高力量' },
        { day: '週六', focus: '完全休息', detail: '全休超補償：睡足 8 小時、蛋白質達標，僅做輕鬆散步。', load: '全休' },
        { day: '週日', focus: '技術打磨 ＋ 下肢增強式彈性', detail: '55 分：聽蜂鳴器反應起跑 ＋ Pogo 跳／靜蹲跳 SJ；若疲勞或 CMJ 掉 >5% 直接改全休。', load: '中高 CNS' }
      ]
    },
    boulder: {
      name: '抱石最大力量與難度突破型（週 4 練）',
      badge: '極限抱石 ＋ 最大指力 ＋ 拮抗防護',
      principle: '核心原則：極限抱石（Limit Bouldering）與最大指力都極耗指屈肌腱與中樞神經，兩者之間必須間隔 ≥ 48 小時，並控制單次嘗試總手數重質不重量。',
      days: [
        { day: '週一', focus: '極限抱石（Limit Bouldering）', detail: '75 分：選 2–3 條比自己極限高 1–2 級的路線拆解單步，每嘗試必休 3–5 分；感覺品質下降即收工。', load: '高 CNS' },
        { day: '週二', focus: '上肢拉推重訓 ＋ 核心張力', detail: '60 分：負重引體 4×4–5、單臂啞鈴／胸靠划船、過頭推舉／雙槓撐體（拮抗平衡）、懸吊抬腿。', load: '中力量' },
        { day: '週三', focus: '主動恢復 ＋ 活動度', detail: '40 分：Zone 2 輕鬆騎車或快走 30 分 ＋ 髖關節外旋／胸椎伸展／前臂溫和放鬆。', load: '低負荷恢復' },
        { day: '週四', focus: '20mm 指力板 ＋ 體積技術爬', detail: '75 分：先做 20mm 半開放 Max Hang 5×10s（休 3 分），再做 40 分鐘 Flash 級別路線專練腳法與身體定位。', load: '高指力' },
        { day: '週五', focus: '完全休息', detail: '肌腱膠原蛋白重塑日（肌腱合成高峰在負荷後 24–36 小時），睡眠與蛋白優先。', load: '全休' },
        { day: '週六', focus: '動態協調 ／ 戶外衝刺', detail: '90 分：開放式專案完攀或現代大點動態協調，注重動作流暢與預覽讀線（Route Reading）。', load: '高專項' },
        { day: '週日', focus: '下肢彈性 ＋ 拮抗保養', detail: '45 分：分腿蹲、臀橋、肩外旋、腕屈伸離心（防肘痛）＋ 15 分伸展放鬆。', load: '低中保養' }
      ]
    },
    lead: {
      name: '先鋒難度與前臂臨界力耐力型（週 4–5 練）',
      badge: '臨界力 (CF) ＋ 有氧毛細血管 ＋ 力量耐力',
      principle: '核心原則：先鋒成績同時取決於「最大指力上限（讓每個點變成更低 %MVC）」與「前臂有氧氧化恢復力（在休息點快速回血）」。切忌天天爬到前臂爆泵。',
      days: [
        { day: '週一', focus: '指力最大力 ＋ 短抱石力量', detail: '65 分：維持高上限（20mm Max Hang 4×10s）＋ 30 分鐘高難度短步數抱石。', load: '高神經' },
        { day: '週二', focus: 'ARC 低強度前臂有氧（有氧毛細血管）', detail: '50 分：極簡單路線連續爬 2×15–20 分鐘（前臂保持微溫不爆泵，維持 <30% MVC），建立微血管密度。', load: '低強度有氧' },
        { day: '週三', focus: '全身功能性重訓 ＋ 核心', detail: '55 分：六角槓硬舉、分腿蹲、負重引體維持、肩穩定與軀幹抗伸展核心。', load: '中力量' },
        { day: '週四', focus: '完全休息', detail: '完整恢復日，補充足量碳水（4–6 g/kg）回補肝醣。', load: '全休' },
        { day: '週五', focus: '4×4 力量耐力 ／ 間歇懸吊（7:3 Repeaters）', detail: '70 分：模擬先鋒 1–3 分鐘酸化區間（如 7 秒掛／3 秒放 × 6 次，休 3 分 × 4 組，或 4×4 連爬），搭配 β-丙胺酸效益最佳。', load: '高代謝酸化' },
        { day: '週六', focus: '先鋒實戰 ／ 紅點與 On-Sight', detail: '90–120 分：專練讀線預覽、配速、尋找抖手點（Shake-out）與呼吸控制。', load: '高專項' },
        { day: '週日', focus: '輕鬆 Zone 2 ＋ 伸展放鬆', detail: '40 分：散步或慢跑 ＋ 上肢前臂／胸肌／髖部靜態與 PNF 伸展。', load: '主動恢復' }
      ]
    },
    busy: {
      name: '上班族高效率 3 天均衡打底（週 3 練）',
      badge: '最小有效劑量 (MED) · 零過勞穩步進步',
      principle: '核心原則：每週只要 3 次結構化高品質課表（每次 60–75 分），加上居家 10 分鐘活動度，就足以覆蓋 85% 以上的力量、指力與技術進步，且大幅降低肌腱過度使用傷害。',
      days: [
        { day: '週一', focus: '主課表 A：指力 ＋ 品質攀爬', detail: '70 分：熱身 12 分 → 20mm 半開放 4×10s（休 3 分）→ 40 分鐘專注腳法與動態技巧的抱石／先鋒。', load: '高專項' },
        { day: '週二', focus: '居家 10 分活動度 ＋ 散步', detail: '10 分鐘踝背屈、屈髖、膕繩肌 PNF 與臀橋，不需進健身房。', load: '微恢復' },
        { day: '週三', focus: '主課表 B：全身重訓 ＋ 傷痛防護', detail: '60 分：高位六角槓 4×6、分腿蹲 3×8/邊、負重引體 4×5、胸靠划船 3×8、肩外旋與抗旋轉核心。', load: '高力量' },
        { day: '週四', focus: 'Zone 2 有氧 30 分（選配）', detail: '輕鬆慢跑／腳踏車／快走，促進血液循環與副交感神經平衡。', load: '低負荷' },
        { day: '週五', focus: '完全休息', detail: '為週末主攀爬日儲備神經新鮮度與手指皮膚。', load: '全休' },
        { day: '週六', focus: '主課表 C：專案完攀 ／ 速度或抱石實戰', detail: '80 分：無負擔享受攀爬、挑戰個人目標路線，最後留 10 分鐘拮抗肌與緩和伸展。', load: '高專項' },
        { day: '週日', focus: '完全休息 ＋ 滾筒伸展', detail: '睡飽吃夠，為下週充電。', load: '全休' }
      ]
    }
  },

  /* --- Preserved Personal 8-Week Speed Climbing Schedule (W1–W8) --- */
  personalWeeks: [
    {
      id: 1, tag: 'W1 · 基線檢測＋適應期',
      summary: '本週核心：先完成下方「7 項自測」並填入 W1 基線！重量放輕鬆（留 3 下餘力），重點確認高位六角槓、SIJ 友善分腿蹲與指力板零疼痛。',
      wedFinger: '測 20mm 半開放（Half-Crimp）10 秒最大懸吊基線（充分熱身，不撐到力竭）。',
      wedTomoa: '做 10 趟 Tomoa Skip（休 2 分），錄影記錄基線成功率與離板→H5 秒數。',
      thuTrap: '高位六角槓硬舉：3 組 × 8 下（輕重量熟悉軌跡，測無痛基線，休 2.5 分）',
      thuSplit: 'B-Stance 蹲 或 前腳墊高 5–10cm 短步距分腿蹲：3 組 × 8 下/邊（輕啞鈴，確認 SIJ 0 痛）',
      thuHip: '槓鈴／機械臀推：3 組 × 10 下（頂峰停 1 秒夾緊屁股）',
      friFinger: '20mm 開放抓握（Open-Hand）3 組 × 10 秒（輕鬆適應，休 2 分）',
      friPull: '負重引體向上：3 組 × 5 下（約 +10 kg，休 2.5 分）',
      sunPlyo: 'Pogo 原地跳 3×15 ＋ 跳箱 3×4（走下來）＋ 低高度登階 3×6/邊 ＋ 死蟲 3×8/邊'
    },
    {
      id: 2, tag: 'W2 · 基礎累進 1（肌肥大打底）',
      summary: '本週核心：動作已熟悉，開始穩健累積下肢肌肥大與指力肌腱剛性；週三／週日專攻 Tomoa Skip 重心貼牆。',
      wedFinger: '20mm Half-Crimp Max Hang：4 組 × 10 秒（80% Max，休 2.5 分）。',
      wedTomoa: '先單練「左腳踩 H1 壓上（不跳）」× 4，再做完整 Tomoa Skip 8–10 趟（休 2 分）。',
      thuTrap: '高位六角槓硬舉：4 組 × 8 下（RPE 7–7.5，留 2–3 下餘力，休 2.5 分）',
      thuSplit: 'B-Stance 蹲 或 前腳墊高短步距分腿蹲：3 組 × 10 下/邊（RPE 7.5，休 2 分）',
      thuHip: '槓鈴／機械臀推：3 組 × 10 下（頂峰停 1 秒，休 2 分）',
      friFinger: '20mm Open-Hand：4 組 × 10 秒（80% Max，休 2 分）',
      friPull: '負重引體向上：4 組 × 5 下（約 +12 kg，休 2.5 分）',
      sunPlyo: 'Pogo 3×15 ＋ 跳箱 3×4 ＋ 低高度登階 3×6/邊 ＋ 死蟲 3×8/邊'
    },
    {
      id: 3, tag: 'W3 · 基礎累進 2（小幅加重）',
      summary: '本週核心：前 4 週負荷最高的一週，各主項較 W2 微加 2.5–5 kg，但嚴守「不圓背、SIJ ≤ 2/10」紅線。',
      wedFinger: '20mm Half-Crimp Max Hang：4 組 × 10 秒（83% Max，休 2.5 分）。',
      wedTomoa: '完整 Tomoa Skip 10 趟（休 2 分），錄影檢視右腳是否滑腳、重心有無外彈。',
      thuTrap: '高位六角槓硬舉：4 組 × 8 下（較 W2 +2.5–5 kg，RPE 7.5–8，休 2.5 分）',
      thuSplit: 'B-Stance 蹲 或 前腳墊高短步距分腿蹲：3 組 × 10 下/邊（微加重，休 2 分）',
      thuHip: '槓鈴／機械臀推：3 組 × 10 下（微加重，頂峰停 1 秒）',
      friFinger: '20mm Open-Hand：4 組 × 10 秒（83% Max，休 2 分）',
      friPull: '負重引體向上：4 組 × 5 下（約 +14 kg，休 2.5 分）',
      sunPlyo: 'Pogo 3×15 ＋ 跳箱 3×4 ＋ 低高度登階 3×6/邊 ＋ 死蟲 3×8/邊'
    },
    {
      id: 4, tag: 'W4 · 減量週 ＋ 期中檢測',
      summary: '減量恢復週！總組數砍 40% 讓神經與肌腱超補償，順便複測踝背屈、ASLR、六角槓 5RM、20mm 指力與 Tomoa 成功率。',
      wedFinger: '熱身 2 組後，複測 20mm Half-Crimp 10 秒最大懸吊！',
      wedTomoa: '減量至 5–6 趟高品質 Tomoa Skip（檢視流暢度）。',
      thuTrap: '高位六角槓硬舉：2 組 × 5 下（輕鬆維持）＋ 測無痛 5RM',
      thuSplit: 'B-Stance / 前腳墊高分腿蹲：2 組 × 6 下/邊（減量不累）',
      thuHip: '槓鈴／機械臀推：2 組 × 8 下（輕鬆啟動）',
      friFinger: '本週週五暫停指力板，讓手指徹底休息超補償！',
      friPull: '負重引體向上：2 組 × 3 下（輕鬆維持）',
      sunPlyo: '複測 CMJ / SJ ＋ 5 趟 Tomoa Skip 驗收期中進度（其餘輕鬆伸展）'
    },
    {
      id: 5, tag: 'W5 · 肌力啟動 1（加重＋導入 RFD 指力）',
      summary: '進入後 4 週！下肢轉最大肌力（5 下加重）、分腿蹲升級加重、週五指力轉為「3 秒快速發力 RFD」，Tomoa 開始記秒數提速。',
      wedFinger: '20mm Half-Crimp Max Hang：5 組 × 10 秒（85% 新 Max，休 3 分）。',
      wedTomoa: '完整 Tomoa Skip 10 趟（休 2.5 分），開始記錄離板→H5 秒數。',
      thuTrap: '高位六角槓硬舉：4 組 × 5 下（RPE 8，下放控制、離地全力快推，休 3 分）',
      thuSplit: '手扶深蹲架分腿蹲（對側拿重啞鈴）或 前腳墊高短步距分腿蹲加重：4 組 × 6–8 下/邊（RPE 8，休 2.5 分）',
      thuHip: '槓鈴／機械臀推：3 組 × 8 下（加重，頂峰停 1 秒）',
      friFinger: '【升級 RFD 快拉】20–25mm 條或 Loading Pin：0.5 秒內爆出 85–90% 力量拉 3 秒即放，5 組 × 3 次（休 2 分）',
      friPull: '負重引體向上：轉 5 組 × 3 下（約 +18 kg，第一瞬間全力快拉，休 3 分）',
      sunPlyo: 'Pogo 3×15 ＋ 【升級】靜蹲跳 SJ 4×4（蹲底停 1 秒全力跳）＋ 輕啞鈴登階 3×6/邊'
    },
    {
      id: 6, tag: 'W6 · 肌力啟動 2（穩健突破）',
      summary: '本週核心：六角槓與引體向上持續微幅加重，要求 Tomoa Skip 單次訓練達成連續 8/10 以上成功率。',
      wedFinger: '20mm Half-Crimp Max Hang：5 組 × 10 秒（85–87% Max，休 3 分）。',
      wedTomoa: '完整 Tomoa Skip 10 趟（休 2.5 分），目標 ≥ 8/10 無滑腳連貫。',
      thuTrap: '高位六角槓硬舉：4 組 × 5 下（較 W5 +2.5–5 kg，RPE 8–8.5，休 3 分）',
      thuSplit: '手扶架／前腳墊高分腿蹲（或低盒 15–20cm 保加利亞）：4 組 × 6–8 下/邊（RPE 8）',
      thuHip: '槓鈴／機械臀推：3 組 × 8 下（微加重）',
      friFinger: 'RFD 3 秒快速發力拉引：5 組 × 3 次（休 2 分）',
      friPull: '負重引體向上：5 組 × 3 下（約 +20 kg，休 3 分）',
      sunPlyo: 'Pogo 3×15 ＋ 靜蹲跳 SJ 4×4 ＋ 輕啞鈴登階 3×6/邊 ＋ 死蟲 3×8/邊'
    },
    {
      id: 7, tag: 'W7 · 肌力高峰週（8 週最重）',
      summary: '本週是這 2 個月強度最高峰！推完這週就進 W8 減量驗收。務必睡飽吃夠，SIJ 一有 3/10 警訊立刻降重。',
      wedFinger: '20mm Half-Crimp Max Hang：5 組 × 10 秒（88% Max，休 3 分）。',
      wedTomoa: '聽模擬蜂鳴器做 10 趟 Tomoa Skip（休 2.5 分），全力壓低離板→H5 時間。',
      thuTrap: '高位六角槓硬舉：4 組 × 5 下（本週期最重，嚴守背直與 SIJ ≤ 2/10，休 3 分）',
      thuSplit: '手扶架／前腳墊高分腿蹲：4 組 × 6 下/邊（RPE 8.5，休 2.5 分）',
      thuHip: '槓鈴／機械臀推：3 組 × 8 下（高強度穩推）',
      friFinger: 'RFD 3 秒快速發力拉引：5 組 × 3 次（追求最快啟動速度）',
      friPull: '負重引體向上：5 組 × 3 下（約 +21–22 kg，休 3 分）',
      sunPlyo: 'Pogo 3×15 ＋ 靜蹲跳 SJ 4×4（全力跳高）＋ 登階 3×6/邊'
    },
    {
      id: 8, tag: 'W8 · 減量週 ＋ 畢業總驗收！',
      summary: '驗收成果週！大幅減量 50% 讓體能浮出水面，完成全部 7 項畢業測試並填回自測表。達標即可正式進軍 15m 全段！',
      wedFinger: '熱身後測 20mm Half-Crimp 10 秒最大懸吊（目標較 W1 +5–8 kg）。',
      wedTomoa: '測 10 趟 Tomoa Skip 成功率與最佳離板→H5 秒數（目標 ≥ 8/10）。',
      thuTrap: '測高位六角槓無痛 5RM（目標 ≥ 75–80 kg）＋ 測分腿蹲 8RM（其餘不練）。',
      thuSplit: '僅做測試組，不做疲勞累積組。',
      thuHip: '輕鬆 2 組 × 8 下啟動即可。',
      friFinger: '不練指力，讓手指為下週全段開機做好準備。',
      friPull: '測負重引體向上新 3RM / 1RM（目標 +28–30 kg）。',
      sunPlyo: '測最終 CMJ / SJ（目標 +3–5 cm）＋ 靠牆踝背屈（目標 ≥ 10 cm）＋ ASLR！'
    }
  ],

  /* --- 7-Item Testing Definitions (localStorage compatible: speed_climbing_8w_tests_v1) --- */
  testDefs: [
    { key: 'ankle_l', name: '1a. 靠牆踝背屈 - 左腳 (cm)', goal: '≥ 10 cm，左右差 < 1.5 cm' },
    { key: 'ankle_r', name: '1b. 靠牆踝背屈 - 右腳 (cm)', goal: '≥ 10 cm，左右差 < 1.5 cm' },
    { key: 'aslr', name: '2. 主動直腿上抬 ASLR (度)', goal: '雙腳 ≥ 75–80°，腰不痠' },
    { key: 'cmj', name: '3a. CMJ 反向跳高度 (cm)', goal: '較 W1 提升 +3–5 cm' },
    { key: 'sj', name: '3b. SJ 靜蹲跳高度 (cm)', goal: '較 W1 提升 +3–5 cm' },
    { key: 'trap5', name: '4a. 高位六角槓 5RM (kg)', goal: '≥ 75–80 kg (推估 1RM ≥ 1.4× BW)' },
    { key: 'split8', name: '4b. SIJ 友善分腿蹲 8RM (總重 kg)', goal: '左右對稱、SIJ ≤ 1/10 穩健加重' },
    { key: 'pull1', name: '5. 負重引體 1RM 外掛重 (kg)', goal: '+28–30 kg (0.47–0.50× BW)' },
    { key: 'hang10', name: '6. 20mm 半開放 10s 外掛重 (kg)', goal: '較 W1 提升 +5–8 kg，無滑車痛' },
    { key: 'tomoa_rate', name: '7a. Tomoa Skip 成功率 (/10 趟)', goal: '≥ 8 / 10 (80%+)' },
    { key: 'tomoa_sec', name: '7b. Tomoa 離板→H5 秒數 (s)', goal: '較 W1 穩定縮短、不滑腳' }
  ],

  /* --- Personal vs National vs International Benchmarks --- */
  benchmarks: [
    { label: '臂展比 (Ape Index)', unit: '', max: 1.10, min: 0.95, you: 1.047, nat: 1.03, intl: 1.04, note: '天生優勢！高於世界盃男子均值' },
    { label: '負重引體向上 1RM (體重倍數)', unit: '× BW', max: 0.80, min: 0, you: 0.40, nat: 0.43, intl: 0.68, note: '已近國家級；長程目標推向 0.55–0.65×' },
    { label: '下肢最大肌力 (深蹲／六角槓等效)', unit: '× BW', max: 1.80, min: 0, you: 1.00, nat: 1.40, intl: 1.60, note: '目前最大短板！優先安全補上 1.4× 以上' },
    { label: '去脂體重比例 (LBM%)', unit: '%', max: 100, min: 75, you: 86.5, nat: 90.6, intl: 93.5, note: '採增肌減脂體態重組，嚴禁節食壓體重' }
  ]
};
