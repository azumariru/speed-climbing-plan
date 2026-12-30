# ClimbScience Lab — Multi-Agent Handoff & Editing Guide (`AGENTS.md`)

本文件專為未來協作研究與擴充本站內容的 **AI Agents / Sub-Agents** 設計。請在修改任何檔案前完整閱讀本指南，確保多位 Agent 並行作業時 **零衝突、資料結構一致、符合運動科學實證標準、不混入個人隱私資料，且全程保持 Mobile-Friendly 體驗**。

---

## 1. 專案定位與不可違反紅線

- **目標受眾**：全領域攀岩者（抱石 Bouldering、先鋒難度 Lead、戶外野攀 Outdoor、速度攀登 Speed），供公開分享與岩友共同查閱。
- **零個人資料紅線（Privacy Guardrail）**：
  - 嚴禁寫入任何特定個人之身高、臂展、體重、體脂、個人 1RM、個人 PB（例如特定秒數或個人病史標籤）。
  - 所有工具與自測表必須設計為「**任意岩友皆可輸入自身數據**」，資料僅存於訪客本機 `localStorage`。
- **實證嚴謹度（Evidence-Based Rigor）**：
  - 所有新增的運動科學主張、劑量、統計數據或復健建議，必須對應 **真實且可查證的同儕審查論文或官方共識**（PMC / PubMed / DOI / BJSM / ISSN / MDPI / Frontiers / arXiv）。
  - 嚴禁捏造論文作者、年份、數據或失效連結。
- **行動優先設計（Mobile-First）**：
  - 網站須在 `375px–430px` 手機螢幕與 `1280px+` 桌機皆無水平溢位（`scrollWidth <= innerWidth`）。
  - 所有按鈕與切換元件觸控高度 ≥ `44px`，表單輸入框在行動裝置維持 `font-size: 16px`（防止 iOS Safari 自動縮放）。
  - 桌機表格（`.data-table`）在窄螢幕自動轉換為直向堆疊卡片，新增表格列時務必保留每個 `<td>` 的 `data-label="..."` 屬性。
- **白話去 AI 味（Plain-Language Style）**：
  - 寫新文章、摘要或介面文案前，請先讀 `docs/WRITING_STYLE_GUIDE.md`。
  - 講人話、直接給結論、短句為主，不要用「全面剖析」「深度解構」「核心引擎」「值得注意的是」「賦能」等翻譯腔與 AI 套話。

---

## 2. 檔案結構與 Sub-Agent 領域分工地圖

本站採 **純靜態 HTML/CSS/JS + 模組化 `data/*.json` 驅動架構**（GitHub Pages `main` 分支根目錄直出，無須建置步驟）。
**並行協作原則：每位 Sub-Agent 只負責修改其所屬主題的單一 JSON 檔案**，即可完全避免 Git 合併衝突。

