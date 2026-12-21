# ClimbScience Lab · 攀岩運動科學與體能管理知識庫

以同儕審查運動科學論文為基礎的 **全方位攀岩體能管理靜態網站**，涵蓋抱石、先鋒難度、戶外野攀與速度攀登，採 Mobile-First 設計與純靜態模組化資料架構（GitHub Pages 直接託管，免建置工具）。

🌐 **線上網站**：`https://azumariru.github.io/speed-climbing-plan/`

## 八大知識模組與互動工具（v2.8.0）

1. **運動科學 (`data/science.json`)**：能量代謝三系統、F-V-P 力速功率曲線、PAPE 活化後增益、肌腱與滑車機械生物學、論文統計速查 ＋ **F-V-P 與下肢 1RM 估算器**。
2. **體能訓練 (`data/training.json`)**：週期化規劃、科學訓練紀錄與覆盤法、六大攀岩目標週課表產生器、通用 8 週強指與肌力範本、年度四階段藍圖 ＋ **本機自動存檔自測表 & sRPE × CMJ 疲勞監控**。
3. **身體保養與防護 (`data/maintenance.json`)**：RAMP 動態熱身、滾筒／筋膜槍論文實證、十大部位互動傷痛防護圖譜（滑車／肘／腕 TFCC／肩／頸胸椎／腰薦／髖踝／膝半月板／小腿／足部拇趾）、安全重訓替換表 ＋ **每日 10 分鐘活動度打卡 & 多模式計時器**。
4. **營養與補劑 (`data/nutrition.json`)**：攀岩巨量營養與 RED-S 防護、AIS/ISSN Tier A/B/C 11 項實證補劑矩陣 ＋ **個人體重營養與補劑劑量試算器**。
5. **身體恢復 (`data/recovery.json`)**：恢復金字塔、BJSM 睡眠共識與晚間爬岩入睡 SOP、冰浴（mTOR 抑制）vs 桑拿 vs Zone 2 決策表 ＋ **副交感呼吸節拍器**。
6. **攀岩全知識 (`data/climbing.json`)**：三大競技項目光譜、抓握 PIP 角度與滑車受力、臨界力 (CF)、心理讀線與戶外指皮摩擦力戰術、各級岩友體能常模。
7. **深度專題指南 (`data/guides.json` + `docs/*.md`)**：**18 篇**涵蓋肌力、復健、賽前減量、心理、戶外、女性／青少年與熟齡長青之長篇實證專題，附分類篩選與站內 Markdown 閱讀器。
8. **同儕審查論文庫 (`data/papers.json`)**：**120 篇**經實查之同儕審查論文（全數附 PubMed / PMC / DOI 連結），支援即時關鍵字與領域篩選。

## 本地預覽與驗證

```bash
# 1. 驗證所有 data/*.json 結構、連結與隱私紅線
node scripts/validate-data.mjs

# 2. 啟動本地靜態伺服器預覽
python3 -m http.server 8765 --bind 127.0.0.1
```

## AI Sub-Agent 協作與交接

多位 Agent 協作研究或擴充特定主題前，請先閱讀 [AGENTS.md](./AGENTS.md)。
