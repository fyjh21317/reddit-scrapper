# 產品設計文件：N8N Subreddit 精選瀏覽器 (N8N Feed)

## 1. 為什麼 (Why)

為了提供 N8N 社群使用者一個更直觀、現代化且專注的閱讀體驗，我們需要開發一個獨立的瀏覽器來展示 r/n8n 的熱門內容。既有的 Reddit 介面資訊量過大，此專案旨在過濾雜訊，以高效、美觀的方式呈現最有價值的討論與自動化流程分享。

## 2. 核心功能 (Core Features)

- **即時熱門看板**: 自動抓取並展示 r/n8n 的 "Top" (本週/本月) 貼文。
- **優化閱讀體驗**:
  - **卡片式設計**: 清晰呈現標題、摘要、作者與互動數據（Upvotes, Comments）。
  - **視覺化標籤**: 針對不同類型的貼文（如 Question, Share, Help）標示對應顏色的 Tag（若來源資料支援）。
  - **響應式排版**: 在桌面與行動裝置上皆提供最佳瀏覽體驗。
- **直覺互動**:
  - **快速預覽**: 點擊卡片可展開查看貼文內文預覽 (Text Preview)。
  - **一鍵跳轉**: 提供按鈕直接前往 Reddit 原文參與討論。

## 3. UI/UX 設計規範 (Design Guidelines)

- **視覺風格**: Premium & Tech-focused。
  - **主色調**: N8N 品牌色 (`#FF6D5A`) 作為強調色，搭配深色背景 (`#0F172A`) 營造沈浸感。
  - **字體**: `Inter` 或 `Plus Jakarta Sans`，強調可讀性與現代感。
  - **特效**: 運用微妙的漸層 (Gradients) 與毛玻璃 (Glassmorphism) 效果提升質感。
- **互動細節**:
  - Hover 狀態需有平滑的 Scale 或 Shadow 變化。
  - 列表載入時使用 Skeleton Screen 避免版位跳動。
  - 所有轉場皆需搭配輕快的動畫 (Ease-out)。

## 4. 技術架構 (Technical Stack)

依據 User Rules 規範採用以下技術棧：

- **Frontend Framework**: **Next.js 14+ (App Router)** - 提供最佳的效能與 routing 機制。
- **Language**: **TypeScript** - 確保型別安全與開發效率。
- **UI Library**: **React** - 建構可重用的元件。
- **Styling**: **Tailwind CSS** - 快速打造客製化且一致的設計系統。
- **Backend / Data Fetching**: **Next.js Server Actions / Route Handlers** - 處理 Reddit API 請求與資料清洗，避免前端直接暴露 API 邏輯（雖 Reddit Public API 可公開存取，但後端轉發可預留快取與錯誤處理空間）。
- **Data Source**: Reddit JSON API (`https://www.reddit.com/r/n8n/top.json`).

## 5. 完成標準 (Definition of Done)

1.  **功能面**: 網頁能成功載入並顯示 r/n8n 至少 10 筆熱門貼文。
2.  **UI/UX**:
    - 畫面符合現代化設計標準，無跑版。
    - 在模擬的手機與桌面寬度下皆能正常瀏覽。
    - 互動元素（按鈕、連結）皆有正確的 Hover/Active 狀態。
3.  **程式碼**:
    - 完成 TypeScript 型別定義 (無 `any`)。
    - 通過 ESLint/Prettier 檢查。
    - 無明顯 Console Errors。