```text
speed-climbing-plan/
├── AGENTS.md                 # 本交接與協作規範
├── README.md                 # 專案總覽與本地預覽說明
├── index.html                # 語意化 HTML 骨架（內容由 js/app.js 讀取 data/*.json 渲染）
├── .github/workflows/
│   └── daily-update.yml      # 每 12 小時（07:00 / 19:00 UTC+8）自動抓 PubMed、輪換首頁、跑文風與排版檢查
├── css/
│   └── styles.css            # Mobile-First 設計系統（Nordic Paper & Ink 淺色 / 深色）
├── js/
│   └── app.js                # 平行載入 data/*.json、渲染各模組、搜尋引擎與互動計算器
├── data/                     # ⭐ Sub-Agent 核心編輯區（每人認領一個領域檔）
│   ├── manifest.json         # 站台標題、版本、更新日期、首頁模組與版本 metadata
│   ├── daily-feed.json       # [Auto-generated] 每 12 小時輪換的首頁最新／隨選主題與新論文
│   ├── editorial-report.json # [Auto-generated] 每 12 小時自動產出的排版與去 AI 味檢查報告
│   ├── science.json          # [Agent: 運動科學] 能量系統、F-V-P、肌腱力學、統計閱讀
│   ├── training.json         # [Agent: 體能訓練] 週期化、紀錄方法論、6 大目標課表、通用 8 週範例、自測定義、年度藍圖
│   ├── maintenance.json      # [Agent: 保養防護] RAMP 熱身、SMR 滾筒／筋膜槍、10 大解剖部位防護圖譜 (含 guideId)、安全替換、每日 10 分活動度
│   ├── nutrition.json        # [Agent: 營養補劑] RED-S 警示、熱量蛋白試算預設、AIS/ISSN Tier A/B/C 補劑矩陣
│   ├── recovery.json         # [Agent: 身體恢復] 睡眠共識、冰浴 vs 桑拿 vs Zone 2 決策矩陣
│   ├── climbing.json         # [Agent: 攀岩專項] 三項生理光譜、抓握力學、戰術與臨界力、各級體能常模、速度亮點
│   ├── guides.json           # [Coordinator 彙整] 22 篇專題索引＋各子分頁歸屬配置 (training_lifts 單項動作 vs training_muscles 肌群補強)
│   ├── guides/*.json         # [Auto-generated] 由 scripts/validate-data.mjs 自動同步，按篇懶載入（每篇 8–69 KB）
│   └── papers.json           # [Shared / Coordinator 彙整] 同儕審查論文總表（遞增整數 id，目前 149+ 篇）
├── docs/                     # ⭐ 單項動作與深度專題長文區（每位研究 Agent 認領一個專題 .md，仿照既有格式）
│   ├── WRITING_STYLE_GUIDE.md # 白話文與去 AI 味寫作規範（必讀）
│   ├── barbell_squat_progression_guide.md
│   ├── weighted_pullup_progression_guide.md
│   ├── deadlift_progression_guide.md
│   ├── portable_hangboard_cable_guide.md
│   ├── climbing_upper_body_strength_guide.md
│   ├── shoulder_scapula_overhead_guide.md
│   ├── hip_glute_power_guide.md
│   ├── calf_ankle_plyometrics_guide.md
│   ├── core_body_tension_guide.md
│   ├── finger_board_rfd_critical_force_guide.md
│   ├── pulley_rehab_return_to_climbing_guide.md
│   ├── neck_thoracic_belayer_posture_guide.md
│   ├── knee_meniscus_heel_hook_guide.md
│   ├── wrist_tfcc_forearm_guide.md
│   ├── elbow_tendinopathy_climbers_elbow_guide.md
│   ├── climbing_shoe_foot_biomechanics_guide.md
│   ├── competition_peaking_tapering_recovery_guide.md
│   ├── outdoor_skin_friction_endurance_guide.md
│   ├── climbing_psychology_route_reading_guide.md
│   ├── female_youth_climber_health_guide.md
│   └── masters_climber_longevity_guide.md
└── scripts/
    ├── daily-update.mjs          # 每 12 小時抓 PubMed 新論文與輪換首頁 daily-feed.json
    ├── audit-style-and-layout.mjs # 自動檢查排版衛生、壞掉語法與 UI 去 AI 味指標
    └── validate-data.mjs         # 零依賴 Node.js 驗證腳本（檢查 JSON Schema、重複 ID、連結格式、同步 data/guides/*.json 與隱私紅線）
```

> **多 Agent 並行編輯 `data/papers.json` 規範**：若有多位 Sub-Agent 同時研究新論文，建議每位 Sub-Agent 先在各自回報中列出待加入的論文 JSON 陣列，由 **Coordinator（總控 Agent）** 統一分配遞增 `id` 合併寫入 `data/papers.json`，徹底杜絕衝突與 ID 碰撞。

---

## 3. 各資料檔 JSON Schema 快速範本

