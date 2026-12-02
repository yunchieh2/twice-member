# 產品需求文件 (PRD)：TWICE 成員介紹與入坑指南形象官網

* **文件版本**：v1.0 (Final Spec)
* **專案名稱**：TWICE 成員介紹與入坑指南官網
* **技術架構**：純原生多頁式靜態網站 (HTML5 + CSS3 + Vanilla JS)

---

## 1. 網站目標 (Project Goal)

### 1.1 核心定位
本網站定位為面向新世代族群的**「TWICE 成員介紹與入坑指南形象官網」**。沿用標準企業形象網站的四大頁面架構（首頁、專業團隊／成員介紹、服務項目／入坑指南、聯絡方式／粉絲應援），將內容轉化為高可讀性、低門檻的視覺化介紹平台（排除商業報價與 B2B 詢價邏輯）。

### 1.2 核心轉換目標 (Conversion Goals)
1. **快速認人與風格理解**：讓初次接觸的訪客在 3 分鐘內透過視覺標籤、代表色與詳細小檔案，分辨 TWICE 9 位成員的個人特色。
2. **社群導流轉換**：引導訪客點擊成員卡片或詳細視窗內的外部連結，追蹤成員個人官方 Instagram 帳號與團體官方社群。
3. **情感互動參與**：讓訪客在聯絡頁面留下對全體或特定成員的應援打氣訊息，完成前端互動體驗。

---

## 2. 目標受眾 (Target Audience)

### 2.1 主要受眾畫像 (Primary Persona)
* **受眾輪廓**：18～25 歲年輕族群（大學生、社會新鮮人），平常習慣瀏覽短影音（Reels / TikTok / Shorts）或音樂串流平台。
* **使用情境**：剛被舞台片段或熱門歌曲吸引的路人／準粉絲，透過手機或筆電搜尋想進一步認識團體。
* **核心痛點**：
  * 團體人數多達 9 人，臉盲分不清楚誰是誰。
  * 網路百科（如維基百科）文字過於冗長生硬，缺乏視覺重點與風格歸納。
  * 想直接追蹤感興趣成員的個人 IG，但怕搜尋到非官方粉絲帳號。

---

## 3. 視覺風格與色彩調性 (Vibe & Style)

### 3.1 整體視覺風格
採用**「現代韓系雜誌風 (Modern K-Pop Editorial)」**：大量乾淨留白、柔和圓角卡片設計、高對比清晰字體，並以 TWICE 官方應援色系（霓虹洋紅與杏桃橘）作為視覺亮點與互動焦點。

### 3.2 核心 HEX 色票規範（寫入 `style.css` 的 `:root` 變數）
開發時**必須**於外部共用 `style.css` 頂部定義以下 CSS 自訂屬性（Custom Properties）：

```css
:root {
  /* 3 個核心品牌與基調色票 */
  --primary-color: #FF5FA2;      /* 主品牌色：霓虹洋紅 (Neon Magenta) - 用於主按鈕、當前頁面高亮、重點強調 */
  --secondary-color: #FCC89B;    /* 輔助點綴色：杏桃橘 (Apricot) - 用於風格標籤底色、卡片懸停光暈、次要徽章 */
  --dark-text: #222222;          /* 深色文字與基調：炭黑 - 用於主要標題與內文，確保高對比閱讀體驗 */

  /* 衍生背景與輔助中性色 */
  --bg-page: #FFF9FA;            /* 頁面整體極淺粉白底色 */
  --bg-card: #FFFFFF;            /* 卡片與彈窗純白底色 */
  --text-muted: #595959;         /* 次要說明文字灰 */
  --border-light: #F0E1E6;       /* 柔和邊框線條色 */
}
```

---

## 4. 網站地圖與各頁核心區塊 (Site Map & Sections)

專案根目錄包含以下 4 個獨立 HTML 頁面，共用同一份導覽列（`<header>` / `<nav>`）與頁尾（`<footer>`）：

```text
/ (專案根目錄)
├── index.html      # 首頁：品牌主視覺與入坑總覽
├── team.html       # 專業團隊（成員介紹）：9 位成員檔案與詳細 Modal
├── services.html   # 服務項目（入坑指南）：三大風格代表作與入門 MV 推薦
├── contact.html    # 聯絡方式（粉絲應援）：官方社群傳送門與應援留言表單
├── style.css       # 全站共用樣式表（含 :root 色票與 RWD 斷點）
└── script.js       # 全站共用原生 JavaScript（漢堡選單、成員 Modal、表單驗證）
```

