# 技術實作計畫 (Implementation Plan)：TWICE 成員介紹與入坑指南官網

* **對應文件**：`PRD.md` (v1.0)
* **專案名稱**：TWICE 成員介紹與入坑指南官網
* **技術架構**：純原生多頁式靜態網站 (`HTML5` + `CSS3` + `Vanilla JS ES6+`)
* **技術護欄**：零前端框架（嚴禁使用 Vue / React / Angular / Svelte / Vite / Webpack / Tailwind / Bootstrap / jQuery），所有檔案位於同一層根目錄，支援直接雙擊 `.html` 於瀏覽器開啟運行。

---

## 階段一：檔案架構與開發順序 (Development Roadmap)

為確保共用樣式與腳本的一致性，開發團隊應依序執行以下 7 個步驟：

1. **Step 1：建立全站 CSS 設計系統 (`style.css`)** — 定義 `:root` 色票變數、重置樣式、共用 Header/Footer、Flexbox/Grid 排版、RWD 手機版單欄斷點（`@media (max-width: 767px)`）與 Modal 基礎樣式。
2. **Step 2：建立全站原生互動邏輯 (`script.js`)** — 撰寫漢堡選單切換、9 位成員結構化資料陣列與 Modal 控制、以及應援表單驗證回饋（加上安全 DOM 存在性檢查防呆）。
3. **Step 3：建置首頁 (`index.html`)** — 完成共用導覽列模板、Hero 主視覺橫幅、3 欄里程碑數據卡與 2 欄快速入坑導覽入口。
4. **Step 4：建置成員介紹頁 (`team.html`)** — 完成依官方年齡序排列的 9 宮格成員卡片與詳細小檔案 Modal DOM 結構。
5. **Step 5：建置入坑指南頁 (`services.html`)** — 完成三大曲風（元氣甜美、復古成熟、歐美流行）代表作與官方 MV 導流卡片。
6. **Step 6：建置粉絲應援頁 (`contact.html`)** — 完成左側官方社群傳送門與右側 4 欄位應援留言表單。
7. **Step 7：跨頁與 RWD 驗收測試** — 驗證 4 頁導覽列相對路徑、Mobile 單欄斷點切換、Modal 事件冒泡阻斷與表單防呆。

---

## 階段二：`style.css` 樣式系統與 RWD 實作規範

### 2.1 `:root` 變數與全域基調

```css
:root {
  /* 核心品牌與基調色票 */
  --primary-color: #FF5FA2;      /* 主品牌色：霓虹洋紅 */
  --secondary-color: #FCC89B;    /* 輔助點綴色：杏桃橘 */
  --dark-text: #222222;          /* 深色文字基調 */

  /* 衍生中性色與背景變數 */
  --bg-page: #FFF9FA;            /* 極淺粉白頁面底色 */
  --bg-card: #FFFFFF;            /* 純白卡片底色 */
  --text-muted: #595959;         /* 次要灰字 */
  --border-light: #F0E1E6;       /* 柔和邊框 */

  /* 圓角、陰影與過渡動畫 */
  --radius-md: 12px;
  --radius-lg: 20px;
  --shadow-soft: 0 8px 24px rgba(255, 95, 162, 0.08);
  --transition: all 0.25s ease;
}
```

### 2.2 核心元件樣式藍圖

* **共用導覽列 (`header.site-header`)**：
  * 採用 `position: sticky; top: 0; z-index: 100;` 搭配半透明背景 `rgba(255, 255, 255, 0.94)` 與底部細邊框 `1px solid var(--border-light)`。
  * 導覽連結 `.nav-link.active` 底部加上 `3px solid var(--primary-color)` 指示線與加粗字體。
  * 漢堡按鈕 `.menu-toggle` 在桌面版設為 `display: none;`，僅在手機版斷點顯示。
* **網格系統 (CSS Grid)**：
  * `.stats-grid`（首頁數據卡）：桌面版 `grid-template-columns: repeat(3, 1fr); gap: 1.5rem;`。
  * `.quick-links-grid`（首頁快速入口）：桌面版 `grid-template-columns: repeat(2, 1fr); gap: 1.5rem;`。
  * `.members-grid`（`team.html` 9 位成員）：桌面版 `grid-template-columns: repeat(3, 1fr); gap: 2rem;`。
  * `.contact-layout`（`contact.html` 雙欄）：桌面版 `grid-template-columns: 1fr 1.4fr; gap: 2.5rem;`。
