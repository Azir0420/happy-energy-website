# 喜哉い能量｜A07 HTML 結構、SEO 與無障礙整理

## 本次處理範圍
以 A06「S10 圖片完整顯示修正版」為來源，只針對 `index.html` 做低風險整理；原本 section、ID、class、導覽連結、產品內容、圖片路徑、購物網址、CSS 與 JS 檔案均保留。

## A07 修改內容
1. SEO 基礎資訊
   - 更新頁面 title，加入品牌與機車電池產品主題。
   - 新增 meta description。
   - 新增 theme-color。
   - 新增 Open Graph 基本資訊（type、locale、site_name、title、description）。
   - 未加入 canonical、og:url 或 og:image，避免在未確認正式網址與分享圖時填入錯誤資料。

2. 導覽列無障礙
   - 為 Bootstrap 導覽列切換按鈕補上 aria-controls、aria-expanded 與 aria-label。
   - 保留原本 data-bs-toggle、data-bs-target 與 Bootstrap 行為。

3. 圖片載入效能
   - 19 張圖片中，首屏前兩張保留一般載入。
   - 其餘 17 張加入 loading="lazy" 與 decoding="async"。
   - 所有圖片原本 alt 文字均保留。

4. 聯絡表單標籤關聯
   - 姓名、Email、詢問類型、訊息內容 label 分別連結對應控制項。
   - 新增對應 id/name，姓名與 Email 加入 autocomplete。
   - 保留原有表單欄位、placeholder、required 與送出按鈕。
   - 注意：本次沒有新增表單後端或寄信功能；原始 form 未設定 action/method，不能視為已具備實際送信能力。

## 靜態檢查
- 重複 ID：0。
- 缺少 alt 的圖片：0。
- 未關聯表單標籤：0。
- 本地 href/src 路徑缺失：0。
- 圖片 lazy loading：17/19。
- 原有 18 個 section ID 保留。
- 未進行搜尋引擎實際收錄、社群分享預覽或瀏覽器效能量測。

## 尚待後續確認
- FAQ 中仍有 AGM 相關問題，是否需要依目前產品內容改寫，需另行確認。
- 若要補 canonical、og:url、og:image，需先確認正式對外網址與正式分享圖片。
- 表單若要正式收件，需另行確認後端/API 或第三方表單服務。