### 4.1 `index.html`（首頁）
1. **共用導覽列 (`<header>`)**：左側品牌 Logo 文字（`TWICE | ONCE GUIDE`），右側 4 頁導覽連結（`index.html` 標記 `.active` 與 `aria-current="page"`）。
2. **區塊 1：Hero 主視覺橫幅 (`<section class="hero">`)**
   * 展示 TWICE 團體主視覺圖、主標語（如：「9 人 9 色，遇見你的命定偶像」）、副標語，以及主行動按鈕（連結至 `team.html`：「認識 9 位成員」）。
3. **區塊 2：團體簡介與里程碑數據 (`<section class="intro-stats">`)**
   * 簡短介紹出道年份（2015 年）與團體多元魅力，搭配 **3 張並排數據亮點卡**（例如：`9 位獨特成員`、`橫掃全球百萬銷量`、`百變曲風駕馭力`）。
4. **區塊 3：快速入坑導覽入口 (`<section class="quick-links">`)**
   * **2 張並排導覽卡片**，分別引導訪客前往 `services.html`（探索代表作與入坑歌單）與 `contact.html`（留下粉絲應援訊息）。
5. **共用頁尾 (`<footer>`)**：版權聲明與專案說明。

### 4.2 `team.html`（專業團隊／成員介紹）
1. **頁面標題區 (`<section class="page-header">`)**：標題「9 位成員檔案」與簡短引導說明（提示點擊卡片可查看詳細資料）。
2. **9 宮格成員卡片網格 (`<section class="members-grid">`)**：
   * **排列順序**：嚴格依照**官方年齡序**排列：① Nayeon（娜璉）→ ② Jeongyeon（定延）→ ③ Momo → ④ Sana → ⑤ Jihyo（志效）→ ⑥ Mina → ⑦ Dahyun（多賢）→ ⑧ Chaeyoung（彩瑛）→ ⑨ Tzuyu（子瑜）。
   * **無篩選按鈕**：保持版面純淨，直接完整展示 9 張成員卡片。
   * **單張卡片結構 (`<article class="member-card">`)**：
     * 成員照片（具備明確 `alt` 屬性）
     * 藝名與韓文/中文名 + **個人代表色圓點**（使用 inline style 或 data 屬性呈現該成員官方代表色）
     * **3 個風格關鍵字標籤**（例如：`#果汁美貌`、`#元氣主唱`、`#舞台魅力`）
     * **個人官方 Instagram 外連按鈕**（`target="_blank" rel="noopener noreferrer"`，點擊時須阻止事件冒泡，避免同時觸發開啟 Modal）。
3. **成員詳細小檔案 Modal 視窗 (`<div class="modal" role="dialog" aria-modal="true">`)**：
   * 點擊任意成員卡片時，由原生 `script.js` 動態填入該成員資料並開啟彈窗，顯示：**大圖、藝名與本名、出生年月日、國籍、官方代表色名稱與色塊、詳細風格與入坑亮點介紹、以及前往個人 IG 的大按鈕**。

### 4.3 `services.html`（服務項目／入坑指南與代表作推薦）
1. **頁面標題區 (`<section class="page-header">`)**：標題「TWICE 風格入坑指南」，協助不同音樂偏好的路人找到第一首命定歌曲。
2. **三大風格代表作推薦區 (`<section class="style-guides">`)**：
   * 以 3 張大型橫向或卡片式專題區塊呈現不同時期的曲風魅力：
     1. **元氣甜美風（Color Pop / Energetic）**：推薦曲目《Cheer Up》、《TT》、《What is Love?》，解析亮點與記憶點舞蹈。
     2. **復古成熟風（Retro / Elegant）**：推薦曲目《FANCY》、《I Can't Stop Me》，解析團體轉型後的優雅魅惑魅力。
     3. **自信歐美流行風（Vibrant / Global Pop）**：推薦曲目《The Feels》、《Set Me Free》，展現全球巡演級的舞台爆發力。
   * 每張卡片附上「前往官方 MV（YouTube 外部連結）」按鈕。

