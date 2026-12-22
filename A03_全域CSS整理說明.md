# A03 全域 CSS 整理說明

## 本次調整
- 新增 `css/base.css`，集中管理全站設計變數、盒模型、文件捲動、字體、基本文字色、section 錨點偏移、鍵盤焦點及手機版區塊間距變數。
- `index.html` 在 `brand-colors.css` 後載入 `base.css`，其後仍維持原有 animate.css 與 inline-overrides.css 載入順序。
- 從 `inline-overrides.css` 移出上述全域基礎規則，避免同一組基礎規則分散維護。
- 未修改 HTML section、ID、class、圖片路徑、JS、動畫初始化或產品內容。
- `myall.css` 暫時保留，未刪除其中可能仍被使用的共用 class；舊樣式清理留待後續確認。

## 驗證
- 已確認 HTML 引用的 `image/` 圖片路徑仍存在。
- 已確認 CSS 引用檔案均存在。
- 本次為靜態檔案檢查，尚未宣稱完成瀏覽器視覺、互動、RWD 或 Console 測試。
