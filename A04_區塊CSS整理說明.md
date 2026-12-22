# A04 區塊 CSS 整理紀錄

## 本次處理原則
- 將原 `AI-work.css` 完整複製為 `sections.css`，並讓 HTML 改載入 `sections.css`。
- CSS 規則內容逐字保留，沒有改 selector、宣告值、媒體查詢或排列順序。
- 原 `AI-work.css` 保留在資料夾作為回復備份，但不再由 HTML 載入，避免重複套用。
- 這一階段先完成區塊樣式檔案歸位；共用元件的抽取需逐一比對 HTML 實際使用範圍，避免把區塊專屬樣式誤抽成全域樣式。

## 原始區塊標記盤點
- CSS 第 2 行：01 Hero 首頁主視覺
- CSS 第 306 行：03 Philosophy 品牌理念
- CSS 第 512 行：04 Product 產品總覽
- CSS 第 770 行：05-07 Battery 電池介紹
- CSS 第 955 行：05 傳統鉛酸
- CSS 第 972 行：06 AGM
- CSS 第 1027 行：07 鋰鐵電池
- CSS 第 1090 行：08 Comparison 電池比較
- CSS 第 1435 行：09 Knowledge 電池構造
- CSS 第 1633 行：10 Battery Knowledge
- CSS 第 1923 行：11 Maintenance 電池保養
- CSS 第 2111 行：12 故障排除
- CSS 第 2326 行：13 品質把關
- CSS 第 2529 行：14 保固服務
- CSS 第 2646 行：15 購買通路
- CSS 第 2834 行：16 常見問題
- CSS 第 2955 行：17 聯絡我們
- CSS 第 3161 行：18 Footer

## 驗證
- `sections.css` 與原 `AI-work.css` SHA-256 完全一致。
- HTML 只載入 `sections.css`，不會同時載入舊 `AI-work.css`。
- 其他 CSS 載入順序不變。
- HTML 圖片路徑及 JS 檔案未修改。
- 尚未進行瀏覽器視覺、互動、RWD 與 Console 測試。