* **卡片懸停互動 (`.member-card:hover`)**：
  * 設定 `cursor: pointer; transform: translateY(-6px); border-color: var(--secondary-color); box-shadow: 0 12px 28px rgba(252, 200, 155, 0.35);`。
* **Modal 彈窗 (`.modal-backdrop`)**：
  * 預設 `display: none; position: fixed; inset: 0; background: rgba(34, 34, 34, 0.65); z-index: 1000; align-items: center; justify-content: center; padding: 1rem;`。
  * 加上 `.is-open` 類別時切換為 `display: flex;`。

### 2.3 手機版單欄斷點規範 (`@media (max-width: 767px)`)

```css
@media (max-width: 767px) {
  .menu-toggle {
    display: flex;
  }

  .nav-list {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-card);
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--border-light);
    box-shadow: var(--shadow-soft);
  }

  .nav-list.is-open {
    display: flex;
  }

  /* 所有多欄容器在 767px 以下強制轉為單欄排版 */
  .stats-grid,
  .quick-links-grid,
  .members-grid,
  .contact-layout {
    grid-template-columns: 1fr;
  }
}
```

---

## 階段三：`script.js` 原生 JavaScript 模組實作規範

所有邏輯統一包覆於 `document.addEventListener('DOMContentLoaded', () => { ... })` 內，並透過 DOM 存在性檢查避免跨頁執行報錯。

### 3.1 模組 A：手機版漢堡選單切換

* 選取 `.menu-toggle` 與 `.nav-list`。
* 若元素存在，監聽點擊事件並切換 `.nav-list` 的 `.is-open` 類別，同步更新按鈕的 `aria-expanded` 為 `"true"` 或 `"false"`。

### 3.2 模組 B：9 位成員資料結構與 Modal 控制 (`team.html`)

* **結構化資料陣列 (`TWICE_MEMBERS`)**：嚴格依官方年齡序建立 9 筆物件（包含 `id`、`stageName`、`fullName`、`birthDate`、`nationality`、`colorName`、`colorHex`、`tags`、`bio`、`igHandle`、`igUrl`、`imageUrl`）：
  1. `nayeon`：Nayeon（林娜璉 / 1995-09-22 / 韓國 / 天藍色 `#49C0EC` / `@nayeonyny`）
  2. `jeongyeon`：Jeongyeon（俞定延 / 1996-11-01 / 韓國 / 黃綠色 `#A3D55D` / `@jy_piece`）
  3. `momo`：Momo（平井桃 / 1996-11-09 / 日本 / 粉紅色 `#F8A5C2` / `@momo`）
  4. `sana`：Sana（湊崎紗夏 / 1996-12-29 / 日本 / 紫色 `#9B59B6` / `@m.by__sana`）
  5. `jihyo`：Jihyo（朴志效 / 1997-02-01 / 韓國 / 杏桃色 `#FCC89B` / `@_zyozyo`）
  6. `mina`：Mina（名井南 / 1997-03-24 / 日本 / 薄荷綠 `#63D2B4` / `@mina_sr_my`）
  7. `dahyun`：Dahyun（金多賢 / 1998-05-28 / 韓國 / 白色 `#F4F4F4` / `@dahhyunnee`）
  8. `chaeyoung`：Chaeyoung（孫彩瑛 / 1999-04-23 / 韓國 / 紅色 `#E74C3C` / `@chaeyo.0`）
  9. `tzuyu`：Tzuyu（周子瑜 / 1999-06-14 / 台灣 / 藍色 `#2980B9` / `@thinkaboutzu`）
* **事件綁定與防冒泡**：
  * 綁定所有 `.member-card` 的 `click` 事件，讀取 `data-member-id` 尋找對應資料並填入 Modal DOM 後加上 `.is-open`。
  * 綁定卡片內所有 `.ig-link` 的 `click` 事件，執行 `e.stopPropagation()`，確保點擊 IG 連結時直接開啟外部新分頁而不觸發 Modal。
  * 綁定 Modal 關閉按鈕（`.modal-close`）、遮罩背景點擊（`e.target === modalBackdrop`）以及 `document` 的 `keydown`（`e.key === 'Escape'`）關閉 Modal。

