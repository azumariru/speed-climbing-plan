/* ==========================================================================
   ClimbScience Lab — Evidence-Based Knowledge & Literature Data Module
   28 Peer-Reviewed Papers + Supplements + Prehab Map + Grip Biomechanics
   ========================================================================== */

window.CLIMB_KNOWLEDGE = {
  /* --- 6 Core Knowledge Pillars for Overview Atlas --- */
  pillars: [
    {
      id: 'science',
      eyebrow: '01 · SPORTS SCIENCE',
      title: '運動科學核心原理',
      desc: '能量代謝三系統、F-V-P 力速功率曲線、PAPE 活化後增益、肌腱機械生物學，與看懂運動科學論文統計。',
      metrics: 'ATP-PCr 62.4% · F-V-P · RFD',
      action: '進入運動科學'
    },
    {
      id: 'training',
      eyebrow: '02 · PROGRAMMING',
      title: '體能訓練與週期安排',
      desc: '線性／波浪／板塊週期、高低 CNS 日編排、目標導向一週課表生成器，並完整整合你的 8 週打底實戰課表與 7 項自測。',
      metrics: '4 大目標課表 · W1–W8 · 42 週藍圖',
      action: '規劃訓練課表'
    },
    {
      id: 'maintenance',
      eyebrow: '03 · MAINTENANCE & PREHAB',
      title: '身體保養、放鬆與防護',
      desc: 'RAMP 動態熱身、滾筒與筋膜槍論文實證、互動攀岩傷痛防護圖譜（滑車／肘／肩／SIJ／踝），附多模式訓練計時器。',
      metrics: '5 大部位圖譜 · SIJ 護腰 · 計時器',
      action: '查看保養防護'
    },
    {
      id: 'nutrition',
      eyebrow: '04 · NUTRITION & SUPPLEMENTS',
      title: '運動營養與補劑實證',
      desc: '攀岩巨量營養與 RED-S 防護、AIS/ISSN 分級補劑矩陣（肌酸／咖啡因／β-丙胺酸／膠原蛋白+維C），附個人體重劑量計算器。',
      metrics: 'Tier A/B/C · 劑量試算 · 迷思破解',
      action: '開啟營養指南'
    },
    {
      id: 'recovery',
      eyebrow: '05 · RECOVERY SCIENCE',
      title: '身體恢復與睡眠科學',
      desc: '恢復金字塔、睡眠不足與受傷風險、冰浴抑制 mTOR vs 桑拿決策矩陣、HRV 監控與互動式副交感呼吸節拍器。',
      metrics: '睡眠共識 · 冷熱療決策 · 呼吸器',
      action: '探索恢復科學'
    },
    {
      id: 'climbing',
      eyebrow: '06 · CLIMBING DISCIPLINES',
      title: '攀岩技術、抓握與專項知識',
      desc: '速度／抱石／先鋒生理光譜、抓握 PIP 角度與滑車受力、臨界力 (Critical Force)、現代速度三大 Beta 與 900 趟生物力學。',
      metrics: '三大項目 · 抓握力學 · 速度 Beta',
      action: '深入攀岩專項'
    }
  ],

  /* --- Interactive Prehab & Maintenance Body Map (5 Regions) --- */
  prehabRegions: [
    {
      id: 'pulley',
      label: '手指滑車 (A2/A4) 與屈肌腱',
      riskTag: '佔攀岩傷害 ~20%',
      riskTone: 'danger',
      mechanism: '封閉式全扣（Full Crimp）時近端指間關節（PIP）屈曲達 87°±12°（遠高於開放抓的 39°），肌腱在 A2／A4 環狀滑車處形成銳角弓弦力，單指承受超過體重數倍的剪力。疲勞狀態下突然滑腳（Shock Loading）是最常見的急性撕裂原因。',
      signals: [
        '紅燈警訊：聽到「啪」一聲、指節掌側劇烈壓痛、腫脹或屈指時出現明顯弓弦（Bowstringing）→ 立即停爬就醫照高解析超音波（Schöffl 1–3 級保守治療，4 級需手術）。',
        '黃燈警訊：晨起指節僵硬超過 15 分鐘、按壓 A2 基底微痛（≤ 3/10）→ 暫停全扣與極小邊緣，改用開放抓並將強度降至無痛負荷。'
      ],
      protocols: [
        '漸進式滑車熱身：上牆前用 20mm 條做 3–4 組 30%→50%→70% 亞最大拉引，先拉升肌腱溫度與黏彈性再抓小點。',
        '重負荷慢速等長／離心（HSR / No-Hang）：受傷恢復期或保養期可用 Loading Pin 執行 20mm 半開放／三指開放 10s 無痛漸進負重，刺激第一型膠原蛋白排列。',
        'H-Taping（工字貼紮）：Schöffl 等人證實 H-taping 在「曾受傷滑車」能顯著減少肌腱與骨骼距離（約降低 13–16% 弓弦位移）；但健康手指無需日常依賴貼紮。',
        '拮抗肌與神經滑動：每日伸指肌橡皮筋 3×20 下、腕伸肌離心訓練，搭配正中／尺神經溫和滑動（Nerve Gliding）防前臂肌群緊繃壓迫。'
      ]
    },
    {
      id: 'elbow',
      label: '肘部（高爾夫球肘／網球肘）',
      riskTag: '過度使用高發區',
      riskTone: 'warning',
      mechanism: '內上髁炎（高爾夫球肘，屈腕／旋前肌群過度負荷）與外上髁炎（網球肘，伸腕／肱橈肌失衡）本質上是「肌腱退化性微損傷（Tendinopathy）」，而非單純發炎，往往源自大量拉引、引體與動態抓點後缺少拮抗與離心承受力。',
      signals: [
        '特徵：手肘內側或外側骨突壓痛，擰毛巾、抓捏點（Pinch）或高拉鎖臂（Lock-off）時痠刺；常呈現「剛開始爬痛、熱開就不痛、隔天早上更痛」的典型肌腱病變模式。',
        '負荷原則：復健期允許執行動作時微痠 ≤ 3/10，但隔日晨僵與疼痛不可惡化。'
      ],
      protocols: [
        '重負荷慢速離心訓練（HSR）：啞鈴腕屈曲／腕伸展，上舉 3 秒、下放 3 秒，3 組 × 12–15 下，每週 3 次，是肌腱重塑的黃金標準。',
        '前臂旋前／旋後（Pronation / Supination）：單手抓鐵鎚或單邊配重槓鈴末端，慢速旋轉 3×12 下，專門強化旋前圓肌以分擔內側肘負荷。',
        '肘部痛覺門控等長收縮：訓練前做 3 組 × 30–45 秒 50–70% 強度無痛等長腕屈／伸，具有立即鎮痛效果（Isometric Analgesia）。',
        '減少暴力鎖臂與校園板（Campus Board）頻率，檢查是否因肩胛不穩導致手臂過度代償。'
      ]
    },
    {
      id: 'shoulder',
      label: '肩關節與旋轉肌袖',
      riskTag: '動態／單手承重核心',
      riskTone: 'warning',
      mechanism: '攀岩大量過頭拉引（闊背肌、胸大肌強勢內旋）容易造成「圓肩、前側緊、後側旋轉肌袖（棘下肌、小圓肌）與下斜方肌薄弱」。在 One-Arm Dyno、雙手動態接點或大幅反手（Gaston）時，若肩胛未主動下壓後收，極易引發肩峰下夾擠或盂唇（SLAP）損傷。',
      signals: [
        '警訊：過頭抬手 60°–120° 出現疼痛弧、單手吊掛時肩關節前深處刺痛或感覺鬆動不穩、夜間側睡壓肩痠痛。',
        '禁忌：嚴禁在單手接點時「完全放鬆被動垂吊」，必須維持主動肩胛控制（Active Shoulder Engagement）。'
      ],
      protocols: [
        '肩胛引體（Scapular Pull-Ups）：雙手懸吊、手肘打直，只用肩胛下壓收緊把身體拉高 3–5 cm，停 2 秒，3×10 下。',
        '彈力帶／滑輪肩外旋（0° 與 90° 外展）：強化棘下肌與小圓肌，目標外旋／內旋肌力比達 65–75%，每週 2–3 次 × 3 組 12–15 下。',
        '俯臥或懸吊 I / Y / T：重點啟動中下斜方肌與前鋸肌，動作慢且不聳肩，2–3×10 下。',
        '胸椎伸展與胸小肌放鬆：用滾筒做上背胸椎伸展（60 秒）＋ 門口胸肌伸展，釋放肩關節過頭活動空間。'
      ]
    },
    {
      id: 'sij',
      label: '薦髂關節 (SIJ) 與下背',
      riskTag: '個人核心防護重點',
      riskTone: 'danger',
      mechanism: '薦髂關節（SIJ）仰賴「後側斜向肌筋膜鏈（一側臀大肌 → 胸腰筋膜 → 對側闊背肌）」的力閉合（Force Closure）鎖定。腳踝與腿後側緊繃會導致硬舉／深蹲底部圓背、臀大肌失能，讓 SIJ 韌帶硬扛剪力；攀岩單腳高踩與 One-Arm 對角線發力更會放大骨盆扭轉負荷。',
      signals: [
        'SIJ 紅綠燈法則：疼痛 ≤ 2/10 照練 ｜ 3/10 立刻降重 20% ｜ ≥ 4/10 當日停練。',
        '高風險動作替換：避開傳統地面直槓硬舉、高椅保加利亞分腿蹲與仰臥起坐；改用高位六角槓、臀推、SIJ 友善短步距分腿蹲與抗旋轉核心。'
      ],
      protocols: [
        '後斜向安全帶強化：槓鈴／機械臀推（3×8–10，頂峰停 1 秒夾臀）＋ 夾枕頭／瑜珈磚臀橋（頂峰停 5 秒 × 6 下），強化臀大肌同步提升起跳 RFD。',
        '抗旋轉核心鎖死：Pallof Press 彈力帶／滑輪抗旋轉推舉（3×10/邊）、慢速死蟲式呼吸（3×8/邊）、側棒式（3×30s/邊）與鳥狗式。',
        'SIJ 友善分腿蹲 4 階梯：B-Stance 蹲 → 前腳墊高 5–10cm 短步距分腿蹲 → 手扶深蹲架分腿蹲 → 低盒（15–20cm）保加利亞分腿蹲。',
        '骨盆歸位收操：訓練後或睡前做「夾球／夾枕頭等長內收 5 秒 × 5 下」搭配臀橋，溫和平衡雙側骨盆張力。'
      ]
    },
    {
      id: 'ankle',
      label: '腳踝背屈與膕繩肌鏈',
      riskTag: '起跑／踩高點決定因子',
      riskTone: 'teal',
      mechanism: '靠牆踝背屈若低於 10 cm，在 Tomoa Skip 踩高腳點或抱石貼牆高腳（High Step）時，膝蓋無法充分前移，重心會被迫往外彈出牆面而滑腳（研究顯示速度攀登 56.3% 失誤源於腳步），同時在陸地深蹲時迫使骨盆後傾圓背連累 SIJ。',
      signals: [
        '自我檢測：靠牆踝背屈測試（Knee-to-Wall）目標雙腳 ≥ 10 cm、左右不對稱差 < 1.5 cm。',
        '主動直腿上抬（ASLR）目標雙腳 ≥ 75–80° 且下背不離地痠痛。'
      ],
      protocols: [
        '靠牆跪姿腳踝推膝：腳跟死貼地板，膝蓋對準第 2–3 腳趾緩慢往前推到底停 3 秒，左右各 15 下（可加粗彈力帶套於距骨前側做關節鬆動）。',
        '高跪姿弓箭步夾臀伸展：跪地側屁股用力夾緊、尾椎微前捲（絕不折腰），左右各停 45–60 秒，鬆開緊繃屈髖肌。',
        '仰臥彈力帶主動直腿上抬 PNF：拉到緊繃點 → 腿後側用力往下踩抵抗 5 秒 → 吐氣放鬆多拉 5 度，左右各 3 輪。',
        '訓練後小腿腓腸肌＋比目魚肌（屈膝伸展）各 45 秒，保持阿基里斯腱與足底筋膜彈性。'
      ]
    }
  ],

  /* --- Supplements Evidence Matrix (AIS / ISSN Tiers) --- */
  supplements: [
    {
      name: '一水肌酸 (Creatine Monohydrate)',
      tier: 'A',
      tierLabel: 'Tier A · 黃金實證',
      mechanism: '提高肌肉內磷酸肌酸（PCr）儲量 15–30%，直接加速 0–10 秒高強度爆發力輸出與組間 ATP 再合成，並有助於重訓肌力與去脂體重成長。',
      dose: '每日 3–5 g（約 0.05–0.07 g/kg），無需填充期，天天固定吃即可（運動後配碳水／蛋白吸收更佳）。',
      climbingFit: '速度攀登（0–10s 爆發）、抱石最大力與重訓打底期首選！初期肌細胞保水增重約 0.5–1.0 kg 屬正常現象，對力量體重比淨效益仍為正。',
      ref: 'Kreider et al. (2017) ISSN Position Stand'
    },
    {
      name: '咖啡因 (Caffeine)',
      tier: 'A',
      tierLabel: 'Tier A · 黃金實證',
      mechanism: '拮抗中樞神經腺苷受體（Adenosine Receptors），降低自覺費力程度（RPE）、提高神經驅動與反應速度、延緩前臂疲勞。',
      dose: '訓練或賽前 45–60 分鐘攝取 3–6 mg/kg（60 kg 約 180–360 mg；初試建議先從 2–3 mg/kg 測耐受度）。',
      climbingFit: '速度賽反應起跑、關鍵完攀日與高強度指力日極有效。切記「睡前 8–10 小時禁攝」，避免破壞當晚深層睡眠得不償失！',
      ref: 'Guest et al. (2021) ISSN Position Stand'
    },
    {
      name: 'β-丙胺酸 (Beta-Alanine)',
      tier: 'A',
      tierLabel: 'Tier A · 黃金實證',
      mechanism: '提升肌肉內肌肽（Carnosine）濃度 40–80%，作為細胞內最強氫離子（H⁺）緩衝劑，延緩 1–4 分鐘高強度攀登的前臂酸化「爆泵」。',
      dose: '每日 3.2–6.4 g（分 2–4 次隨餐吃可減少皮膚刺癢感），需連續補充 4–8 週累積體內存量。',
      climbingFit: 'Sas-Nowosielski (2021) 攀岩雙盲實證：4 g/天 × 4 週讓連續橫渡時間 +32 秒（+9.5 手）、校園板反覆拍高次數顯著大增（d=1.55）；對 <10 秒單趟速度無顯著加成，主攻先鋒／長抱石與多趟高密度訓練。',
      ref: 'Trexler et al. (2015) ISSN; Sas-Nowosielski et al. (2021)'
    },
    {
      name: '乳清蛋白 / 高品質蛋白質',
      tier: 'A',
      tierLabel: 'Tier A · 基礎必需',
      mechanism: '提供足量必需胺基酸與白胺酸（Leucine ≥ 2.5–3 g/餐）觸發 mTORC1 肌肉蛋白質合成（MPS）與組織修復。',
      dose: '每日總量 1.6–2.2 g/kg（60 kg 約 96–132 g/天），均分 3–4 餐（每餐 25–35 g）；乳清蛋白為方便達標工具。',
      climbingFit: '2024 西班牙攀岩營養調查顯示 31.1% 攀岩者蛋白質攝取不足！練後補齊蛋白可加速肌力成長並預防低能量可用性（LEA）流失肌肉。',
      ref: 'Michael et al. (2019); PMC11397518 (2024)'
    },
    {
      name: '膠原蛋白肽 + 維生素 C (Collagen + Vit C)',
      tier: 'B',
      tierLabel: 'Tier B · 肌腱專項潛力',
      mechanism: '提供高比例甘胺酸（Glycine）與脯胺酸（Proline）作為肌腱／韌帶細胞外基質原料；維生素 C 為膠原交聯不可或缺的輔酶。',
      dose: '指力訓練、復健負荷或高張力課表「前 45–60 分鐘」攝取 15 g 水解膠原蛋白／明膠 ＋ 50 mg 維生素 C。',
      climbingFit: 'Shaw et al. (2017) 證實 15 g 劑量搭配間歇負荷可讓血液膠原合成指標（PINP）倍增！特別適合 A2/A4 滑車保養、肘肌腱復健與指力週期。（注意：它不能取代完整蛋白質計入每日總蛋白目標）。',
      ref: 'Shaw et al. (2017) Am J Clin Nutr'
    },
    {
      name: '維生素 D3 & 鐵質 (Vitamin D3 / Iron)',
      tier: 'B',
      tierLabel: 'Tier B · 缺乏矯正型',
      mechanism: '維生素 D 調控骨密度、免疫功能與快縮肌表現；鐵質（儲鐵蛋白 Ferritin）負責血紅素攜氧與粒線體氧化代謝。',
      dose: '建議先抽血檢測：血清 25(OH)D 偏低者每日補 1000–2000 IU；鐵質務必驗 Ferritin 確認缺乏才依醫囑補充，切勿盲補過量。',
      climbingFit: '長年待在室內岩館的攀岩者極易缺乏維生素 D；女性與控制體重攀岩者為缺鐵高風險群（Gibson-Smith et al., 2020）。',
      ref: 'Gibson-Smith et al. (2020) PMC7419595'
    },
    {
      name: 'Omega-3 魚油 (EPA / DHA)',
      tier: 'B',
      tierLabel: 'Tier B · 恢復輔助',
      mechanism: '調節細胞膜流動性、緩和過度慢性發炎、輔助神經肌肉恢復並減輕劇烈離心訓練後的延遲性痠痛（DOMS）。',
      dose: '每日 EPA + DHA 合計 2–3 g（隨含油脂餐食服用吸收最佳）。',
      climbingFit: '高訓練量時期、關節肌腱累積疲勞或飲食少吃深海魚時具實用價值。',
      ref: 'ISSN Exercise & Sports Nutrition Review Update'
    },
    {
      name: '酸櫻桃濃縮汁 (Tart Cherry)',
      tier: 'B',
      tierLabel: 'Tier B · 賽期專項',
      mechanism: '富含高濃度花青素與多酚，可降低氧化壓力與肌肉損傷指標，加速連日高強度出賽的肌力回復；天然褪黑激素亦助眠。',
      dose: '大賽前 4–5 天至賽後 2 天，每日 2 次（約提供 600–1200 mg 多酚）。',
      climbingFit: '僅建議用於「多天連續比賽／戶外遠征衝刺期」；平時肌肥大訓練期不建議長期高劑量服用以免鈍化適應訊號。',
      ref: 'ISSN Sports Nutrition Review (2018)'
    },
    {
      name: 'BCAA 支鏈胺基酸（迷思破解）',
      tier: 'C',
      tierLabel: 'Tier C · 無額外必要',
      mechanism: '只含 3 種必需胺基酸（白胺酸、異白胺酸、纈胺酸），缺少其餘 6 種合成肌肉所需的必需胺基酸，無法單獨完整驅動肌肉蛋白質合成。',
      dose: '若每日蛋白質已達 1.6–2.2 g/kg，無需額外購買。',
      climbingFit: '把預算改買乳清蛋白、肌酸或膠原蛋白肽＋維生素 C，性價比高出數倍。',
      ref: 'ISSN Protein & Exercise Position Stand'
    },
    {
      name: '高劑量抗氧化劑 (練後立即吃 Vit C/E)',
      tier: 'C',
      tierLabel: 'Tier C · 注意時機陷阱',
      mechanism: '運動產生的活性氧（ROS）是觸發粒線體增生與肌力適應的重要訊號；練後立即攝取超大劑量（如 1000 mg Vit C + 400 IU Vit E）研究顯示可能鈍化部分耐力與肌肥大適應。',
      dose: '日常靠天然蔬果即可；肌腱保養配膠原蛋白的維生素 C 只需 50 mg 小劑量，不會干擾訓練適應。',
      climbingFit: '區分「50 mg 輔酶小劑量」與「1000 mg 巨劑量抗氧化藥丸」的差別！',
      ref: 'Sports Med / J Physiol Adaptation Studies'
    }
  ],

  /* --- Grip Biomechanics Comparison --- */
  grips: [
    {
      id: 'open',
      name: '開放抓握 (Open-Hand / 3-Finger Drag)',
      pipAngle: '39° ± 27°',
      pulleyStress: 32,
      stressLabel: '低–中（最安全）',
      stressTone: 'success',
      mechanics: '食指與中指微伸、指關節接近直線，主要靠指深屈肌（FDP）與皮膚摩擦力承重，肌腱與骨骼夾角極小，對 A2／A4 滑車剪力最低。',
      bestFor: '斜點（Sloper）、大口袋點、日常耐力攀登、滑車受傷復健期（2024 動捕論文指出避開小指的三指開放可進一步降低滑車負擔）。',
      caution: '極小銳利邊緣（< 10mm）摩擦力受限；若完全沒練半開放，遇到必須扣的點會突然超載。'
    },
    {
      id: 'half',
      name: '半開放抓握 (Half-Crimp)',
      pipAngle: '70° ± 14°',
      pulleyStress: 62,
      stressLabel: '中（最佳訓練平衡點）',
      stressTone: 'warning',
      mechanics: 'PIP 關節屈曲約 70–90°、遠端指間關節（DIP）微屈不反折、大拇指不壓食指。同時徵召指淺屈肌（FDS）與指深屈肌（FDP）。',
      bestFor: '指力板標準測試與主訓練（20mm Edge）首選！能將力量向「開放抓」與「全扣」雙向遷移（角度遷移約 ±15–20°），同時遠比全扣安全。',
      caution: '疲勞到最後 2 秒時要警覺 DIP 不可突然塌陷反折變成被動全扣。'
    },
    {
      id: 'full',
      name: '封閉全扣 (Full / Closed Crimp)',
      pipAngle: '87° ± 12° (+ DIP 過伸)',
      pulleyStress: 96,
      stressLabel: '極高（滑車撕裂頭號兇手）',
      stressTone: 'danger',
      mechanics: 'PIP 銳角彎曲 ~90°、DIP 過度伸展反折、大拇指疊壓食指鎖死。力矩優勢最大，但 A2 滑車承受的肌腱弓弦張力暴增至最高點。',
      bestFor: '僅限「極少數比賽或完攀極限小邊緣關鍵手」的技術儲備，絕不當作高量基礎訓練主力。',
      caution: '嚴禁在手指未充分熱身、高度疲勞或進行校園板動態彈跳（Campusing）時使用全扣！'
    },
    {
      id: 'pinch',
      name: '捏點與斜點 (Pinch & Sloper)',
      pipAngle: '依點寬與手腕中立變化',
      pulleyStress: 42,
      stressLabel: '低–中（考驗大拇指與腕力）',
      stressTone: 'teal',
      mechanics: '捏點高度依賴大拇指內收肌群與對掌肌力；斜點（Sloper）則考驗腕屈肌等長控制、身體重心精準垂吊於抓點正下方與摩擦面積。',
      bestFor: '現代抱石大造型點、速度牆手點快速過渡（速度牆多為大面摩擦／半扣結合）。2022 論文顯示多抓點力量的「全面性」顯著區分頂尖與次頂尖選手。',
      caution: '寬捏點過度硬捏易引發手腕尺側或高爾夫球肘緊繃，建議每週安排 1 次專項捏塊（Pinch Block）訓練。'
    }
  ],

  /* --- 28 Verified Peer-Reviewed References --- */
  papers: [
    {
      id: 1, category: 'speed', year: 2025,
      title: 'Draga et al. (2025) · Morphology of male World Cup and elite speed climbers',
      journal: 'Frontiers in Sports and Active Living',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12611891/',
      takeaway: '世界盃 Top 16 與國家級體型對比：中胚層肌肉結實度 6.08 vs 4.63 (p=0.003)、去脂體重 68.7 vs 64.0 kg (p=0.037)、臂展比 1.04。'
    },
    {
      id: 2, category: 'speed', year: 2024,
      title: 'Muñoz de la Cruz et al. (2024) · Road to Paris 2024: force-velocity profile in speed climbers',
      journal: 'Biology of Sport',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10955744/',
      takeaway: '負重引體 1RM (r=-0.74) 與 F0 (r=-0.70) 顯著區分國際與國家級；國際級峰值功率落在 59.7% 1RM；深蹲 1RM 1.60× vs 1.40× BW。'
    },
    {
      id: 3, category: 'speed', year: 2023,
      title: 'Askari Hosseini & Wolf (2023) · Performance indicators in speed climbing',
      journal: 'Frontiers in Sports and Active Living',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10766694/',
      takeaway: '揭露 5 秒 ATP-PCr 能量斷層、東京奧運四段速度分析（中上段達 2.07 m/s）、腳步失誤佔 56.3%，並證實組間必須休足 3–5 分鐘。'
    },
    {
      id: 4, category: 'speed', year: 2025,
      title: 'Pandurevic et al. (2025) · Performance Insights in Speed Climbing (900 IFSC Runs)',
      journal: 'Bioengineering',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12467755/',
      takeaway: 'AI 視覺分析近 900 趟世界盃賽事：越近頂端單點停留時間從 0.39s 拉長至 0.45s，下肢諧波協調與再加速能力決定勝負。'
    },
    {
      id: 5, category: 'speed', year: 2025,
      title: 'Chou & Kaplan (2025) · The Fast and the Furious: Tracking the Effect of the Tomoa Skip',
      journal: 'CHANCE / arXiv:2411.13696',
      url: 'https://arxiv.org/html/2411.13696v1',
      takeaway: '952 名選手混合效應模型：採用 Tomoa Skip 平均縮短 14.5% 最佳時間（乘數 0.8549），且不顯著提高墜落率。'
    },
    {
      id: 6, category: 'science', year: 2020,
      title: 'Krawczyk et al. (2020) · Force, velocity, and power of lower limbs in speed climbing',
      journal: 'Trends in Sport Sciences',
      url: 'https://www.researchgate.net/publication/347983377_The_force_velocity_and_power_of_the_lower_limbs_as_determinants_of_speed_climbing_efficiency',
      takeaway: 'CMJ 垂直跳高度與相對功率高度預測 15m 成績（r=-0.75 至 -0.89，R² 最高達 81%），並驗證手機 App 測跳高之實用效度。'
    },
    {
      id: 7, category: 'training', year: 2026,
      title: 'Optimizing Pre-Competition Taper Strategies in Speed Climbing (2026)',
      journal: 'Applied Sciences (MDPI)',
      url: 'https://www.mdpi.com/2076-3417/16/15/7692',
      takeaway: '4.85–5.37s 頂尖選手平均 CMJ 達 67.9 ± 3.2 cm；建立 sRPE × CMJ 雙指標疲勞與賽前 10–14 天指數型減量監控模型。'
    },
    {
      id: 8, category: 'science', year: 2022,
      title: 'Sas-Nowosielski & Kandzia (2022) · Acute Effects of PAPE of 5RM Weighted Pull-Ups',
      journal: 'Journal of Human Kinetics',
      url: 'https://jhk.termedia.pl/pdf-158770-85024',
      takeaway: '先做一組 5RM 負重引體休息 3–4 分鐘作為 PAPE 喚醒，可讓爆發拍高距離顯著 +7.4 cm (p<0.001)、輸出功率 +84 W。'
    },
    {
      id: 9, category: 'science', year: 2020,
      title: 'Levernier, Samozino & Laffaye (2020) · Force-Velocity-Power Profile in High-Elite Climbers',
      journal: 'Int J Sports Physiol Perform (IJSPP)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32570210/',
      takeaway: '系統比較抱石、先鋒與速度三項頂尖攀岩者上肢引體 F-V-P 力速曲線差異，確立個人化欠力／欠速補課方向。'
    },
    {
      id: 10, category: 'training', year: 2023,
      title: 'Ehiogu et al. (2022/2023) · Strength and Conditioning Considerations for Speed Climbing',
      journal: 'Strength and Conditioning Journal',
      url: 'https://repository.essex.ac.uk/32938/1/SC%20for%20Speed%20Climbing.pdf',
      takeaway: '提出攀岩體能長期週期化順序：結構適應／肌肥大 → 最大肌力 → 爆發力轉換 → 增強式與專項極速。'
    },
    {
      id: 11, category: 'science', year: 2022,
      title: 'Climbing-Specific Exercise Tests: Energy System Contributions (2022)',
      journal: 'Frontiers in Physiology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8819085/',
      takeaway: '定量測量全力攀登三大能量系統佔比：無氧非乳酸 ATP-PCr（62.4%）、無氧糖解（18.2%）與有氧氧化（19.4%）。'
    },
    {
      id: 12, category: 'training', year: 2022,
      title: 'Stien, Saeterbakken & Andersen (2022) · Tests for Endurance, Strength, and Power in Climbing',
      journal: 'Frontiers in Sports and Active Living',
      url: 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2022.847447/pdf',
      takeaway: '系統回顧 20–23mm 指力懸吊、動態拉引與耐力檢測工具的再測信度與效度。'
    },
    {
      id: 13, category: 'training', year: 2021,
      title: 'Hangboard Training in Advanced Climbers: A Randomized Controlled Trial (2021)',
      journal: 'BMC Sports Science, Medicine and Rehabilitation',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8241953/',
      takeaway: '隨機對照試驗證明：結構化指力板懸吊訓練在提升最大指力方面顯著優於單純常規攀爬訓練。'
    },
    {
      id: 14, category: 'training', year: 2024,
      title: 'Effects of Different Loading Programs on Finger Strength in Rock Climbers (2024)',
      journal: 'Sports Medicine - Open / PMC',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/',
      takeaway: '比較不同負荷指力板課表（最大懸吊 vs 間歇重複懸吊），證實 80–90% 最大負荷短秒數最利最大力與 RFD。'
    },
    {
      id: 15, category: 'science', year: 2024,
      title: 'Measuring Critical Force in Sport Climbers: Validation of the 4-Minute All-Out Test (2024)',
      journal: 'European Journal of Applied Physiology / PMC',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11365833/',
      takeaway: '驗證 4 分鐘全力前臂臨界力（Critical Force, CF）單次測試，精準區分穩定有氧耐力與非穩定酸化閾值。'
    },
    {
      id: 16, category: 'climbing', year: 2024,
      title: 'Motion Analysis of the Wrist and Finger Joints in Sport Climbing (2024)',
      journal: 'Sensors / PMC',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11048272/',
      takeaway: '光學動捕量化三種抓握 PIP 屈曲角度：全扣 87°±12°、半開放 70°±14°、開放抓 39°±27°；復健期開放抓避開小指可降滑車負荷。'
    },
    {
      id: 17, category: 'climbing', year: 2022,
      title: 'Reliability and Validity of Functional Grip Strength Across Multiple Hold Types (2022)',
      journal: 'Frontiers in Sports and Active Living',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10503502/',
      takeaway: '跨邊緣、斜點（Sloper）等多元岩點測試（ICC ≥ 0.88），證明全方位抓點力量變異能力與先鋒 On-Sight 成績高度相關。'
    },
    {
      id: 18, category: 'maintenance', year: 2003,
      title: 'Schöffl et al. (2003) & Systematic Review (2023) · Flexor Tendon Pulley Injuries in Climbers',
      journal: 'Wilderness & Environmental Medicine / Arch Plast Surg',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10495204/',
      takeaway: '確立攀岩滑車傷害佔比約 20% 與 1–4 級分級標準：Grade 1–3 採保守復健與保護性貼紮，Grade 4 多重撕裂需手術重建。'
    },
    {
      id: 19, category: 'maintenance', year: 2019,
      title: 'Wiewelhove et al. (2019) · A Meta-Analysis of the Effects of Foam Rolling on Performance & Recovery',
      journal: 'Frontiers in Physiology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6465761/',
      takeaway: '統合分析證實滾筒放鬆可短期提升關節活動度（ROM）且不損力量與跳躍（衝刺微幅 +0.7%），練後滾筒亦能減輕主觀 DOMS 痠痛。'
    },
    {
      id: 20, category: 'maintenance', year: 2023,
      title: 'Ferreira et al. (2023) · The Effects of Massage Guns on Performance and Recovery',
      journal: 'Journal of Functional Morphology and Kinesiology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10532323/',
      takeaway: '系統性回顧指出筋膜槍有助短期改善活動度與疲勞後僵硬感，但「不建議」緊接在爆發力、敏捷與最大肌力表現前過度使用。'
    },
    {
      id: 21, category: 'nutrition', year: 2017,
      title: 'Kreider et al. (2017) · ISSN Position Stand: Safety and Efficacy of Creatine Supplementation',
      journal: 'Journal of the International Society of Sports Nutrition',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5469049/',
      takeaway: '國際運動營養學會立場聲明：每日 3–5 g 一水肌酸為最具安全性與實證效力的高強度爆發力與肌力增補劑。'
    },
    {
      id: 22, category: 'nutrition', year: 2021,
      title: 'Guest et al. (2021) · ISSN Position Stand: Caffeine and Exercise Performance',
      journal: 'Journal of the International Society of Sports Nutrition',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7777221/',
      takeaway: '3–6 mg/kg 咖啡因（賽前 60 分鐘）穩定提升肌耐力、爆發輸出、反應速度與認知專注度，且應依睡眠作息控管攝取截止時間。'
    },
    {
      id: 23, category: 'nutrition', year: 2021,
      title: 'Sas-Nowosielski et al. (2021) · Beta-Alanine Supplementation and Sport Climbing Performance',
      journal: 'Int J Environ Res Public Health (MDPI)',
      url: 'https://www.mdpi.com/1660-4601/18/10/5370',
      takeaway: '攀岩選手雙盲實驗：每日 4 g β-丙胺酸連續 4 週，讓持續 1 分鐘橫渡力竭時間 +32 秒（+9.5 手，d=1.44）、校園板總拍高次數大增（d=1.55）。'
    },
    {
      id: 24, category: 'nutrition', year: 2017,
      title: 'Shaw et al. (2017) · Vitamin C–Enriched Gelatin Supplementation Augments Collagen Synthesis',
      journal: 'American Journal of Clinical Nutrition',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5183725/',
      takeaway: '間歇機械負荷前 1 小時攝取 15 g 含維生素 C（~50 mg）明膠／膠原蛋白，顯著倍增血液膠原合成指標 PINP（遠勝 5 g）。'
    },
    {
      id: 25, category: 'nutrition', year: 2024,
      title: 'Nutritional Assessment, Body Composition, and Low Energy Availability in Climbers (2024)',
      journal: 'Nutrients / PMC',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11397518/',
      takeaway: '實測攀岩者平均能量可用性僅 33.01 kcal/kg FFM/d：55.6% 處於次佳狀態、35.6% 達低能量可用性（LEA），57.8% 碳水不足、31.1% 蛋白不足。'
    },
    {
      id: 26, category: 'nutrition', year: 2025,
      title: 'Application of the IOC Relative Energy Deficiency in Sport (REDs) CAT2 Tool (2025)',
      journal: 'British Journal of Sports Medicine (BJSM)',
      url: 'https://bjsm.bmj.com/content/59/1/24',
      takeaway: '國際奧會 REDs 最新臨床評估工具驗證：能量不足同時影響男女運動員荷爾蒙、骨密度，並直接預測未來應力性骨傷害風險。'
    },
    {
      id: 27, category: 'recovery', year: 2021,
      title: 'Walsh et al. (2021) · Sleep and the Athlete: Narrative Review & Expert Consensus',
      journal: 'British Journal of Sports Medicine (BJSM)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/33144349/',
      takeaway: 'BJSM 睡眠專家共識：習慣性睡眠 <7 小時顯著增加呼吸道感染風險；建議個人化睡眠時數管理、善用 20–30 分午睡與賽前「存睡眠 (Sleep Banking)」。'
    },
    {
      id: 28, category: 'recovery', year: 2024,
      title: 'Roberts et al. (2015) & Piñero et al. (2024) · Cold Water Immersion Attenuates Muscle Hypertrophy',
      journal: 'Journal of Physiology / European Journal of Sport Science',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11235606/',
      takeaway: '重訓後規律使用冰水浴（CWI）會抑制急性合成訊號（mTOR／衛星細胞）並減弱長期肌肥大與肌力成長；冰浴應保留給多輪賽期急需回血時使用。'
    }
  ]
};