### 4.4 `contact.html`（聯絡方式／粉絲應援與官方社群）
1. **頁面標題區 (`<section class="page-header">`)**：標題「官方社群傳送門與粉絲應援」。
2. **雙欄互動區 (`<section class="contact-layout">`)**：
   * **左側欄（官方社群傳送門）**：條列式卡片提供 TWICE 官方 Instagram、YouTube、X (Twitter) 與 TikTok 連結按鈕（皆設 `target="_blank" rel="noopener noreferrer"`）。
   * **右側欄（粉絲應援留言表單 `<form id="cheer-form">`）**：包含以下 **4 個表單欄位**：
     1. **粉絲暱稱**（`<input type="text" required>`）
     2. **電子信箱**（`<input type="email" required>`）
     3. **最想應援的成員**（`<select required>`：預設「TWICE 全體成員」，並依年齡序列出 9 位成員單選選項）
     4. **應援打氣訊息**（`<textarea rows="4" required></textarea>`）
     * 送出按鈕（「送出應援訊息」）：點擊後透過 `script.js` 攔截預設提交事件（`e.preventDefault()`），驗證必填欄位後，於表單下方顯示**「感謝你的應援！給 [所選成員] 的打氣訊息已成功送出！」**的視覺成功提示框，並自動重置表單。

---

## 5. 技術規格與架構護欄 (Technical Requirements & Guardrails)

### 5.1 嚴格技術棧限制（零框架護欄）
* **允許技術**：
  1. 標準 **HTML5 語意化標籤**（`<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<aside>`、`<figure>`、`<footer>`），嚴禁全站使用無意義的 `<div>` 堆砌。
  2. 單一外部共用樣式表 **`style.css`**（使用原生 CSS3 Flexbox 與 CSS Grid 排版，搭配 `:root` 變數）。
  3. 單一外部共用腳本 **`script.js`**（100% 純原生 Vanilla JavaScript ES6+）。
* **明文禁止技術**：
  * **嚴禁**引入或使用 Vue、React、Angular、Svelte、Next.js、Nuxt 等任何前端框架。
  * **嚴禁**使用 Vite、Webpack、Parcel 等打包工具或 Node.js 建置流程（必須能直接以瀏覽器開啟 `.html` 檔案運行）。
  * **嚴禁**引入 Tailwind CSS、Bootstrap、Bulma 等任何外部 CSS 框架，亦禁止引入 jQuery 等外部 JS 函式庫。

### 5.2 導覽列與相對路徑規範
* 4 個 HTML 檔案皆位於同一層根目錄，導覽列連結必須統一採用同層相對路徑：
  * `href="index.html"`（首頁）
  * `href="team.html"`（成員介紹）
  * `href="services.html"`（入坑指南）
  * `href="contact.html"`（粉絲應援）
* 每個頁面必須在其對應的 `<a>` 標籤上標註 `class="active"` 與 `aria-current="page"`，以顯示 `--primary-color` 高亮底線。

### 5.3 RWD 響應式設計與單欄斷點規範
* **桌面版（`min-width: 768px`）**：
  * `index.html`：里程碑數據為 3 欄 Grid、快速導覽為 2 欄 Grid。
  * `team.html`：成員卡片為 3 欄 Grid（`grid-template-columns: repeat(3, 1fr)`）。
  * `contact.html`：官方社群與應援表單為左右雙欄排版。
* **手機版單欄斷點（`@media (max-width: 767px)`）**：
  * 當螢幕寬度小於或等於 `767px` 時，所有多欄 Grid / Flex 容器（包含首頁數據卡、成員卡片網格、入坑指南卡片、聯絡頁雙欄）**必須全面切換為單欄排版（`1fr` / `flex-direction: column`）**。
  * 導覽列在 `max-width: 767px` 時收合為**漢堡選單按鈕（Hamburger Button）**，點擊後由 `script.js` 切換選單展開與收合狀態。

### 5.4 原生 `script.js` 功能邊界與防呆規範
1. **手機版漢堡選單切換**：監聽漢堡按鈕點擊事件，切換導覽選單的顯示 class 與 `aria-expanded` 無障礙屬性。
2. **`team.html` 成員詳細 Modal 控制**：
   * 內建 9 位成員的結構化資料陣列（依官方年齡序）。
   * 點擊 `.member-card` 時開啟 Modal 並注入對應資料；點擊卡片內的 `.ig-link` 按鈕時必須執行 `event.stopPropagation()`，確保只開啟 IG 分頁而不彈出 Modal。
   * 支援點擊右上角關閉按鈕（`×`）、點擊 Modal 外部半透明遮罩、以及按下鍵盤 `Escape` 鍵關閉 Modal。
3. **`contact.html` 表單驗證與回饋**：
   * 僅在頁面存在 `#cheer-form` 時綁定 `submit` 事件監聽器（避免在其他頁面報錯 `null`）。
   * 驗證通過後顯示成功訊息區塊（包含使用者選擇的應援對象名稱），並呼叫 `form.reset()` 清空欄位。