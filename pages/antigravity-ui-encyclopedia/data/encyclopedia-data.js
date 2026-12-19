window.AGY_ENCYCLOPEDIA = {
    "meta":  {
                 "title":  "Antigravity 最新版擬真介面 × 全方位功能百科全書",
                 "appVersion":  "2.42.0",
                 "cliVersion":  "1.5.30",
                 "ideVersion":  "2.10.0",
                 "latestModel":  "Gemini Helium",
                 "lastSyncedAt":  "2026-12-19",
                 "officialDocsCount":  162,
                 "releasesContentHash":  "sha256:4c6e93c23859eb7c1c0c0b97b168fccebb729faf7dd9e1e96ba681e9f48042be"
             },
    "tourOrder":  [
                      "layout-switch",
                      "new-chat",
                      "runtime-switch",
                      "projects",
                      "attach-btn",
                      "slash-btn",
                      "model-picker",
                      "voice-btn",
                      "artifact-card",
                      "browser-tab",
                      "plugins-nav",
                      "settings-nav"
                  ],
    "hotspots":  {
                     "cmd-palette":  {
                                         "id":  "cmd-palette",
                                         "zone":  "頂部工具列",
                                         "name":  "全域搜尋與指令面板",
                                         "enName":  "Search \u0026 Command Palette",
                                         "shortcut":  "Ctrl + K / Ctrl + P",
                                         "badge":  "必學效率王",
                                         "view":  "chat",
                                         "plain":  "就像電腦裡的「任意門」！不用翻資料夾或找選單，按一下就能秒搜所有過去的對話、檔案、專案或軟體設定。",
                                         "pro":  "整合 Conversations (Ctrl+K)、Files (Ctrl+P)、Commands (Ctrl+Shift+P) 與 Projects (Ctrl+Shift+K) 四大索引，支援全文檢索過往所有對話內容。",
                                         "bullets":  [
                                                         "忘記上週在哪場對話整理過資料？按 Ctrl+K 打兩個關鍵字一秒找回來。",
                                                         "想直接跳去某個檔案或設定項目，打字就能直達，雙手不用離開鍵盤。",
                                                         "Commands 分類還會直接顯示每個功能的鍵盤快捷鍵，是最好的內建速查表。"
                                                     ],
                                         "exampleLabel":  "實戰用法示範",
                                         "example":  "按下 Ctrl + K → 輸入「國中數學」→ 立刻列出所有包含這組字的歷史對話，按 Enter 直接接續！",
                                         "tip":  "如果只想找設定項目，直接按 Ctrl + Alt + ,（macOS 為 Option + Cmd + ,）就能直奔設定搜尋框。"
                                     },
                     "layout-switch":  {
                                           "id":  "layout-switch",
                                           "zone":  "頂部工具列 / Settings",
                                           "name":  "介面模式切換（知識工作 vs 軟體工程）",
                                           "enName":  "Interface Layout (Knowledge Work / Software Engineering)",
                                           "shortcut":  "Settings \u003e General \u003e Interface Layout",
                                           "badge":  "✨ 新手救星",
                                           "view":  "chat",
                                           "plain":  "討厭畫面上滿滿工程師專有名詞（Git、終端機、程式碼差異）？切到「Knowledge Work（知識工作）」一秒變清爽，只留對話、文件與成品！",
                                           "pro":  "v2.30.0+ 個人帳號專屬切換，即時生效免重啟。底層模型、Skills、Rules、Plugins 與 MCP 完全一致，只改變 UI 呈現的開發者控制項。",
                                           "bullets":  [
                                                           "Knowledge Work 模式：隱藏 Git Worktree、終端機與程式碼 Diff，權限詢問也會翻譯成好懂的白話摘要。",
                                                           "Software Engineering 模式：完整展開 Git 分支/Worktree、Review 差異審查、Terminal、Subagents 與 MCP 清單。",
                                                           "點一下模擬器上方的切換開關，你可以立刻親眼看到兩種介面的即時變化！"
                                                       ],
                                           "exampleLabel":  "建議設定策略",
                                           "example":  "備課、寫企劃、整理報告時切到「Knowledge Work」畫面超乾淨；要寫網站或除錯程式時再切回「Software Engineering」。",
                                           "tip":  "即使切到 Knowledge Work 極簡介面，你原本安裝的 Skills、規則與外掛依然在背景 100% 運作，完全不會失效！"
                                       },
                     "split-view":  {
                                        "id":  "split-view",
                                        "zone":  "頂部工具列",
                                        "name":  "雙對話並排分割視窗",
                                        "enName":  "Split View (Split Right / Down)",
                                        "shortcut":  "Ctrl + D / Ctrl + Shift + D",
                                        "badge":  "多工神器",
                                        "view":  "chat",
                                        "plain":  "把畫面切一半，左邊叫 AI 寫簡報、右邊同時叫另一場對話查資料或校稿，兩邊互不打擾、一次看兩件事！",
                                        "pro":  "支援水平分割 (Split Right, Ctrl+D) 與垂直分割 (Split Down, Ctrl+Shift+D)，每個窗格擁有獨立的 Overview 面板與專案脈絡。",
                                        "bullets":  [
                                                        "可對側邊欄任何既有對話點「⋯ \u003e Split」，直接把舊對話叫出來跟新對話對照。",
                                                        "每個分屏都有獨立的送出與監控，適合同時推進兩條獨立支線任務。",
                                                        "看完想關閉單邊窗格，按窗格右上角 X 或 Ctrl+W 即可。"
                                                    ],
                                        "exampleLabel":  "日常應用場景",
                                        "example":  "左邊開「教學簡報製作」對話，按 Ctrl+D 在右邊開「段考題目設計」對話，邊做簡報邊對照考點。",
                                        "tip":  "若螢幕較窄，系統會自動收合 Overview 面板以保留閱讀空間，滑鼠移到窗格頂部工具列就會浮現。"
                                    },
                     "new-chat":  {
                                      "id":  "new-chat",
                                      "zone":  "左側導覽欄",
                                      "name":  "開新對話（New Conversation）",
                                      "enName":  "New Conversation",
                                      "shortcut":  "Ctrl + N",
                                      "badge":  "最常用起點",
                                      "view":  "chat",
                                      "plain":  "每次要換一個全新主題做事，就按這裡開一張乾淨的白紙，讓 AI 不會把上一個任務的內容混在一起！",
                                      "pro":  "在專案內開新對話會繼承該專案的資料夾、權限與規則；若在專案外開啟則成為 Standalone Conversation（獨立暫存目錄）。",
                                      "bullets":  [
                                                      "一個任務開一場對話，AI 記憶最清楚、回答最精準，也最省配額。",
                                                      "開新對話時可自由選擇要在「This Computer（本機）」還是「Remote（雲端）」執行。",
                                                      "對話太長變慢時，除了開新對話，也能在原對話輸入 /compact 濃縮記憶。"
                                                  ],
                                      "exampleLabel":  "開新對話萬用第一句",
                                      "example":  "你好！我今天想做一份給國中生看的單元重點整理，請先給我 3 種呈現方式讓我選，我說 OK 你再動手做。",
                                      "tip":  "不想中斷目前這場對話、只是想順口問一個小問題？別開新對話，直接打 `/btw 你的問題` 就能旁問秒答！"
                                  },
                     "projects":  {
                                      "id":  "projects",
                                      "zone":  "左側導覽欄",
                                      "name":  "專案管理（Projects）",
                                      "enName":  "Projects (Local / Remote / SSH)",
                                      "shortcut":  "Ctrl + ;",
                                      "badge":  "整理核心",
                                      "view":  "chat",
                                      "plain":  "就像你的「分類資料夾櫃」！把相關檔案放進同一個專案，AI 打開這個專案就只會看裡面的東西，不會亂動別處的檔案。",
                                      "pro":  "支援單一專案同時掛載「多個本機資料夾」、具備獨立的 Project Settings 與權限邊界；Remote 專案則掛載 GitHub、Google Drive 與上傳檔。",
                                      "bullets":  [
                                                      "點旁邊的 `+` 可新建「This Computer 本機專案」「Remote 雲端專案」或「SSH 遠端 Linux 專案」。",
                                                      "可以把「教材素材夾」＋「網站輸出夾」放進同一個專案，AI 跨資料夾協作零阻礙。",
                                                      "對既有 Remote 對話可直接拖曳或右鍵「Move to Project」整理歸類。"
                                                  ],
                                      "exampleLabel":  "如何用 Projects 實現雙地同步？",
                                      "example":  "點 Projects 旁的「+」→ 選「Remote」→ 點「+ Add Resource」掛載你的 Google Drive 資料夾（lohas007@gmail.com）或 GitHub 倉庫，兩台電腦打開立刻同步！",
                                      "tip":  "GitHub 專案可用選單裡的 `Clone from This Computer` 或 `Clone from Remote` 一鍵在本機與雲端之間複製專案設定。"
                                  },
                     "automations-nav":  {
                                             "id":  "automations-nav",
                                             "zone":  "左側導覽欄",
                                             "name":  "自動化排程（Automations）",
                                             "enName":  "Scheduled Automations",
                                             "shortcut":  "/automation",
                                             "badge":  "✨ v2.42.0 升級",
                                             "view":  "automations",
                                             "plain":  "幫 AI 設「定時鬧鐘」！例如每週一早上 9 點自動幫你抓新聞、整資料或檢查新版，就算你電腦關機（雲端模式）它也會準時完工。",
                                             "pro":  "支援本機與 Remote 雲端排程（Cron / 一次性計時器）。v2.42.0 起在對話中提及排程會以互動卡片顯示時區、模型與一鍵啟用按鈕。",
                                             "bullets":  [
                                                             "雲端 Remote Automations 就算筆電合起來關機，時間到依然準時執行並存好結果。",
                                                             "不用自己寫複雜 cron 語法，直接在對話打 `/automation` 用白話描述時間與任務即可。",
                                                             "點進 Automations 頁籤可集中管理、暫停、立刻手動測試執行或查看歷史紀錄。"
                                                         ],
                                             "exampleLabel":  "可直接複製的排程指令",
                                             "example":  "/automation 每週一早上 8:30 幫我整理本週行事曆重點，並檢查 Antigravity 官方是否有推出新版本",
                                             "tip":  "如果只是在「目前這場對話」裡等 10 分鐘後再回頭檢查一次，用 `/schedule` 就好；要長期固定每週跑的任務請用 `/automation`。"
                                         },
                     "plugins-nav":  {
                                         "id":  "plugins-nav",
                                         "zone":  "左側導覽欄",
                                         "name":  "外掛市集與技能中心（Plugins）",
                                         "enName":  "Plugins Marketplace, Skills, Rules \u0026 MCP",
                                         "shortcut":  "/plugin",
                                         "badge":  "超能力商店",
                                         "view":  "plugins",
                                         "plain":  "就像手機的「App Store」！裝上 Google Drive、Gmail、Canva、Notion 或 GitHub 外掛，AI 就能直接幫你讀信、做設計、存雲端。",
                                         "pro":  "包含 Marketplace 與 Installed 兩大分頁。Installed 集中管理 Plugins、Skills \u0026 Rules、Custom Agents 與 MCP Servers（Knowledge Work 介面只顯示 Plugins，其餘在背景照常運作）。",
                                         "bullets":  [
                                                         "點 Marketplace 找到 Google Drive、Gmail、Calendar、Canva、Notion，按 `+ Add` 登入帳號即刻啟用。",
                                                         "在 Remote 雲端模式下，從 Plugins \u003e Skills 點 `+ Add Skill` 上傳個人技能包，換電腦照樣帶著走。",
                                                         "安裝後的 Skill 會自動出現在對話框 `/` 選單，隨時一鍵召喚你的專屬工作流。"
                                                     ],
                                         "exampleLabel":  "一鍵開啟與管理外掛",
                                         "example":  "/plugin 幫我查看目前有哪些 Google Workspace 與 Canva 外掛可以安裝，安裝後能幫我省下哪些重複工作？",
                                         "tip":  "部分外掛支援同時綁定多個帳號（例如個人帳號＋工作帳號），AI 執行時會清楚區分你要用哪一個帳號。"
                                     },
                     "settings-nav":  {
                                          "id":  "settings-nav",
                                          "zone":  "左側導覽欄",
                                          "name":  "設定中心（Settings）",
                                          "enName":  "Settings (Preferences / Agent / System)",
                                          "shortcut":  "Ctrl + ,",
                                          "badge":  "✨ v2.42.0 全新改版",
                                          "view":  "settings",
                                          "plain":  "軟體的總控制台！最新版把設定整齊分成「偏好 Preferences、代理 Agent、系統 System」三大區，還多了獨立的語音與權限專頁，找設定超好找。",
                                          "pro":  "v2.42.0 重構為 Preferences（外觀/語音/快捷鍵/通知）、Agent（模型/Orchestrator/API Key/權限/瀏覽器）與 System（一般/Remote Control/環境與網路密鑰/帳號與用量）。",
                                          "bullets":  [
                                                          "想開啟手機遠端遙控這台電腦 → 到 System \u003e General 開啟「Enable Remote Control」。",
                                                          "想在輸入框旁看到記憶容量圓環 → 到 Preferences \u003e Appearance \u003e Advanced Settings 開啟「Context and quota indicator」。",
                                                          "忘記設定在哪裡？直接按 Ctrl+F 搜尋關鍵字，一秒定位！"
                                                      ],
                                          "exampleLabel":  "新手必開 3 個貼心設定",
                                          "example":  "1. 通知音效（做完叮一聲提醒你）｜2. 切換最適合的介面模式（Knowledge Work / Software Engineering）｜3. 本機開啟 Request Review 安全沙盒",
                                          "tip":  "開啟專案時點齒輪會直接進「單一專案設定（Project Settings）」，可單獨覆寫該專案的權限與掛載資源。"
                                      },
                     "account-bar":  {
                                         "id":  "account-bar",
                                         "zone":  "左側導覽欄底部",
                                         "name":  "帳號配額與連線切換器",
                                         "enName":  "Account, Quota \u0026 Instance Switcher",
                                         "shortcut":  "Settings \u003e Models \u0026 Usage",
                                         "badge":  "✨ v2.42.0 即時刷新",
                                         "view":  "settings",
                                         "plain":  "一眼看清楚你登入哪個 Google 帳號、目前還剩多少免費／付費 AI 額度，以及在網頁版切換要操控「雲端」還是「家裡電腦」。",
                                         "pro":  "v2.42.0 起回到 App 或打開模型選單時每 5 秒自動刷新配額狀態。在 antigravity.google.com 網頁版可由此切換 Remote Conversations 與各台開啟 Remote Control 的本機電腦。",
                                         "bullets":  [
                                                         "個人 Google AI 方案顯示 5 小時與每週重置額度；企業 Workspace 方案顯示團隊共享配額或 AI Credits。",
                                                         "同一支 Google 帳號在兩台電腦與手機登入後，Remote 專案與雲端對話自動同步。",
                                                         "支援在 Settings \u003e Account 開啟「Hide name and email」，上課投影或錄教學影片時自動遮蔽個資！"
                                                     ],
                                         "exampleLabel":  "錄製教學或投影前的必開技巧",
                                         "example":  "打開 Settings \u003e Account → 勾選「Hide name and email」，投影片分享畫面時不怕曝光私人信箱！",
                                         "tip":  "把 `antigravity.google.com` 加入手機主畫面（PWA），AI 在家裡或雲端做完任務會直接傳推播通知到你手機！"
                                     },
                     "worktree-btn":  {
                                          "id":  "worktree-btn",
                                          "zone":  "對話區頂部",
                                          "name":  "工作複本模式（Local vs Worktree）",
                                          "enName":  "Worktree Selector",
                                          "shortcut":  "僅 Software Engineering 模式顯示",
                                          "badge":  "工程師防衝突",
                                          "view":  "chat",
                                          "plain":  "決定 AI 要「直接改你現在的檔案（Local）」，還是先幫你影印一份草稿副本在旁邊改（New Worktree），改滿意再合併回去。",
                                          "pro":  "針對 Git 倉庫提供 Local Mode 與 New Worktree Mode。開啟多個平行代理改同一專案時，選擇 New Worktree 可徹底避免檔案互相覆蓋衝突。",
                                          "bullets":  [
                                                          "日常簡單改東西 → 選 Local（最直覺，改完立刻看到）。",
                                                          "要做大改版或同時派 2 個 AI 平行開發 → 選 New Worktree，主資料夾完全不受干擾。",
                                                          "如果你切到「Knowledge Work」極簡介面，系統會自動隱藏這個選項、直接幫你用最單純的模式。"
                                                      ],
                                          "exampleLabel":  "什麼時候該開 New Worktree？",
                                          "example":  "想大改整個網站版型、但又怕改壞原本上線版本時，開新對話選「New Worktree」，改滿意再合併回來！",
                                          "tip":  "非 Git 的一般本機資料夾會自動以 Local 模式運作，無須額外設定。"
                                      },
                     "msg-mention":  {
                                         "id":  "msg-mention",
                                         "zone":  "對話主畫面",
                                         "name":  "精準指定檔案與圖片拖拉",
                                         "enName":  "Context Chips \u0026 Drag-Drop Media",
                                         "shortcut":  "@ 或直接拖曳／Ctrl+V",
                                         "badge":  "命中率翻倍",
                                         "view":  "chat",
                                         "plain":  "與其花三分鐘打字形容畫面長怎樣，不如直接把截圖、PDF、Word 拖進視窗，或用 `@` 點名檔案，AI 一眼就看懂！",
                                         "pro":  "支援直接貼上剪貼簿圖片、拖放多檔，以及框選回覆／Artifact 內文字後按 Ctrl+L 精準引用（Quote）追問，按 Ctrl+E 針對選取片段發起旁支提問。",
                                         "bullets":  [
                                                         "看到網頁哪裡跑版？截圖按 Ctrl+V 貼進對話框說「把紅框處調對齊」最快！",
                                                         "看 AI 寫的長文有某一段想微調？滑鼠反白那一句按 Ctrl+L，直接針對那一句下指示。",
                                                         "Remote 雲端對話單一內嵌檔案上限為 8 MiB（語音錄音不受此限）。"
                                                     ],
                                         "exampleLabel":  "一秒精準改稿示範",
                                         "example":  "@教學大綱.docx 請根據這份大綱加上我貼上的這張配色圖，幫我做出一份生動的互動教學網頁。",
                                         "tip":  "在 Artifact 或檔案預覽畫面裡，反白文字按鍵盤 `c` 就能像 Google Docs 一樣直接留註解請 AI 批次修改！"
                                     },
                     "step-pill":  {
                                       "id":  "step-pill",
                                       "zone":  "對話主畫面",
                                       "name":  "AI 思考與執行進度條",
                                       "enName":  "Worked-for Steps \u0026 Live Progress",
                                       "shortcut":  "點擊展開 / 收合明細",
                                       "badge":  "透明可控",
                                       "view":  "chat",
                                       "plain":  "讓你隨時看到助理「現在正在查哪份資料、正在做哪一步」，不用乾等焦慮；不看細節時它會自動收折成乾淨的一行。",
                                       "pro":  "Software Engineering 模式保留可展開的 `Worked for` 工具呼叫紀錄與子代理摺疊群組；Knowledge Work 模式在完成後會自動收起進度列，只留乾淨回覆與成品。",
                                       "bullets":  [
                                                       "發現 AI 走錯方向？不用等它做完，隨時可以直接打字插話或點紅色停止鈕取消。",
                                                       "預設可在 Settings \u003e General 設定「Queued messages」，選擇插話時要排隊等這步做完還是立刻送出。",
                                                       "多個連續子代理任務會自動群組收合（IDE v2.10.0 / App 同步支援），長對話依然清爽。"
                                                   ],
                                       "exampleLabel":  "中途即時修正方向",
                                       "example":  "先停一下，版面不用做三欄，改成單欄大字卡片就好，繼續往下做！",
                                       "tip":  "看到 AI 在等你的許可確認時，鍵盤按 `Alt + Enter`（macOS `Option + Enter`）就能秒速放行！"
                                   },
                     "artifact-card":  {
                                           "id":  "artifact-card",
                                           "zone":  "對話主畫面",
                                           "name":  "成品文件卡（Artifact Card）",
                                           "enName":  "Artifacts (Plan / Report / HTML Preview)",
                                           "shortcut":  "點擊直接在右側開分頁",
                                           "badge":  "視覺化交付",
                                           "view":  "chat",
                                           "plain":  "AI 做出的重要計畫書、報告、互動圖表或驗收總結，會包裝成一張漂漂亮亮的卡片，點開就能像網頁或簡報一樣舒服閱讀與加註解！",
                                           "pro":  "包含 Implementation Plan（實作計畫，附 Proceed 核准按鈕）、Walkthrough（成品導覽）與互動 HTML 預覽。v2.42.0 支援燈箱與側欄圖片游標錨點縮放與雙指平移。",
                                           "bullets":  [
                                                           "使用 `/plan` 時會先產出實作計畫卡，你可以先看內容、反白加註意見，滿意再點確認動工。",
                                                           "點一下卡片就會在右側 Side Panel 展開，左邊繼續聊天、右邊對照看文件。",
                                                           "圖片與圖表預覽支援滾輪／觸控板縮放細節，審查設計圖超方便。"
                                                       ],
                                           "exampleLabel":  "搭配計畫卡的黃金指令",
                                           "example":  "/plan 請先產出一份完整網站規劃書給我看，列出每個分頁的互動設計，等我按同意再寫程式。",
                                           "tip":  "想把單純文字概念變成超炫的互動圖解或小工具？直接輸入 `/generative_ui` 叫它做一張互動卡片！"
                                       },
                     "auto-card":  {
                                       "id":  "auto-card",
                                       "zone":  "對話主畫面",
                                       "name":  "互動排程卡片（Automation Card）",
                                       "enName":  "Interactive Automation Card",
                                       "shortcut":  "對話中自動顯示",
                                       "badge":  "✨ v2.42.0 新功能",
                                       "view":  "chat",
                                       "plain":  "最新版超貼心功能！只要對話裡建立或提到排程任務，就會直接變成一張可點擊卡片，顯示時間、時區、模型，還有一顆「一鍵啟用」開關！",
                                       "pro":  "Antigravity App v2.42.0 新增，針對已停用的本機自動化提供卡片內 inline Enable 按鈕，並附帶直連自動化詳情頁的捷徑。",
                                       "bullets":  [
                                                       "一眼核對排程時間與台北時區（Asia/Taipei）有沒有設對，不再盲猜。",
                                                       "暫時停用的自動化任務不用跳轉頁面，在卡片上按一下就能重新啟用。",
                                                       "點擊卡片標題可直接跳到 Automations 管理頁查看歷次執行紀錄。"
                                                   ],
                                       "exampleLabel":  "建立週期自動化範例",
                                       "example":  "/automation 每天早上 8:00 掃描我的 Gmail 未讀重要信件，整理成 5 點繁中今日待辦清單。",
                                       "tip":  "若希望電腦沒開也準時跑，建立排程時記得切換到 **Remote** 雲端環境並完成一次性 Google 授權！"
                                   },
                     "slash-btn":  {
                                       "id":  "slash-btn",
                                       "zone":  "底部輸入框",
                                       "name":  "斜線超能力選單（/ Commands）",
                                       "enName":  "Slash Commands \u0026 Skills Menu",
                                       "shortcut":  "輸入 / 開啟選單",
                                       "badge":  "核心必學",
                                       "view":  "chat",
                                       "plain":  "在打字框打一個 `/` 就會跳出所有內建絕招與你自己的技能！而且最棒的是可以把兩個絕招連在一起用，例如 `/plan /grill-me`！",
                                       "pro":  "涵蓋規劃（/plan、/grill-me）、委派多代理（/goal、/swarm、/boost、/teamwork、/run-workflow）、工具（/browser、/automation、/generative_ui）、輔助（/btw、/compact、/learn）與全部自訂 Skills。",
                                       "bullets":  [
                                                       "最推新手組合：`/plan /grill-me`（先用選擇題問清楚你的想法，寫好計畫再動手）。",
                                                       "最推省時指令：`/learn`（剛才教會 AI 的偏好，一句話存成永久規則）。",
                                                       "最推不打斷神技：`/btw`（主任務照跑，開一條旁支偷偷問小問題）。"
                                                   ],
                                       "exampleLabel":  "最強組合技（直接複製）",
                                       "example":  "/plan /grill-me 幫我把這課教材做成一份有互動小遊戲的複習網頁",
                                       "tip":  "完全背不起來也沒關係！只要打一個 `/` 再隨便打幾個字，選單就會自動幫你篩選並顯示中文/英文說明。"
                                   },
                     "at-btn":  {
                                    "id":  "at-btn",
                                    "zone":  "底部輸入框",
                                    "name":  "@ 指定參考資料（Mentions）",
                                    "enName":  "@ Mentions",
                                    "shortcut":  "輸入 @ 開啟清單",
                                    "badge":  "精準上下文",
                                    "view":  "chat",
                                    "plain":  "就像在 LINE 群組 `@某個人` 一樣！打 `@` 就能點名某個檔案、資料夾、甚至「上禮拜聊過的那場對話」，AI 馬上精準調閱！",
                                    "pro":  "支援引用 Files、Folders、Past Conversations（@conversation:）、Terminal Sessions、Rules 與 MCP Servers/Tools。",
                                    "bullets":  [
                                                    "不用自己複製貼上 3000 字，打 `@檔名` 直接指給 AI 讀就好。",
                                                    "想把上次對話的結論帶到新對話？輸入 `@` 搜尋舊對話標題，瞬間繼承脈絡！",
                                                    "在 Remote 雲端對話中，送出第一則訊息啟動雲端環境後，打 `@` 就能直接選雲端裡的檔案。"
                                                ],
                                    "exampleLabel":  "跨對話接力示範",
                                    "example":  "請參考 @上次的教案討論 與 @pages.json，幫我把新單元加進網站首頁。",
                                    "tip":  "同時引用「參考範例檔」＋「新素材檔」時，AI 模仿版面與風格的準確度會飆升到 95% 以上！"
                                },
                     "attach-btn":  {
                                        "id":  "attach-btn",
                                        "zone":  "底部輸入框",
                                        "name":  "附件與多媒體上傳（📎）",
                                        "enName":  "Media \u0026 File Uploads",
                                        "shortcut":  "點擊 📎 或直接拖曳進視窗",
                                        "badge":  "多模態輸入",
                                        "view":  "chat",
                                        "plain":  "把照片、截圖、PDF、音檔或簡報直接塞給 AI 看！你甚至可以手畫一張草圖拍照傳上去，叫它直接做成正式網頁！",
                                        "pro":  "支援圖片、PDF、文件、程式碼與檔案上傳。在 Remote 專案中可透過 Resources 永久上傳（單檔 ≤8 MiB、單專案 50 檔/100 MiB、總額 2 GiB，掛載於 /home/antigravity/upload）。",
                                        "bullets":  [
                                                        "截圖遇到報錯畫面？直接貼上問「這怎麼修」，比抄寫錯誤碼快十倍。",
                                                        "拍照拍下白板筆記或課本頁面，上傳後請它轉成結構化重點與互動題目。",
                                                        "大於 8 MiB 的檔案建議存到 Google Drive，再透過 Remote 專案掛載 Drive 讀取，不受上傳上限限制。"
                                                    ],
                                        "exampleLabel":  "看圖做網頁示範",
                                        "example":  "（貼上一張手繪或參考網頁截圖）請參考這張圖的排版層次與配色感，幫我做出一個繁體中文互動網頁！",
                                        "tip":  "在 Windows 按 `Win + Shift + S` 截圖後，直接回到 Antigravity 輸入框按 `Ctrl + V` 就能秒貼圖片，不用另存檔案！"
                                    },
                     "runtime-switch":  {
                                            "id":  "runtime-switch",
                                            "zone":  "底部輸入框",
                                            "name":  "執行位置切換（This Computer ⇄ Remote）",
                                            "enName":  "Runtime Switcher (Local vs Cloud)",
                                            "shortcut":  "Ctrl + .",
                                            "badge":  "⭐ 關鍵開關",
                                            "view":  "chat",
                                            "plain":  "決定助理「坐你電腦前施工（This Computer）」還是「在 Google 雲端辦公室施工（Remote）」的總開關！",
                                            "pro":  "切換本機執行與 Google 託管雲端 Remote Agents。GitHub 專案可透過 Clone from This Computer / Clone from Remote 互轉；單一進行中對話不可直接互拖，須透過 Git/Drive＋進度檔接力。",
                                            "bullets":  [
                                                            "This Computer：存取本機所有資料夾與軟體（Python/Office/Blender），全方案可用，但關電腦會中斷。",
                                                            "Remote：掛載 GitHub 與 Google Drive（如 lohas007@gmail.com），關機照跑、兩地雙機與手機 100% 同步（需付費 Pro/Ultra 或啟用之 Workspace）。",
                                                            "點一下模擬器左下角這個開關，即可體驗真實的切換選單！"
                                                        ],
                                            "exampleLabel":  "兩地兩台電腦完美同步法則",
                                            "example":  "純文件與教案 → 切到 Remote 掛載 Google Drive（零同步煩惱）；程式碼倉庫 → 走 GitHub（換機一行 git pull），絕不把 .git 放進 Drive！",
                                            "tip":  "快速記法：要動本機軟體用 This Computer；要關機續跑或雙機一致用 Remote；家裡開著主力機但人在外面用 Remote Control。"
                                        },
                     "model-picker":  {
                                          "id":  "model-picker",
                                          "zone":  "底部輸入框",
                                          "name":  "模型與思考深度選單",
                                          "enName":  "Model Selector \u0026 Thinking Level",
                                          "shortcut":  "Ctrl + /",
                                          "badge":  "2026 最新陣容",
                                          "view":  "chat",
                                          "plain":  "挑選要派哪一位「專家大腦」幫你工作！懶得選的話，付費帳號直接選 **Orchestrator**（規劃最聰明＋做事超快），免費帳號直接用 **Gemini Helium**！",
                                          "pro":  "提供 Orchestrator（雙模型自動交接協作）、Gemini Neon（旗艦 512K）、Gemini Carbon、Gemini Helium（全方案高速 512K）、Gemini Hydrogen 與 Claude Opus/Sonnet 5.5，支援 Low / Medium / High / Extra 四段思考深度。",
                                          "bullets":  [
                                                          "Orchestrator（最推薦預設）：旗艦模型先規劃與驗收，高速模型執行改檔與測試，出錯自動交回旗艦重排。",
                                                          "Gemini Neon (High / Extra)：從零設計超複雜架構或追查棘手 Bug 時開滿血思考。",
                                                          "Gemini Helium：全方案皆可用（免費／Plus 預設主力），日常寫作、整理、腳本與網頁又快又準。"
                                                      ],
                                          "exampleLabel":  "如何調整 Orchestrator 搭檔？",
                                          "example":  "到 Settings \u003e Models \u003e Orchestrator Settings，可自訂「規劃大腦（如 Gemini Neon）」與「執行快手（如 Gemini Helium）」，滑鼠移到選單上也能單場覆寫！",
                                          "tip":  "個人帳號在桌面 App (v2.38.0+) 也可於 Settings \u003e Models \u003e API Keys 填入自己的 Google AI Studio 金鑰跑本機對話。"
                                      },
                     "perm-pill":  {
                                       "id":  "perm-pill",
                                       "zone":  "底部輸入框",
                                       "name":  "安全權限模式（Permissions Preset）",
                                       "enName":  "Per-Conversation Permission Preset",
                                       "shortcut":  "Settings \u003e Permissions",
                                       "badge":  "安心防護網",
                                       "view":  "chat",
                                       "plain":  "控制助理的「授權額度」：小事自己做不用一直煩你，遇到刪檔案或重大變更才跳出來問你「可以執行嗎？」",
                                       "pro":  "三大預設：Request Review（本機預設，安全指令在 Terminal Sandbox 自動放行、沙盒外需確認）、Auto（自動評估風險僅攔截危險不可逆動作）、Always proceed / Turbo（雲端 Remote 預設，全速放行）。支援單場對話臨時覆寫。",
                                       "bullets":  [
                                                       "新手本機最安心：維持 **Request Review**（搭配開啟終端沙盒），安全又不吵。",
                                                       "想更流暢減少按確認：本機可改選 **Auto**，只會在真的有風險時暫停問你。",
                                                       "雲端 Remote 因本身在隔離雲端沙盒裡，預設為 **Turbo** 全速執行，也能獨立改回 Request Review。"
                                                   ],
                                       "exampleLabel":  "單場對話臨時切換權限",
                                       "example":  "在輸入框下方直接點權限膠囊，就能只針對「這一場對話」調整鬆緊度，完全不會改壞你的全域預設！",
                                       "tip":  "若開啟從網路下載的陌生資料夾，Antigravity 會先啟動 Workspace Trust 受限模式保護你的電腦，確認安全再點 Trust。"
                                   },
                     "quota-ring":  {
                                        "id":  "quota-ring",
                                        "zone":  "底部輸入框",
                                        "name":  "記憶空間與配額圓環",
                                        "enName":  "Context \u0026 Quota Indicator Ring",
                                        "shortcut":  "Settings \u003e Appearance \u003e Chat Layout",
                                        "badge":  "防失憶儀表板",
                                        "view":  "chat",
                                        "plain":  "顯示這場對話的「腦容量用了幾趴」！圓環變橘色（超過 80%）就代表聊太長了，該輸入 `/compact` 幫 AI 整理筆記或開新對話囉。",
                                        "pro":  "個人帳號選配功能（預設關閉，於 Appearance \u003e Advanced Settings \u003e Chat Layout 開啟）。點擊圓環可檢視 Context Window（系統指令／對話／剩餘空間拆解）與模型 5 小時／每週額度。",
                                        "bullets":  [
                                                        "平時安靜躲在送出鍵旁邊不佔空間，快滿 80% 時會自動變色提醒你。",
                                                        "點一下圓環立刻看到剩餘模型配額，不用特地跳去設定頁查。",
                                                        "搭配 `/compact` 壓縮對話後，下一輪回覆就會立刻釋放出大片綠色剩餘空間！"
                                                    ],
                                        "exampleLabel":  "看到圓環亮橘燈怎麼辦？",
                                        "example":  "/compact 請保留我們剛確定的架構與待辦清單，把前面的討論過程壓縮整理，接著往下做！",
                                        "tip":  "CLI 終端機版本（v1.5.30+）同樣會直接顯示百分比（如 `ctx 42%`），超過 70% 就建議壓縮。"
                                    },
                     "voice-btn":  {
                                       "id":  "voice-btn",
                                       "zone":  "底部輸入框",
                                       "name":  "語音輸入與對話模式（Voice）",
                                       "enName":  "Voice Mode \u0026 Dictation",
                                       "shortcut":  "Ctrl + M",
                                       "badge":  "懶人動口不動手",
                                       "view":  "chat",
                                       "plain":  "不想打字？按一下麥克風直接用講的！像跟真人同事口頭交代事情一樣，講完直接幫你轉成精準文字甚至開工！",
                                       "pro":  "v2.42.0 於 Settings 新增獨立 Voice 設定專頁。支援 Ctrl+M 開始/停止語音輸入、Alt+M 靜音麥克風、Alt+Shift+M 靜音喇叭；CLI 亦支援 /voice 聽寫與對話。",
                                       "bullets":  [
                                                       "構思教案、想文案或長篇需求時，直接口述比打字快三倍，AI 會自動幫你把口語整理成條理。",
                                                       "v2.42.0 可在 Settings \u003e Voice 單獨選擇麥克風裝置與語音互動偏好。",
                                                       "語音錄音不受 Remote 8 MiB 檔案上傳限制。"
                                                   ],
                                       "exampleLabel":  "口頭交代任務示範",
                                       "example":  "（按 Ctrl + M 說）「幫我把剛剛貼的這篇文章整理成五個重點，然後順便幫我出三題給國中生暖身用的選擇題。」",
                                       "tip":  "部分方案需按住 `Ctrl + M` 說話、放開即送出；可在 Settings \u003e Voice 調整你的慣用收音方式。"
                                   },
                     "overview-panel":  {
                                            "id":  "overview-panel",
                                            "zone":  "右側輔助區",
                                            "name":  "對話總覽清單（Overview Panel）",
                                            "enName":  "Overview Panel",
                                            "shortcut":  "Ctrl + Alt + O",
                                            "badge":  "成果收納盒",
                                            "view":  "chat",
                                            "sideTab":  "overview",
                                            "plain":  "這場對話生出來的所有「成品、檔案、連結、背景任務」通通自動收在這裡！再也不用在長長對話海裡往上滑半天找檔案。",
                                            "pro":  "頂部提供 Review、Files、Terminal、Plugins 四大快速入口；下方自動歸類 Subagents、Background Tasks、Goals、Documents、Artifacts、Links、Pull Requests 等區塊，支援右上角「⋯ Customize Sections」自訂顯示項目。",
                                            "bullets":  [
                                                            "一鍵點開本次所有 Artifacts（計畫書、報告、網頁預覽）與 Documents（PDF/Office/Google Workspace 連結）。",
                                                            "背景任務（Background Tasks）與子代理（Subagents）的即時狀態一目了然，點一下就能進去看過程或取消。",
                                                            "在 Knowledge Work 極簡介面下，會自動隱藏 Review 與 Terminal，專注顯示文件、成品與連結。"
                                                        ],
                                            "exampleLabel":  "找不到剛剛 AI 做的檔案？",
                                            "example":  "按下 Ctrl + Alt + O 打開右側 Overview 面板 → 點「Artifacts」或「Documents」一秒直達！",
                                            "tip":  "點右上角「⋯ Customize Sections」可以把平常用不到的區塊勾掉，讓你的總覽清單更簡潔。"
                                        },
                     "side-artifacts":  {
                                            "id":  "side-artifacts",
                                            "zone":  "右側側邊分頁",
                                            "name":  "成品預覽與留言審查（Artifacts Tab）",
                                            "enName":  "Side Panel — Artifacts \u0026 Lightbox",
                                            "shortcut":  "Ctrl + Shift + B / Ctrl + Shift + M 最大化",
                                            "badge":  "✨ v2.42.0 縮放升級",
                                            "view":  "chat",
                                            "sideTab":  "artifacts",
                                            "plain":  "左邊跟 AI 聊天、右邊直接看成品！文章、網頁、圖片通通開在右側分頁，還能像批改作文一樣直接反白加留言！",
                                            "pro":  "支援多頁籤管理（Ctrl+T 開新分頁、Ctrl+W 關閉、Ctrl+Shift+T 復原關閉分頁、Ctrl+Shift+M 全螢幕最大化且底部保留懸浮輸入膠囊）。v2.42.0 新增圖片游標錨點雙指縮放與平移。",
                                            "bullets":  [
                                                            "按 `Ctrl + Shift + M` 把右側放大到全螢幕細看成品，底部依然會有懸浮輸入框讓你邊看邊下指令！",
                                                            "圖片與圖表支援雙指縮放／游標中心放大，檢視細節完全不模糊。",
                                                            "點分頁上的 Refresh 可立刻重讀硬碟最新檔案；單擊開啟為斜體預覽頁，雙擊可固定保留。"
                                                        ],
                                            "exampleLabel":  "邊看邊改的極速流程",
                                            "example":  "在右側 Artifact 裡反白一段不滿意的文字 → 按鍵盤 `c` 留評語「這段改活潑一點」→ AI 精準只改那一段！",
                                            "tip":  "不小心手滑關掉剛剛正在看的分頁？按 `Ctrl + Shift + T` 立刻原封不動救回來！"
                                        },
                     "browser-tab":  {
                                         "id":  "browser-tab",
                                         "zone":  "右側側邊分頁",
                                         "name":  "內建瀏覽器＋元素直送對話（Browser）",
                                         "enName":  "Built-in Browser \u0026 Add to Chat Picker",
                                         "shortcut":  "/browser 或 Ctrl + T \u003e Browser",
                                         "badge":  "✨ v2.42.0 超神功能",
                                         "view":  "chat",
                                         "sideTab":  "browser",
                                         "plain":  "Antigravity 自己內建瀏覽器！不只 AI 能幫你開網頁測試、截圖、填表單，你還可以用選取器「直接點網頁上的某塊區域 → 按 Add to Chat」，叫它改哪裡就改哪裡！",
                                         "pro":  "App v2.42.0 新增瀏覽器元素選取器直連「Add to Chat」，自動附帶該元素 DOM 與截圖脈絡。Remote Agents 亦內建雲端瀏覽器，在桌機開 antigravity.google.com 可即時圍觀代理操作。",
                                         "bullets":  [
                                                         "點選器指向網頁上任何按鈕或卡片 → 按「Add to Chat」→ 打一句「把這塊字體加大、改成圓角」，準到不可思議！",
                                                         "輸入 `/browser` 請 AI 自動檢查你的網頁手機版排版、點擊每個按鈕並抓出 Console 錯誤。",
                                                         "遇到需要登入帳號的網站，瀏覽器代理會自動暫停讓你親自安全登入，登入完再接手。"
                                                     ],
                                         "exampleLabel":  "自動驗收網頁指令",
                                         "example":  "/browser 開啟我剛做好的互動網頁，逐一點擊每個分頁與測驗按鈕，確認沒有排版重疊或報錯後截圖回報。",
                                         "tip":  "你可以在 Settings \u003e Browser 設定下載資料夾與 Browser Allowlist，控制瀏覽器代理能造訪的信任網域。"
                                     },
                     "review-tab":  {
                                        "id":  "review-tab",
                                        "zone":  "右側側邊分頁",
                                        "name":  "修改差異審查（Review Changes）",
                                        "enName":  "Review Tab (Git Diff \u0026 Commit)",
                                        "shortcut":  "Overview \u003e Review",
                                        "badge":  "把關神器",
                                        "view":  "chat",
                                        "sideTab":  "review",
                                        "plain":  "像 Word 的「追蹤修訂」一樣！紅底是刪掉的、綠底是新增的，AI 幫你改了哪幾行一目了然，確認沒問題還能一鍵存檔推送到 GitHub！",
                                        "pro":  "同時支援本機 Git 專案與 Remote Agents 掛載的 GitHub 倉庫：可直接檢視 Diff、Stage/Unstage 單檔、Discard 還原、寫 Commit 訊息與 Push。",
                                        "bullets":  [
                                                        "不用懂 Git 指令，點進 Review 就能圖形化檢查 AI 到底改了什麼。",
                                                        "覺得某個檔案改壞了？對該檔案按一下 Discard 立刻還原，完全不怕改爛。",
                                                        "Remote 雲端環境改完 GitHub 網站後，也能直接在這裡 Commit 並 Push 上線！"
                                                    ],
                                        "exampleLabel":  "讓 AI 幫你摘要本次所有修改",
                                        "example":  "請幫我檢查目前所有的修改差異，用白話列出改了哪些功能，確認沒問題就幫我 commit 並 push 到 GitHub。",
                                        "tip":  "右鍵點擊 Review 頁籤可以選 **Pin Tab（釘選）**，讓差異審查分頁永遠待在最前面。"
                                    },
                     "terminal-tab":  {
                                          "id":  "terminal-tab",
                                          "zone":  "右側側邊分頁",
                                          "name":  "整合終端機（Terminal）",
                                          "enName":  "Interactive Terminal (Local \u0026 Cloud)",
                                          "shortcut":  "Ctrl + J 或 Ctrl + `",
                                          "badge":  "實機／雲端雙支援",
                                          "view":  "chat",
                                          "sideTab":  "terminal",
                                          "plain":  "內建命令列視窗，不只本機可以開，連 Remote 雲端環境也能直接開一顆雲端終端機，跟 AI 一起看程式跑起來的即時狀態！",
                                          "pro":  "本機終端機支援 Terminal Sandbox 作業系統級隔離防護；Remote 雲端終端機可與 `.agents/environment.json` 自動啟動的背景 dev server 互動。",
                                          "bullets":  [
                                                          "平常幾乎不用自己打指令，AI 會自動在背景跑測試、裝套件並回報結果。",
                                                          "需要自己手動輸入指令或看伺服器紀錄時，按 `Ctrl + J` 就能瞬間叫出或收起終端機。",
                                                          "Remote 雲端對話只要送出第一句話啟動環境，點 Overview \u003e Terminal 就能連進雲端 Shell。"
                                                      ],
                                          "exampleLabel":  "讓雲端環境每次自動裝好套件",
                                          "example":  "/env-setup 請幫我檢查這個專案需要的執行套件，建立環境設定檔讓每次 Remote 雲端對話一開就緒。",
                                          "tip":  "若在終端機跑起本機測試網站（localhost），在桌機開 antigravity.google.com 的 Remote 模式還能直接即時預覽！"
                                      },
                     "swarm-tab":  {
                                       "id":  "swarm-tab",
                                       "zone":  "右側側邊分頁",
                                       "name":  "蜂群多代理指揮板（Swarm UI）",
                                       "enName":  "Swarm Shared Message Board",
                                       "shortcut":  "/swarm",
                                       "badge":  "全方案可用！",
                                       "view":  "chat",
                                       "sideTab":  "swarm",
                                       "plain":  "一個人做太慢？叫出「AI 專案小隊」分工合作！一位負責寫內容、一位負責做排版、最後派一位「品管檢查員」驗收，全部在共用留言板即時回報！",
                                       "pro":  "全方案可用（App、CLI、Web 含 Remote 雲端皆支援）。每位 Worker 可配獨立 share/branch workspace 避免衝突，透過公開留言板協作並由 Verifier 驗收。",
                                       "bullets":  [
                                                       "大型多頁簡報、多檔案重構、或需要「邊做邊抓蟲」的任務，用 `/swarm` 速度與品質雙雙爆表。",
                                                       "點開 Swarm 面板就能像主管看看板一樣，即時監控每位成員的狀態（working / waiting）與進度截圖。",
                                                       "不同多代理比較：平行分工＋驗收用 `/swarm`；單一超難 Bug 深度推理用 `/boost`；跨天大專案用 `/teamwork`。"
                                                   ],
                                       "exampleLabel":  "召喚 AI 團隊分工範例",
                                       "example":  "/swarm 把這份 4 單元互動教學網拆成 2 位作者平行寫作與設計互動題，再派 1 位 verifier 開瀏覽器逐一測試並回報。",
                                       "tip":  "連免費方案都能用 `/swarm`！遇到超過 4 個獨立模組的大型製作任務，千萬別客氣，直接組隊開工！"
                                   },
                     "settings-env":  {
                                          "id":  "settings-env",
                                          "zone":  "設定中心 \u003e System",
                                          "name":  "遠端遙控與安全密鑰（Remote Control \u0026 Secrets）",
                                          "enName":  "Remote Control \u0026 Network Secrets",
                                          "shortcut":  "Settings \u003e System / Environment",
                                          "badge":  "跨機安全必看",
                                          "view":  "settings",
                                          "plain":  "兩個超實用開關都在這：① 開啟「Remote Control」讓你在外用手機連回家裡電腦；② 把 API 金鑰存進「Network Secrets」，安全不外洩！",
                                          "pro":  "Network Secrets 由代理層在對外 HTTP 請求時注入，完全不暴露於雲端容器環境內；Remote Control 支援 App 開關與 CLI 常駐服務 (`agy remote-control start`)。",
                                          "bullets":  [
                                                          "開啟 Enable Remote Control 並幫電腦取好記的名字（例如 home-pc），在外開 antigravity.google.com 就能直接遙控。",
                                                          "Windows 想開機免登入就常駐可連：以系統管理員身分跑一次 `agy remote-control start --name \"home-pc\"`。",
                                                          "雲端 Remote 要用到 API Key？放進 Network Secrets，千萬不要寫死在程式碼或 setup script 裡！"
                                                      ],
                                          "exampleLabel":  "Windows 常駐遠端遙控指令",
                                          "example":  "agy remote-control start --name \"home-pc\"",
                                          "tip":  "用 Remote Control 遙控家中電腦時，家中電腦必須保持開機連網；若想關電腦照跑，請改用 Remote Agents！"
                                      },
                     "plugins-skills":  {
                                            "id":  "plugins-skills",
                                            "zone":  "外掛中心 \u003e Installed",
                                            "name":  "專屬規則與技能庫（Rules \u0026 Skills）",
                                            "enName":  "Global / Workspace Rules \u0026 Skills",
                                            "shortcut":  "/learn 或 /agy-customizations",
                                            "badge":  "越用越懂你",
                                            "view":  "plugins",
                                            "plain":  "這裡就是 AI 的「個人使用手冊」！把你的口氣偏好、固定格式、常用教學模板存在這裡，以後每次開工不用再重複交代！",
                                            "pro":  "Rules（全域規則、專案 AGENTS.md / GEMINI.md）每次對話必載；Skills（SKILL.md）採按需觸發載入不浪費 Context。`/learn` 可直接從對話糾正中提煉新規則或技能。",
                                            "bullets":  [
                                                            "你的 `/備課`、`/網頁`、`/整理`、`/影音`、`/逐字稿` 都是寫在全域規則裡的專屬捷徑！",
                                                            "每當你在對話裡把 AI 調教到非常滿意，輸入 `/learn` 就能一鍵把這個做法存成永久規則。",
                                                            "兩地同步小撇步：Remote 雲端請從這裡點 `+ Add Skill` 上傳技能；本機兩台電腦則同步純文字規則備份，絕不整包同步 `.gemini`。"
                                                        ],
                                            "exampleLabel":  "讓 AI 自己升級的魔法句",
                                            "example":  "/learn 把我們剛剛這套白話教學風格與網頁排版規範，存成我以後都能重複使用的專屬技能！",
                                            "tip":  "想要 AI 幫你寫新的 Skill、整理或檢查現有外掛規則？直接輸入 `/agy-customizations` 就能啟動專業設定嚮導。"
                                        }
                 },
    "shortcuts":  [
                      {
                          "cat":  "天天必用 6 鍵",
                          "action":  "搜尋歷史對話（任意門）",
                          "win":  "Ctrl + K",
                          "mac":  "Cmd + K"
                      },
                      {
                          "cat":  "天天必用 6 鍵",
                          "action":  "搜尋並開啟專案檔案",
                          "win":  "Ctrl + P",
                          "mac":  "Cmd + P"
                      },
                      {
                          "cat":  "天天必用 6 鍵",
                          "action":  "跳到輸入框／引用反白文字",
                          "win":  "Ctrl + L",
                          "mac":  "Cmd + L"
                      },
                      {
                          "cat":  "天天必用 6 鍵",
                          "action":  "切換 AI 模型",
                          "win":  "Ctrl + /",
                          "mac":  "Cmd + /"
                      },
                      {
                          "cat":  "天天必用 6 鍵",
                          "action":  "開啟新對話",
                          "win":  "Ctrl + N",
                          "mac":  "Cmd + N"
                      },
                      {
                          "cat":  "天天必用 6 鍵",
                          "action":  "中斷目前執行中的 AI",
                          "win":  "Ctrl + D",
                          "mac":  "Ctrl + C"
                      },
                      {
                          "cat":  "切換與語音",
                          "action":  "切換本機 / Remote 執行環境",
                          "win":  "Ctrl + .",
                          "mac":  "Cmd + ."
                      },
                      {
                          "cat":  "切換與語音",
                          "action":  "快速切換專案",
                          "win":  "Ctrl + ;",
                          "mac":  "Cmd + ;"
                      },
                      {
                          "cat":  "切換與語音",
                          "action":  "開始／停止語音輸入",
                          "win":  "Ctrl + M",
                          "mac":  "Ctrl + M"
                      },
                      {
                          "cat":  "切換與語音",
                          "action":  "對反白文字留評語／發問旁支",
                          "win":  "c / Ctrl + E",
                          "mac":  "c / Cmd + E"
                      },
                      {
                          "cat":  "版面與分頁",
                          "action":  "開關左側導覽欄",
                          "win":  "Ctrl + B",
                          "mac":  "Cmd + B"
                      },
                      {
                          "cat":  "版面與分頁",
                          "action":  "開關右側 Overview 總覽",
                          "win":  "Ctrl + Alt + O",
                          "mac":  "Cmd + Option + O"
                      },
                      {
                          "cat":  "版面與分頁",
                          "action":  "開關右側 Side Panel 側邊分頁",
                          "win":  "Ctrl + Shift + B",
                          "mac":  "Cmd + Shift + B"
                      },
                      {
                          "cat":  "版面與分頁",
                          "action":  "最大化右側分頁（保留懸浮輸入框）",
                          "win":  "Ctrl + Shift + M",
                          "mac":  "Cmd + Shift + M"
                      },
                      {
                          "cat":  "版面與分頁",
                          "action":  "右方並排分割雙對話",
                          "win":  "Ctrl + D",
                          "mac":  "Cmd + D"
                      },
                      {
                          "cat":  "版面與分頁",
                          "action":  "開啟設定中心 / 搜尋設定",
                          "win":  "Ctrl + , / Ctrl + Alt + ,",
                          "mac":  "Cmd + , / Opt + Cmd + ,"
                      }
                  ],
    "proTips":  [
                    {
                        "title":  "🧸 新手第一天：切到 Knowledge Work 瞬間零壓力",
                        "desc":  "打開 Settings \u003e General \u003e Interface Layout 選 Knowledge Work，所有複雜的 Git、Worktree、終端機瞬間隱藏，畫面乾淨得像進階版聊天筆記，但背後 AI 能力 100% 滿血！"
                    },
                    {
                        "title":  "🎯 告別做歪：永遠先講「先給我 3 個方案」或打 `/plan /grill-me`",
                        "desc":  "只要任務超過 5 分鐘，先用選擇題把方向對焦再動工。花 1 分鐘點點點回答 AI 的提問，直接省下 1 小時重做！"
                    },
                    {
                        "title":  "📸 有圖最省事：`Win + Shift + S` 截圖直貼 + 瀏覽器 `Add to Chat`",
                        "desc":  "不要花時間用文字形容「左上角第二個按鈕歪了一點」，直接截圖貼上，或在內建瀏覽器點選該元素按 Add to Chat，AI 零誤差精準修復！"
                    },
                    {
                        "title":  "🔄 兩地雙機 × Google Drive 零衝突心法",
                        "desc":  "純文件／簡報／教案 → 直接用 Remote 掛載 Google Drive（或桌面版同步素材夾）；程式／網頁專案 → 走 GitHub 同步（換機 git pull）；絕對不要把 .git 與 .gemini 系統夾整包放進 Drive！"
                    },
                    {
                        "title":  "🧠 長對話不失憶：看到圓環變橘就 `/compact`，順口問就 `/btw`",
                        "desc":  "任務做到一半想問小問題，打 `/btw` 不中斷主線也不佔記憶；聊太長怕 AI 忘記重點，輸入 `/compact 保留OOO` 立刻瘦身清醒！"
                    },
                    {
                        "title":  "🐝 免費版也能用 `/swarm` 叫整個 AI 團隊幫你分工",
                        "desc":  "要做大型專題或多頁網站時，直接打 `/swarm`，派多位作者平行施工＋一位驗證者自動開瀏覽器幫你抓錯，一次到位！"
                    }
                ],
    "painScenarios":  [
                          {
                              "label":  "怕 AI 做歪白忙一場",
                              "icon":  "😰",
                              "hint":  "叫它先給 3 個方案讓你選，確認好再動手！",
                              "id":  "sc-no-mistake",
                              "target":  "slash-btn"
                          },
                          {
                              "label":  "兩台電腦同步 Google Drive",
                              "icon":  "🔄",
                              "hint":  "切到「☁️ 在雲端跑」掛載 Drive，兩地零同步煩惱！",
                              "id":  "sc-sync-drive",
                              "target":  "runtime-switch"
                          },
                          {
                              "label":  "畫面哪裡想微調",
                              "icon":  "📸",
                              "hint":  "點網頁區塊按 Add to Chat，或截圖直接 Ctrl+V 貼上！",
                              "id":  "sc-fix-ui",
                              "target":  "browser-tab"
                          },
                          {
                              "label":  "想叫它定時自動做事",
                              "icon":  "⏰",
                              "hint":  "設定鬧鐘排程，就算關電腦也能準時幫你完工！",
                              "id":  "sc-auto-schedule",
                              "target":  "auto-card"
                          },
                          {
                              "label":  "讓它永遠記住我的風格",
                              "icon":  "🧠",
                              "hint":  "調到滿意就說「幫我記下來」，以後不用再重講！",
                              "id":  "sc-remember-me",
                              "target":  "plugins-skills"
                          },
                          {
                              "label":  "懶得打字想直接用講的",
                              "icon":  "🎤",
                              "hint":  "按 Ctrl+M 直接口述需求，比打字快三倍！",
                              "id":  "sc-voice",
                              "target":  "voice-btn"
                          },
                          {
                              "label":  "按鈕太多太複雜想變清爽",
                              "icon":  "🧸",
                              "hint":  "一鍵切到「輕鬆模式 (Knowledge Work)」，隱藏工程名詞！",
                              "id":  "sc-too-complex",
                              "target":  "layout-switch"
                          }
                      ]
};
