window.AGY_GUIDE_DATA = {
    "meta":  {
                 "title":  "Google Antigravity 終極實戰學院",
                 "subtitle":  "從零基礎入門、進階效率術、跨機雲端同步到專業多代理交響樂",
                 "lastSyncedAt":  "2026-12-19",
                 "releasesContentHash":  "sha256:4c6e93c23859eb7c1c0c0b97b168fccebb729faf7dd9e1e96ba681e9f48042be",
                 "officialDocsCount":  162,
                 "sources":  {
                                 "releasesApi":  "https://antigravity.google/api/releases.json",
                                 "learningIndexApi":  "https://antigravity.google/api/learning-index.json",
                                 "changelogUrl":  "https://antigravity.google/docs/changelog/",
                                 "webPortalUrl":  "https://antigravity.google.com"
                             }
             },
    "latestReleases":  [
                           {
                               "id":  "hub",
                               "name":  "Antigravity App",
                               "badge":  "桌面主力",
                               "version":  "2.42.0",
                               "date":  "2026-12-17",
                               "url":  "https://antigravity.google/docs/changelog/?tab=hub#rel-hub-2.42.0",
                               "highlights":  [
                                                  "設定介面重新整合為「Preferences、Agent、System」三大區塊，並新增獨立的 Voice 與 Permissions 設定畫面。",
                                                  "內建瀏覽器點選網頁元素後，可直接按「Add to Chat」把 DOM 與截圖上下文送入對話框。",
                                                  "圖片燈箱與側邊欄檔案／Artifact 預覽支援游標錨點縮放、雙指平移與鍵盤快捷縮放。",
                                                  "對話中提及的排程自動化會呈現為互動卡片，顯示時區、模型與一鍵啟用按鈕。",
                                                  "方案與配額狀態在回到 App 或開啟模型選單時每 5 秒自動刷新。"
                                              ]
                           },
                           {
                               "id":  "models",
                               "name":  "最新前沿模型",
                               "badge":  "模型更新",
                               "version":  "Gemini Helium",
                               "date":  "2026-12-18",
                               "url":  "https://antigravity.google/docs/changelog/?tab=hub#rel-models-gemini-helium",
                               "highlights":  [
                                                  "Gemini Helium 正式上線且全方案可用（Free / Plus / Pro / Ultra / 企業版），預設 High 思考強度、支援 512K 上下文。",
                                                  "Gemini Neon 與 Gemini Carbon 為付費主力旗艦推理模型，支援 Low / Medium / High / Extra 四段深度思考。",
                                                  "Orchestrator 雙模型協作：由旗艦規劃模型（如 Neon / Carbon / Claude Opus 5.5）寫計畫與驗收，交由高速執行模型（Helium / Hydrogen）改檔與跑測試。"
                                              ]
                           },
                           {
                               "id":  "cli",
                               "name":  "Antigravity CLI (agy)",
                               "badge":  "終端利器",
                               "version":  "1.5.30",
                               "date":  "2026-12-12",
                               "url":  "https://antigravity.google/docs/changelog/?tab=cli#rel-cli-1.5.30",
                               "highlights":  [
                                                  "當系統未安裝 Python 時，官方 Marketplace 外掛的本機 MCP 伺服器可自動回退使用 CLI 內建 Python 執行環境。",
                                                  "狀態列 Context Window 指示器改為直觀百分比（如 ctx 42%），並與自動壓縮門檻對齊。",
                                                  "支援 `agy --remote-agent` 直連雲端環境與 `agy remote-control start` 建立常駐背景遠端遙控服務。"
                                              ]
                           },
                           {
                               "id":  "ide",
                               "name":  "Antigravity IDE",
                               "badge":  "整合編輯器",
                               "version":  "2.10.0",
                               "date":  "2026-12-04",
                               "url":  "https://antigravity.google/docs/changelog/?tab=ide#rel-ide-2.10.0",
                               "highlights":  [
                                                  "新增「Download Logs for Support」一鍵匯出已去敏的診斷紀錄包。",
                                                  "連續啟動多個 Subagents 時會自動摺疊成單一清單列，大幅提升長對話可讀性。",
                                                  "支援自訂 `Ctrl+Enter` / `Cmd+Enter` 送出訊息，讓 `Enter` 專心換行。"
                                              ]
                           },
                           {
                               "id":  "vscode",
                               "name":  "IDE 外掛生態系",
                               "badge":  "VS Code 等 7 款",
                               "version":  "VS Code 1.14.0",
                               "date":  "2026-11-30",
                               "url":  "https://antigravity.google/docs/ide/extensions/",
                               "highlights":  [
                                                  "官方外掛涵蓋 VS Code (1.14.0)、JetBrains (1.5.0)、Android Studio、Visual Studio (1.0.261130.0)、Zed (1.5.0)、Xcode (1.5.0) 與 Eclipse (1.2.1)。",
                                                  "Python SDK (`v0.1.24`) 支援以程式碼編排多代理、串接 MCP 與本機離線模型（Gemma 4 / Ollama）。"
                                              ]
                           }
                       ],
    "models":  [
                   {
                       "name":  "Orchestrator（雙模型協作）",
                       "tier":  "付費推薦預設",
                       "plans":  "Google AI Pro（付費）／Ultra／Enterprise",
                       "thinking":  "規劃模型與執行模型各自獨立調整",
                       "context":  "最高 512K",
                       "bestFor":  "日常開發、功能實作、多檔除錯與重構。結合頂規規劃品質與高速執行效率，省時又省配額。",
                       "color":  "#8b5cf6",
                       "recommended":  true
                   },
                   {
                       "name":  "Gemini Neon",
                       "tier":  "旗艦深度推理",
                       "plans":  "Google AI Pro（付費）／Ultra／Enterprise",
                       "thinking":  "Low / Medium（預設）/ High / Extra (xhigh)",
                       "context":  "512K tokens",
                       "bestFor":  "從零設計複雜系統架構、追查棘手併發競態 Bug、大型跨倉庫遷移與最高品質文稿/教學設計。",
                       "color":  "#06b6d4",
                       "recommended":  false
                   },
                   {
                       "name":  "Gemini Carbon",
                       "tier":  "前沿均衡主力",
                       "plans":  "Google AI Pro（付費）／Ultra／Enterprise",
                       "thinking":  "Low / Medium / High",
                       "context":  "512K tokens",
                       "bestFor":  "需要穩定高品質輸出、企業共享配額與深度程式碼審查任務。",
                       "color":  "#3b82f6",
                       "recommended":  false
                   },
                   {
                       "name":  "Gemini Helium",
                       "tier":  "全方案高速主力",
                       "plans":  "全方案（Free / Plus / Pro / Ultra / 企業）",
                       "thinking":  "Low / Medium / High（預設）/ Extra (xhigh)",
                       "context":  "512K tokens",
                       "bestFor":  "高頻日常寫碼、平行 Subagents 執行、快速產生腳本、單元測試與文件整理。",
                       "color":  "#10b981",
                       "recommended":  false
                   },
                   {
                       "name":  "Gemini Hydrogen",
                       "tier":  "輕量極速執行",
                       "plans":  "全方案可用",
                       "thinking":  "Low / Medium / High / Extra",
                       "context":  "高吞吐低延遲",
                       "bestFor":  "簡單批次修改、樣板生成、Orchestrator 預設搭配的高速執行手。",
                       "color":  "#f59e0b",
                       "recommended":  false
                   },
                   {
                       "name":  "Claude Opus 5.5 / Sonnet 5.5",
                       "tier":  "合作夥伴推理模型",
                       "plans":  "Google AI Pro（非試用）／Ultra／Enterprise",
                       "thinking":  "支援 Thinking 模式",
                       "context":  "高上下文視窗",
                       "bestFor":  "當你需要不同風格的文案寫作、前端美感微調，或作為 Orchestrator 規劃／執行替代人選。",
                       "color":  "#ec4899",
                       "recommended":  false
                   }
               ],
    "commands":  [
                     {
                         "cmd":  "/plan",
                         "cat":  "規劃對齊",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "先探索專案、釐清需求並產出可審閱的實作計畫，經你核准後才動手改檔。",
                         "example":  "/plan 重新設計會員登入流程，支援 Google OAuth 並補齊單元測試"
                     },
                     {
                         "cmd":  "/grill-me",
                         "cat":  "規劃對齊",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "動工前逐題訪談你（每題附推薦選項），快速把模糊想法收斂成精準規格。",
                         "example":  "/plan /grill-me 幫我規劃一個國中數學互動複習網站的架構"
                     },
                     {
                         "cmd":  "/goal",
                         "cat":  "委派多代理",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "長程自主模式：不中途停下請示，一路反覆實作與驗證直到目標 100% 達成（適合過夜任務）。",
                         "example":  "/goal 修復所有失敗的整合測試，並確認 npm run build 零警告通過"
                     },
                     {
                         "cmd":  "/swarm",
                         "cat":  "委派多代理",
                         "surfaces":  "App · CLI · Web",
                         "desc":  "全方案可用！把大任務拆給多位具名代理平行施工，透過共用留言板協作並由驗證者驗收。",
                         "example":  "/swarm 平行重構前端四個頁面，並派一位 verifier 做完整瀏覽器截圖驗收"
                     },
                     {
                         "cmd":  "/boost",
                         "cat":  "委派多代理",
                         "surfaces":  "App · CLI · IDE（付費）",
                         "desc":  "啟動多代理深度思考與多視角驗證，專治超難解 Bug、演算法難題與關鍵架構決策。",
                         "example":  "/boost 找出高併發寫入時偶發資料遺失的根本原因並提出無鎖化解法"
                     },
                     {
                         "cmd":  "/teamwork",
                         "cat":  "委派多代理",
                         "surfaces":  "App · CLI · IDE（付費）",
                         "desc":  "組建跨階段自主代理團隊，處理跨天的大型專案、全面遷移或深度專題研究。",
                         "example":  "/teamwork 將舊版 jQuery 網站完整遷移至現代化元件架構並補齊文件"
                     },
                     {
                         "cmd":  "/browser",
                         "cat":  "委派多代理",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "交給內建瀏覽器子代理操作真實網頁、點擊表單、截圖驗收 UI 與檢查主控台錯誤。",
                         "example":  "/browser 開啟 http://localhost:3000 檢查手機版排版並截圖回報"
                     },
                     {
                         "cmd":  "/automation",
                         "cat":  "自動化排程",
                         "surfaces":  "App · Web",
                         "desc":  "建立週期性背景自動化任務（在 Remote 環境就算關機也會準時執行！）。",
                         "example":  "/automation 每週一早上 9 點檢查 Antigravity 官方新版日誌並整理繁中重點"
                     },
                     {
                         "cmd":  "/schedule",
                         "cat":  "自動化排程",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "在目前對話內設定一次性倒數計時或週期定時喚醒，讓代理稍後自動接續檢查。",
                         "example":  "/schedule \"0 9 * * 1-5\" 每天早上抓取最新待辦並彙整成今日清單"
                     },
                     {
                         "cmd":  "/btw",
                         "cat":  "輔助查詢",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "開一條唯讀旁支快速發問，完全不打斷正在執行的主任務、也不會污染主對話脈絡。",
                         "example":  "/btw 剛剛提到的設定檔路徑在 Windows 上是在哪個資料夾？"
                     },
                     {
                         "cmd":  "/compact",
                         "cat":  "脈絡管理",
                         "surfaces":  "App · CLI",
                         "desc":  "將冗長對話濃縮成精準檢查點（Checkpoint），釋放 Context Window 空間避免失憶。",
                         "example":  "/compact 保留 API 規格與已修正的清單，接下來開始寫前端畫面"
                     },
                     {
                         "cmd":  "/learn",
                         "cat":  "自訂進化",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "把你剛才糾正 AI 的偏好或踩坑解法，自動提煉成永久 Rules 或 Skills 存起來！",
                         "example":  "/learn 把我們剛剛定好的教學簡報配色與字體規範存成我的專屬規則"
                     },
                     {
                         "cmd":  "/plugin",
                         "cat":  "自訂進化",
                         "surfaces":  "App · CLI · IDE",
                         "desc":  "瀏覽 Marketplace 與管理已安裝外掛（Google Drive、Gmail、Notion、Canva、GitHub 等）。",
                         "example":  "/plugin"
                     },
                     {
                         "cmd":  "/remote-control",
                         "cat":  "跨機遠端",
                         "surfaces":  "CLI",
                         "desc":  "在終端機即時開啟反向通道並產生網址，讓你改用手機或另一台電腦瀏覽器繼續接手。",
                         "example":  "/remote-control"
                     }
                 ],
    "tracks":  [
                   {
                       "id":  "beginner",
                       "level":  "Level 1",
                       "badge":  "入門啟航",
                       "icon":  "🌱",
                       "color":  "#10b981",
                       "tagline":  "30 分鐘建立正確觀念，從安裝登入到跑通第一個真實任務",
                       "modules":  [
                                       {
                                           "id":  "b1",
                                           "title":  "認識 Antigravity 五大入口：該從哪個開始？",
                                           "duration":  "5 分鐘",
                                           "goal":  "不再對 App、IDE、CLI、Web 與外掛感到混淆，挑出最適合自己的主力介面。",
                                           "steps":  [
                                                         "日常任務、多專案並行、教學簡報／網頁／文件處理：首選 **Antigravity App**（獨立桌面軟體，介面最完整，支援視覺化 Artifacts、內建瀏覽器與 This Computer / Remote 切換）。",
                                                         "重度寫程式、需要邊寫邊按 Tab 補全：選擇 **Antigravity IDE** 或在原本習慣的 **VS Code / JetBrains** 安裝官方 Antigravity 外掛。",
                                                         "純終端機極速派或 Linux 伺服器操作：安裝 **Antigravity CLI（`agy`）**，打一行指令就能開工。",
                                                         "外出臨時用手機、平板或別人的電腦：直接用瀏覽器開 **antigravity.google.com**，免安裝即可跑 Remote Agents 或遙控家中電腦。"
                                                     ],
                                           "prompt":  "請幫我檢查這台電腦目前的工具環境，並介紹最適合我日常備課與網頁製作的 Antigravity 工作流程。",
                                           "tip":  "Google Workspace、Team 與企業帳號不支援舊版獨立 Antigravity IDE，請一律使用 Antigravity App、CLI 或官方 IDE 外掛。"
                                       },
                                       {
                                           "id":  "b2",
                                           "title":  "帳號方案與模型選配：一次搞懂 Neon、Helium 與 Orchestrator",
                                           "duration":  "6 分鐘",
                                           "goal":  "看懂模型選單背後的定位，把配額花在刀口上，不再盲目亂切。",
                                           "steps":  [
                                                         "免費版與 Google AI Plus：預設主力是 **Gemini Helium**（高速全能、512K 上下文）與 **Gemini Hydrogen**。",
                                                         "付費 Google AI Pro / Ultra：解鎖旗艦推理 **Gemini Neon**、**Gemini Carbon**、**Claude 5.5** 以及最強神技 **Orchestrator**。",
                                                         "日常 80% 任務直接選 **Orchestrator**：它不是簡單路由器，而是讓旗艦模型先讀檔寫計畫並驗收，再由高速模型執行改檔與測試，出錯會自動交回旗艦模型重排！",
                                                         "遇到超複雜架構設計或頑強 Bug，再切到 **Gemini Neon (High / Extra)** 全程滿血深度思考。"
                                                     ],
                                           "prompt":  "我想比較這個教學單元的兩種互動設計方案，請先列出優缺點與實作步驟，等我確認後再動手寫程式。",
                                           "tip":  "在桌面版 Antigravity App (v2.38.0+) 中，個人帳號也可到 Settings \u003e Models \u003e API Keys 填入自己的 Google AI Studio API Key（僅套用於本機對話，雲端 Remote 對話仍走方案配額）。"
                                       },
                                       {
                                           "id":  "b3",
                                           "title":  "建立第一個 Project（專案）與搞懂 Local vs Worktree",
                                           "duration":  "7 分鐘",
                                           "goal":  "善用 Project 管理多資料夾與獨立權限，避免代理改錯別人的檔案。",
                                           "steps":  [
                                                         "點擊左側欄 **Projects** 旁的 `+`（或對話框專案選單 \u003e **New Project**），可選擇 **This Computer**（掛載本機資料夾）或 **Remote**（掛載 GitHub / Google Drive）。",
                                                         "一個 Project 可以同時掛載**多個資料夾**（例如把教材素材夾 + 網站輸出夾放進同一個專案），且每個專案都有獨立的權限設定。",
                                                         "啟動新對話時會看到 Worktree 模式：**Local Mode** 直接修改目前資料夾（日常最直覺）；**New Worktree Mode** 會開獨立 Git 分支副本，適合同時派 2～3 個代理平行開發不打架。",
                                                         "若你是做教學、企劃、知識工作，可在 Settings 切換為 **Knowledge Work** 介面，系統會隱藏複雜的 Git Worktree 選項，畫面更清爽。"
                                                     ],
                                           "prompt":  "請先掃描這個專案資料夾的結構，告訴我目前有哪些重要檔案，先不要修改任何東西。",
                                           "tip":  "開啟陌生下載的專案資料夾時，Antigravity 會自動啟動 Workspace Trust（受限模式），確認安全後再點 Trust，防止惡意 repo 偷跑腳本。"
                                       },
                                       {
                                           "id":  "b4",
                                           "title":  "第一次高命中率提問：@ 引用、截圖拖拉與 Artifacts 閱讀",
                                           "duration":  "8 分鐘",
                                           "goal":  "學會給 AI 精準上下文，讓第一次產出就接近成品水準。",
                                           "steps":  [
                                                         "在對話框輸入 `@`，可以直接點選特定**檔案、資料夾、歷史對話、終端機或 MCP 工具**，比口頭描述檔案位置準確十倍。",
                                                         "遇到畫面跑版或參考靈感，直接把**截圖、PDF、參考設計圖**拖進對話框（或 Ctrl+V 貼上），Antigravity 會直接「看懂」圖片內容。",
                                                         "給出「目標 + 受眾 + 輸出形式 + 驗收標準」四要素，例如：「做一個給國中生看的畢氏定理互動頁，要有可拖曳邊長的直角三角形動畫與 3 題隨堂測驗」。",
                                                         "右側 **Overview / Side Panel** 會自動整理本次產出的 Artifacts（報告、計畫、網頁預覽、修改差異），點開即可視覺化審查與加註意見。"
                                                     ],
                                           "prompt":  "@index.html 請幫我優化這頁的手機版排版，讓上方導覽列在寬度小於 768px 時自動摺疊，並保留原本的深色玻璃質感。",
                                           "tip":  "如果覺得代理跑偏了，隨時可以直接打斷輸入新指示，或善用 `/btw` 先在旁支確認而不打亂主進度。"
                                       }
                                   ]
                   },
                   {
                       "id":  "intermediate",
                       "level":  "Level 2",
                       "badge":  "進階實戰",
                       "icon":  "🚀",
                       "color":  "#3b82f6",
                       "tagline":  "掌握斜線指令組合技、安全沙盒與內建瀏覽器，讓效率直接翻倍",
                       "modules":  [
                                       {
                                           "id":  "i1",
                                           "title":  "神級組合技：`/plan /grill-me` 先訪談對齊再動工",
                                           "duration":  "8 分鐘",
                                           "goal":  "徹底告別「AI 做半天卻不是我要的」窘境，先花 2 分鐘對齊，省下 2 小時返工。",
                                           "steps":  [
                                                         "Antigravity 支援**串接多個斜線指令**！只要在訊息開頭連打 `/plan /grill-me` 加上你的任務目標即可。",
                                                         "代理會先用選擇題逐一問你關鍵決策（例如配色風格、互動深度、檔案存放位置），每題都幫你排好「(Recommended) 推薦選項」，你只要點點點就答完。",
                                                         "訪談結束後，代理會產出一份結構化的 **Implementation Plan（實作計畫 Artifact）**，確認無誤再點核准開工。",
                                                         "這種先規劃後執行的節奏，是所有高手在處理複雜任務時的標準起手式。"
                                                     ],
                                           "prompt":  "/plan /grill-me 幫我把這份國中理化單元筆記，做成一個有實驗模擬器與即時測驗的互動教學網頁",
                                           "tip":  "你也可以把自訂 Skill 與內建指令串接使用，例如先 `/plan` 再接你的專屬技能名稱。"
                                       },
                                       {
                                           "id":  "i2",
                                           "title":  "權限政策與終端沙盒（Terminal Sandbox）：安全全速飆車",
                                           "duration":  "7 分鐘",
                                           "goal":  "在「不怕 AI 亂刪檔案」與「不要每 5 秒就按一次確認」之間找到黃金平衡。",
                                           "steps":  [
                                                         "打開 **Settings \u003e Permissions**，可分別設定 **This Computer（本機）** 與 **Remote（雲端）** 的權限預設。",
                                                         "本機日常推薦 **Request Review**（搭配開啟 **Terminal Sandbox**）：安全指令在沙盒內自動放行，涉及沙盒外或高風險操作才跳出來問你。",
                                                         "想更順手可選 **Auto**（系統自動評估風險，只攔截具破壞性或不可逆操作）；而雲端 Remote 環境因本身已是隔離容器，預設即為 **Always proceed (Turbo)**。",
                                                         "善用 **Command Allowlist / Denylist** 與 **Project-level Permissions**，幫單一專案微調專屬邊界。"
                                                     ],
                                           "prompt":  "請先列出這個清理腳本會影響的所有資料夾與檔案清單，等我確認清單後再執行刪除。",
                                           "tip":  "在 Antigravity App v2.42.0+ 中，Permissions 已獨立成專屬設定頁，一目了然即可檢視全域與單一專案覆寫規則。"
                                       },
                                       {
                                           "id":  "i3",
                                           "title":  "內建瀏覽器自動化（`/browser`）與點擊元素直送對話",
                                           "duration":  "8 分鐘",
                                           "goal":  "讓 AI 不只會寫網頁，還能自己打開網頁點按鈕、測 RWD、抓 console 錯誤並自我修復。",
                                           "steps":  [
                                                         "輸入 `/browser` 加上網址（含 `localhost` 開發伺服器）與驗證條件，Antigravity 會啟動專屬瀏覽器子代理自動開啟頁面操作。",
                                                         "遇到需要登入帳號的頁面，子代理會自動暫停並請你在可視視窗親自登入，登入完再接手繼續跑。",
                                                         "App v2.42.0 新絕招：在內建瀏覽器開啟元素選取器點選畫面上某個跑版區塊，按 **Add to Chat**，該元素的樣式與畫面直接飛進對話框，打一句「把這塊改對齊」就搞定！",
                                                         "支援設定 **Browser Allowlist** 限制瀏覽器子代理只能造訪信任網域。"
                                                     ],
                                           "prompt":  "/browser 開啟我剛建立的本地互動網頁，分別測試桌機版與手機版寬度，點完所有分頁與測驗按鈕，截圖確認無任何排版重疊或 Console 報錯。",
                                           "tip":  "在 Remote Agents 雲端環境裡也內建瀏覽器，在桌機瀏覽器開 antigravity.google.com 時還能即時「圍觀」雲端代理操作網頁！"
                                       },
                                       {
                                           "id":  "i4",
                                           "title":  "長對話不失憶心法：`/compact`、`/btw` 與雙對話並排",
                                           "duration":  "6 分鐘",
                                           "goal":  "避免對話太長變慢、變笨或爆 token，維持整場專案清晰流暢。",
                                           "steps":  [
                                                         "當同一場對話進行很久、任務切到下一個階段時，輸入 `/compact` 加上你最想保留的重點，AI 會把歷史濃縮成精準摘要檢查點。",
                                                         "代理正在忙著改檔、你突然想查一個小問題？用 `/btw 你的問題`，它會在唯讀分支秒答，**不中斷主線、不佔主線記憶**。",
                                                         "利用右側 **Side Panel（側邊欄）** 同時開檔案、Diff、終端機與 Artifacts，甚至能並排開啟兩個對話同步推進不同支線。",
                                                         "大型專案搭配「三檔記憶協議」（`00_PROJECT_INIT.md`、`01_PROGRESS_LOG.md`、`02_FILE_INDEX.md`），開新對話一秒無縫接續！"
                                                     ],
                                           "prompt":  "/compact 保留目前決定的配色變數與資料結構規格，接下來我們專心實作互動測驗模組。",
                                           "tip":  "CLI 用戶可透過 `/context` 或狀態列 `ctx 42%` 即時監控上下文使用率，超過 70% 就果斷 `/compact`。"
                                       }
                                   ]
                   },
                   {
                       "id":  "remote",
                       "level":  "Level 3",
                       "badge":  "跨機與雲端",
                       "icon":  "🌐",
                       "color":  "#06b6d4",
                       "tagline":  "徹底搞懂 This Computer vs Remote、雙地兩台電腦同步與 Google Drive 最佳實戰",
                       "modules":  [
                                       {
                                           "id":  "r1",
                                           "title":  "This Computer vs Remote Agents：核心定位與 4 種遠端模式總整理",
                                           "duration":  "8 分鐘",
                                           "goal":  "一眼看穿 Antigravity 的執行位置架構，從此不再選錯模式。",
                                           "steps":  [
                                                         "先問兩個問題：**「你在哪裡打字？」** 與 **「你想讓 Antigravity 在哪裡施工？」**",
                                                         "**This Computer（本機）**：施工在你這台電腦，存取 C/D 槽資料夾、本機 Python/Blender/FFmpeg 與本機 MCP；缺點是電腦關機就停。",
                                                         "**Remote（Remote Agents，雲端）**：施工在 Google 管理的隔離雲端容器，掛載 **GitHub、Google Drive 或上傳檔**；電腦關機休眠照樣跑，手機瀏覽器也能隨時接力！（需付費 Google AI Pro / Ultra 或開啟權限的 Workspace Team/PAYG）。",
                                                         "**Remote Control（遠端遙控）**：施工仍在你家裡開著的電腦，只是你從手機或另一台電腦開 `antigravity.google.com` 遠端操作它。**Connect over SSH** 則是連到你自己的遠端 Linux 伺服器。"
                                                     ],
                                           "prompt":  "請幫我評估這個任務該用 This Computer 還是 Remote Agents：我需要定期整理 Google Drive 上的教學簡報並更新我的 GitHub Pages 網站。",
                                           "tip":  "簡單記法：要動本機軟體/大檔用 This Computer；要關機照跑＋跨機一致用 Remote；家裡主力機開著但人在外面用 Remote Control。"
                                       },
                                       {
                                           "id":  "r2",
                                           "title":  "兩者可以互相移動嗎？專案搬移與對話接力實戰",
                                           "duration":  "6 分鐘",
                                           "goal":  "掌握本機與雲端之間的「可搬移邊界」與最順手的接力方法。",
                                           "steps":  [
                                                         "**GitHub 專案設定可以一鍵互轉**：在 App 對話框的專案選單中，在 **Remote** 底下選 **Clone from This Computer**，或在 **This Computer** 底下選 **Clone from Remote**，就能把 GitHub 專案設定複製到另一邊。",
                                                         "**進行中的單一對話紀錄無法直接互拖**：本機對話與 Remote 對話屬於完全不同的底層執行環境，無法把已開好的本機對話直接變成雲端對話（反之亦然）。",
                                                         "**無縫接力標準 SOP**：在本機完成一段落後，先執行 Git Commit/Push（或把成品存進 Google Drive），同時更新 `01_PROGRESS_LOG.md`；到雲端 Remote 開新對話只要說「請先讀取 `01_PROGRESS_LOG.md` 接續工作」即可 100% 接棒！",
                                                         "在多個 **Remote 專案** 之間，則可直接對對話按右鍵選 **Move to Project** 或直接拖曳歸類。"
                                                     ],
                                           "prompt":  "請幫我把目前的進度、已完成檔案與下一步計畫更新到 01_PROGRESS_LOG.md，並整理好 git commit 訊息，方便我切換到另一台電腦或 Remote 環境無縫接續。",
                                           "tip":  "Remote 專案若要直接上傳本機臨時檔案，單檔上限 8 MiB、單專案上限 50 檔 / 100 MiB、總帳號 2 GiB，會保存在雲端 `/home/antigravity/upload`。"
                                       },
                                       {
                                           "id":  "r3",
                                           "title":  "兩地兩台電腦 × Google Drive（lohas007@gmail.com）零衝突同步架構",
                                           "duration":  "10 分鐘",
                                           "goal":  "建立「純文件走 Drive／程式碼走 Git／規則抽離同步」的黃金雙機架構，從此兩地切換零痛感。",
                                           "steps":  [
                                                         "**情境 1｜教案、簡報、文件、圖片（無 .git）**：最省力是直接開 **Remote 專案掛載 Google Drive**（登入同一帳號，兩台電腦看到 100% 一樣的對話與雲端檔案）；若需用本機軟體（Word/Python），兩台電腦皆安裝 Google Drive 桌面版登入 `lohas007@gmail.com` 並同步固定資料夾。",
                                                         "**情境 2｜程式與互動網頁專案（含 .git / node_modules）**：**嚴禁直接放進 Google Drive 同步！**（會引發 `.git/index.lock` 損毀與萬檔同步卡死）。一律用 **GitHub** 同步，換電腦只要 `git pull` 兩秒完成！",
                                                         "**情境 3｜個人 Rules 與 Skills 跨機一致**：Remote 端請到 **Plugins \u003e Skills \u003e + Add Skill** 上傳個人技能，並在 GitHub Repo 根目錄放 `AGENTS.md` / `.agents/skills/`；本機端則把純文字規則與 Skills 整理成同步包（放私人 GitHub Repo 或 Drive 備份夾），切勿直接把整個 `%USERPROFILE%\\.gemini` 系統目錄放進 Google Drive！",
                                                         "**情境 4｜臨時在 B 地想叫 A 地電腦做事**：在 A 地開機時啟用 **Remote Control**，B 地直接開瀏覽器 `antigravity.google.com` 遙控操作。"
                                                     ],
                                           "prompt":  "幫我寫一支 Windows PowerShell 同步腳本，可以把我放在 Google Drive 的純文字 Antigravity 自訂 Skills 與 Rules 安全複製到本機 %USERPROFILE%\\.gemini\\config\\，且會自動備份舊檔。",
                                           "tip":  "黃金口訣：「文件素材放 Drive、程式碼與網頁放 GitHub、系統快取 `.gemini` 絕不進 Drive」。守住這三條，雙機永遠零災難！"
                                       },
                                       {
                                           "id":  "r4",
                                           "title":  "Remote Agents 進階武裝：`/env-setup`、Network Secrets 與 Windows 遠端常駐",
                                           "duration":  "8 分鐘",
                                           "goal":  "讓雲端環境每次啟動自動裝好套件，且安全管理 API 金鑰不外洩。",
                                           "steps":  [
                                                         "每次新的 Remote 對話都會在乾淨雲端環境啟動，輸入 `/env-setup` 讓代理自動偵測專案依賴並生成 `.agents/environment.json`（含 `install` 與背景 `terminals` 啟動指令）。",
                                                         "API 金鑰絕不要寫死在腳本裡！到 **Settings \u003e Environment** 設定 **Network Secrets**（金鑰完全不進入容器，由代理層僅在發送至指定主機的 HTTP 請求時自動注入）或 **Environment Variables**。",
                                                         "想讓家中 Windows 電腦開機就自動可被遠端遙控：以**系統管理員身分**開啟 PowerShell 執行 `agy remote-control start --name \"home-pc\"`，會註冊為 Windows 排程服務，開機免登入就能連！",
                                                         "把 `antigravity.google.com` 加到手機主畫面，代理跑完任務或需要你批核時還會推播通知你。"
                                                     ],
                                           "prompt":  "/env-setup 請檢查這個 GitHub 倉庫需要的執行環境與套件，幫我建立 .agents/environment.json 讓每次 Remote 對話自動就緒。",
                                           "tip":  "在 Windows 上若只用一般權限跑 `agy remote-control start`，重開機後必須先登入桌面才會恢復連線；要真正開機常駐請用系統管理員權限執行一次。"
                                       }
                                   ]
                   },
                   {
                       "id":  "pro",
                       "level":  "Level 4",
                       "badge":  "專業大師",
                       "icon":  "⚡",
                       "color":  "#a855f7",
                       "tagline":  "打造專屬 Rules / Skills / MCP 生態，指揮多代理軍團與自動排程",
                       "modules":  [
                                       {
                                           "id":  "p1",
                                           "title":  "Rules、Skills 與 `/learn`：讓 AI 越用越懂你的專屬大腦",
                                           "duration":  "9 分鐘",
                                           "goal":  "不再每次對話重複交代語氣、格式與規範，讓 Antigravity 永久記住你的專業標準。",
                                           "steps":  [
                                                         "**Rules（規則）**：每次對話自動生效的鐵律（例如一律使用台灣繁中、開頭先給重點摘要、專案檔案存放位置）。專案級放根目錄 `AGENTS.md` / `GEMINI.md`，全域放個人設定。",
                                                         "**Skills（技能）**：按需載入的專業 SOP 說明書（資料夾內含 `SKILL.md`），例如「SOIL 教學簡報工作流」「國中數學段考命題」「原理解說動畫」，只有命中需求時才載入，完全不浪費平時 Context！",
                                                         "**`/learn` 自動進化術**：每當你在對話中教會 AI 一個好方法或糾正一個錯誤，直接輸入 `/learn`，它會自動幫你起草規則或技能提案，點核准立刻升級！",
                                                         "善用 `/agy-customizations` 隨時請代理幫你除錯、重構或打包自己的 Rules、Skills 與 Hooks。"
                                                     ],
                                           "prompt":  "/learn 把剛剛這套互動網頁的版面規範與自動更新 JSON 結構，整理成一份可重複使用的 Skill 草案給我看。",
                                           "tip":  "所有安裝好的 Skills 都會自動出現在 `/` 選單中（輸入 `/技能名稱` 即可直接觸發），若不想顯示在選單可在 `SKILL.md` 加上 `disable-slash-command: true`。"
                                       },
                                       {
                                           "id":  "p2",
                                           "title":  "Plugins Marketplace 與 MCP：把 Gmail、Drive、Canva、Notion 全接上",
                                           "duration":  "8 分鐘",
                                           "goal":  "打破聊天視窗邊界，讓代理直接操作你的真實生產力工具鏈。",
                                           "steps":  [
                                                         "點擊左側欄 **Plugins \u003e Marketplace**，一鍵安裝官方與合作夥伴外掛（Google Drive、Gmail、Google Calendar、Notion、Canva、GitHub、Firebase、Figma 等）。",
                                                         "支援 OAuth 的外掛點 `+ Add` 會自動跳出安全授權視窗，甚至支援同一個服務綁定多個帳號（例如個人帳號＋工作帳號）。",
                                                         "需要串接自訂資料庫或內部系統時，透過 **MCP（Model Context Protocol）** 接上本機 `stdio` 或遠端 `Streamable HTTP` 伺服器。",
                                                         "想要 MCP 工具回傳的不只是純文字而是互動圖表／面板？深入探索 **MCP Apps**（輸入 `/mcp-app-development`）。"
                                                     ],
                                           "prompt":  "/plugin 幫我查看目前有哪些 Google Workspace 相關外掛，並說明安裝後可以幫我做到哪些自動化工作流。",
                                           "tip":  "在 Remote Agents 雲端對話中，透過 Marketplace 安裝的雲端 OAuth 外掛（GitHub、Drive、Docs、Gmail 等）同樣可用，憑證會加密保存於雲端！"
                                       },
                                       {
                                           "id":  "p3",
                                           "title":  "多代理指揮學：Subagents vs `/swarm` vs `/boost` vs `/teamwork` vs `/run-workflow`",
                                           "duration":  "10 分鐘",
                                           "goal":  "像總監一樣調度多位 AI 代理，針對不同任務挑選最精準的多代理編隊。",
                                           "steps":  [
                                                         "**Subagents（背景子代理）**：單純要把獨立子任務丟去背景跑（例如請 `research` 子代理查整個程式碼庫，或請 `browser` 子代理驗收網頁）。",
                                                         "**`/swarm`（蜂群協作，全方案可用！）**：把大任務拆給多位具名工人（各自獨立 workspace 不衝突），大家在**共用留言板**溝通，最後由專屬 Verifier 驗收成果，還能開視覺化 Swarm 面板監看進度。",
                                                         "**`/boost`（付費）**：針對高難度單一核心問題（棘手 Bug、演算法、深層研究），從多個視角深度思考並交叉驗證。",
                                                         "**`/teamwork`（付費）與 `/run-workflow`（全方案）**：`/teamwork` 適合跨天大專案團隊；當你需要「用 Python 程式精確控制平行扇出（fan-out）與多階段管線（pipeline）」時，就用 `/run-workflow`！"
                                                     ],
                                           "prompt":  "/swarm 把這份 6 章的教學網站內容拆成 3 位作者平行撰寫各章範例與測驗題，並指派 1 位 verifier 逐一驗證 JSON 語法與所有互動按鈕。",
                                           "tip":  "記住黃金準則：單一難題用 `/boost`；多份平行改檔＋驗收用 `/swarm`；結構化程式批次扇出用 `/run-workflow`。"
                                       },
                                       {
                                           "id":  "p4",
                                           "title":  "全自動運轉：雲端 Automations、Hooks 與本教學網「自動跟進新版」秘技",
                                           "duration":  "8 分鐘",
                                           "goal":  "把重複性工作交給排程與鉤子（Hooks），甚至讓本教學網站永遠自動跟上 Antigravity 官方最新版！",
                                           "steps":  [
                                                         "**雲端 Automations**：輸入 `/automation` 設定每週或每日排程任務；在 Remote 環境裡就算你電腦關機，它也會準時起床執行並把結果整理好等你驗收。",
                                                         "**Hooks（生命週期鉤子）**：在代理寫入檔案前／後或執行指令時自動觸發檢查腳本（例如自動跑 Linter、阻擋敏感金鑰提交），建立銅牆鐵壁級品質防線。",
                                                         "**Antigravity Python SDK**：需要把 Antigravity 嵌入你自己的應用程式或 CI/CD？使用官方 `antigravity-sdk-python`，還支援離線本機跑 Gemma 4 / Ollama！",
                                                         "**本教學網隨時更新機制**：本網站將「版本與內容資料（`data/guide-data.json`）」與網頁排版完全分離，直接對接官方 `antigravity.google/api/releases.json` 與 `learning-index.json`——支援 GitHub Actions 自動定時同步、本機 `sync-latest.ps1` 一鍵更新，以及隨時叫 Antigravity 讀取新文件擴充章節！"
                                                     ],
                                           "prompt":  "/automation 每週一早上 9:00 讀取 https://antigravity.google/api/releases.json，若有新版本推出就自動摘要重點並更新我的 Antigravity 教學網站。",
                                           "tip":  "點本頁右上角「🔄 版本同步中心」隨時查看最新官方版本號與一鍵更新指令！"
                                       }
                                   ]
                   }
               ],
    "quiz":  [
                 {
                     "q":  "你人在外面只有手機，想讓 Antigravity 在你筆電關機的狀態下，讀取你的 GitHub 倉庫與 Google Drive 教材並完成網頁修改，應該選哪種模式？",
                     "options":  [
                                     "This Computer（本機執行）",
                                     "Remote（Remote Agents 雲端代理）",
                                     "Remote Control（遠端遙控）",
                                     "Connect over SSH"
                                 ],
                     "answer":  1,
                     "explain":  "Remote Agents 運行在 Google 管理的隔離雲端環境，支援直接掛載 GitHub 與 Google Drive，且不依賴本機開機，筆電關機也能透過手機瀏覽器 antigravity.google.com 繼續推進！"
                 },
                 {
                     "q":  "你常在兩地兩台電腦工作，且都用 lohas007@gmail.com 的 Google Drive。下列哪個做法最容易導致檔案損毀或同步災難，絕對應該避免？",
                     "options":  [
                                     "把教案 PPT、PDF 與素材圖片放在 Google Drive 同步",
                                     "在 Remote 專案直接掛載 Google Drive 資料夾作為 Resource",
                                     "把含有 .git 與 node_modules 的程式專案，以及整個 .gemini 系統資料夾直接丟進 Google Drive 同步",
                                     "程式專案用 GitHub 同步，文件素材用 Google Drive 同步"
                                 ],
                     "answer":  2,
                     "explain":  "Google Drive 同步 .git（容易鎖死損毀 .git/index.lock）、node_modules（上萬小檔拖垮同步）與 .gemini（含本機快取與憑證鎖檔）極易引發衝突！黃金法則是：文件走 Drive、程式走 GitHub、規則/Skills 抽離純文字同步。"
                 },
                 {
                     "q":  "關於 This Computer（本機）與 Remote（雲端）之間的「互相移動」，以下敘述何者完全正確？",
                     "options":  [
                                     "可以把進行到一半的本機對話直接拖曳轉換成 Remote 雲端對話",
                                     "兩者完全無法互通，專案必須從零手動重設",
                                     "GitHub 專案設定可用「Clone from This Computer / Clone from Remote」一鍵互轉，但單一進行中的對話無法直接互拖，需靠 Git/Drive 與進度檔開新對話接力",
                                     "只有免費版帳號可以互相移動"
                                 ],
                     "answer":  2,
                     "explain":  "官方支援對 GitHub 專案使用 Clone from This Computer / Clone from Remote 複製專案設定；但本機與雲端對話屬不同執行環境，無法直接拖移單一對話，最佳解法是推送 Git 變更＋更新 01_PROGRESS_LOG.md 接力。"
                 },
                 {
                     "q":  "選擇模型時，為什麼官方推薦日常開發優先使用「Orchestrator」？",
                     "options":  [
                                     "因為它完全免費且沒有限制",
                                     "它會先由旗艦模型規劃與驗收，交由高速執行模型改檔與跑測試，遇到卡關還會自動交回旗艦模型修正計畫",
                                     "它只會把所有問題隨機丟給一個模型回答",
                                     "它只能在終端機 CLI 使用，App 不能用"
                                 ],
                     "answer":  1,
                     "explain":  "Orchestrator 不是單純的前置路由器，而是讓規劃模型（如 Neon / Carbon / Claude Opus 5.5）與執行模型（如 Helium / Hydrogen）在同一個任務中來回交接協作，兼具頂規品質與極高速度！"
                 },
                 {
                     "q":  "你想要在動工前先讓 AI 用選擇題釐清所有模糊需求，並產出可審閱的實作計畫，應該輸入哪個組合指令？",
                     "options":  [
                                     "/compact /btw",
                                     "/plan /grill-me",
                                     "/goal /schedule",
                                     "/diff /usage"
                                 ],
                     "answer":  1,
                     "explain":  "Antigravity 支援串接多個斜線指令！`/plan /grill-me` 會先逐題訪談對齊設計決策（附推薦答案），再把共識整理成正式實作計畫供你核准。"
                 },
                 {
                     "q":  "代理正在執行一個大型重構任務，你突然想確認某個函式寫在哪個檔案，但不想打斷代理、也不想把這個小問題塞進主對話歷史，該用哪個指令？",
                     "options":  [
                                     "/btw",
                                     "/swarm",
                                     "/learn",
                                     "/env-setup"
                                 ],
                     "answer":  0,
                     "explain":  "`/btw` 會在唯讀旁支快速回答你的疑問，完全不會中斷正在跑的主任務，也不會污染主對話的 Context Window！"
                 }
             ]
};