### A. 新增論文至 `data/papers.json`
`category` 允許值：`training` | `science` | `climbing` | `maintenance` | `nutrition` | `recovery` | `speed`
```json
{
  "id": 29,
  "category": "maintenance",
  "year": 2025,
  "title": "Author et al. (2025) · Paper Short Title",
  "journal": "Journal Name",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMCxxxxxxx/",
  "takeaway": "1–2 句白話摘要，必須附上具體實驗數據或臨床結論。"
}
```

### B. 新增補劑至 `data/nutrition.json` -> `supplements[]`
`tier` 允許值：`A` | `B` | `C`
```json
{
  "name": "成分中文名 (English Name)",
  "tier": "A",
  "tierLabel": "Tier A · 黃金實證",
  "mechanism": "簡述生理機制。",
  "dose": "實證劑量（以 g/kg 或 mg/kg 表示）與攝取時機。",
  "climbingFit": "對抱石／先鋒／速度攀登的實戰意義與注意事項。",
  "ref": "Author et al. (Year) Journal"
}
```

### C. 新增防護部位至 `data/maintenance.json` -> `prehabRegions[]`
`riskTone` 允許值：`danger` | `warning` | `teal` | `success` | `primary`
```json
{
  "id": "wrist",
  "label": "手腕三角纖維軟骨 (TFCC) 與腕關節",
  "shortLabel": "手腕穩定",
  "riskTag": "斜點／撐壓常見區",
  "riskTone": "warning",
  "mechanism": "受傷力學與常見誘發動作。",
  "signals": ["紅燈警訊...", "黃燈警訊..."],
  "protocols": ["實證強化或復健 SOP 1", "SOP 2"]
}
```

### D. 新增週課表範本至 `data/training.json` -> `goalTemplates.<key>`
```json
"outdoor_trip": {
  "shortLabel": "戶外岩旅衝刺",
  "name": "戶外野攀岩旅前衝刺型（週 4 練）",
  "badge": "標籤摘要",
  "principle": "一至兩句週期編排核心原則。",
  "days": [
    { "day": "Day 1", "focus": "主題", "detail": "具體內容與組數／休息時間", "load": "負荷標籤" }
  ]
}
```

### E. 新增知識卡片至 `science.json` / `climbing.json`
直接往對應陣列（如 `science.json` 的 `coreTopics[]`、`climbing.json` 的 `tacticsCards[]`）新增物件，前端 `js/app.js` 與全站即時搜尋索引會自動讀取並顯示，**無需修改 `index.html`**。

---

## 4. 標準交接工作流（Agent Handoff Checklist）

每次研究與編輯完成前，請依序完成下列 5 個步驟：

1. **更新內容與時間戳**：編輯所屬 `data/*.json`（若有更新網站內容，於 `data/manifest.json` 更新 `lastUpdated` 日期）。
2. **執行自動驗證腳本**（必須全數通過、Exit Code 0）：
   ```bash
   node scripts/audit-style-and-layout.mjs
   node scripts/validate-data.mjs
   node --check js/app.js
   ```
3. **本地起站驗證（含手機與桌機檢視）**：
   ```bash
   python3 -m http.server 8765 --bind 127.0.0.1
   ```
   - 驗證 `390×844`（Mobile）與 `1280×800`（Desktop）皆無 JS Console Error、無 404、無水平溢位。
   - 驗證淺色／深色模式切換、全站搜尋、計算器與該次修改之區塊皆正常渲染。
4. **交接回報格式（Handoff Summary）**：
   向 Coordinator 或下一位 Agent 交接時，請固定附上：
   - **Modified files**：修改了哪些檔案。
   - **New evidence added**：新增了哪些論文（含標題與驗證網址）。
   - **Schema / QA status**：`validate-data.mjs` 與瀏覽器檢視結果。
   - **Open TODOs / Next research leads**：建議下一位 Agent 延伸研究的子題（例如：女性攀岩者生理週期營養、青少年生長板保護、戶外高海拔適應、心理墜落訓練實證等）。
5. **提交與部署**：由 Coordinator（或獲授權之 Agent）將驗證通過的變更提交至 `main` 分支並 `git push origin main`，GitHub Pages 將自動於 1–2 分鐘內部署上線。