### 3.3 模組 C：粉絲應援表單驗證與回饋 (`contact.html`)

* 檢查 `const cheerForm = document.getElementById('cheer-form'); if (!cheerForm) return;`。
* 監聽 `submit` 事件：
  1. 執行 `e.preventDefault()`。
  2. 讀取暱稱（`.trim()`）、Email（`.trim()`）、選擇應援對象（`<select>` 選中項目的文字）、應援訊息（`.trim()`）。
  3. 若任一必填欄位為空，於 `#form-feedback` 顯示錯誤提示；驗證通過後，於 `#form-feedback` 顯示成功提示框（例如：`感謝 ${nickname} 的應援！給「${targetMember}」的打氣訊息已成功送出！`），並呼叫 `cheerForm.reset()`。

---

## 階段四：四個 HTML 頁面語意標籤實作清單

### 4.1 統一 `<head>` 與導覽列規範

* 每個頁面 `<head>` 皆引入 `<link rel="stylesheet" href="style.css">` 並於 `</body>` 前引入 `<script src="script.js"></script>`。
* 導覽列統一採用 `<header class="site-header"><nav class="navbar container">...</nav></header>`，4 頁相對路徑統一為：
  * `href="index.html"`（首頁）
  * `href="team.html"`（成員介紹）
  * `href="services.html"`（入坑指南）
  * `href="contact.html"`（粉絲應援）
* 當前頁面對應的 `<a>` 必須加上 `class="nav-link active"` 與 `aria-current="page"`。

### 4.2 各頁面核心語意結構

* **`index.html`**：`<main>` 內依序包含 `<section class="hero">`、`<section class="intro-stats">`（內含 3 個 `<article class="stat-card">`）、`<section class="quick-links">`（內含 2 個 `<article class="link-card">`）。
* **`team.html`**：`<main>` 內包含 `<section class="page-header">`、`<section class="members-grid">`（依官方年齡序排列 9 個 `<article class="member-card" data-member-id="...">`），以及 `<div id="member-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-hidden="true">`。
* **`services.html`**：`<main>` 內包含 `<section class="page-header">` 與 `<section class="style-guides">`（包含 3 個 `<article class="guide-card">`，分別呈現「元氣甜美風」、「復古成熟風」、「自信歐美流行風」及 YouTube MV 外連按鈕）。
* **`contact.html`**：`<main>` 內包含 `<section class="page-header">` 與 `<section class="contact-layout">`（左側 `<aside class="social-portal">` 放官方社群連結，右側 `<section class="cheer-form-section">` 放 4 欄位 `<form id="cheer-form">` 與 `<div id="form-feedback" aria-live="polite"></div>`）。

---

## 階段五：上線前驗收清單 (QA Checklist)

- [ ] **技術棧合規**：全站無任何框架、CDN 套件或建置依賴，直接雙擊開啟 `index.html` 可正常瀏覽並切換至其他 3 頁。
- [ ] **色票與 CSS 變數**：`style.css` 頂部正確宣告 `--primary-color: #FF5FA2`、`--secondary-color: #FCC89B`、`--dark-text: #222222`。
- [ ] **成員順序與互動**：`team.html` 9 位成員嚴格依官方年齡序（Nayeon 至 Tzuyu）排列；點擊卡片可開啟 Modal 並正確顯示該成員資料；點擊 IG 按鈕不會誤開 Modal；按 `Esc` 或點擊遮罩可正常關閉 Modal。
- [ ] **RWD 單欄斷點**：在瀏覽器開發者工具切換至 `767px` 以下寬度時，漢堡選單正常運作，且所有多欄網格皆已切換為單欄排版（無水平捲軸溢出）。
- [ ] **表單互動與無報錯**：`contact.html` 送出應援表單後顯示正確應援對象與成功訊息，且瀏覽器 Console 在 4 個頁面切換與操作過程中皆無任何 JavaScript 錯誤。