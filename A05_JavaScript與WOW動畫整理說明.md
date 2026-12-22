# A05｜JavaScript 整理與 WOW.js 動態效果調整

## 本次修改
- 將 index.html 內的 WOW.js 初始化程式移至 `js/main.js`，集中管理網站動畫初始化。
- 保留原本 `js/wow.min.js`，不更換 WOW.js 版本。
- 修正錯誤動畫 class：`animate__fadeInUpInUp` → `animate__fadeInUp`。
- 依照元件角色加入較多動畫變化：標題使用 `fadeInDown`、部分圖片使用 `zoomIn`、卡片使用 `slideInUp`，聯絡表單使用 `fadeInRight`。
- 故障排除與品質把關清單加入輕微交錯延遲，避免四個項目同時出現。
- 尊重 `prefers-reduced-motion`；使用者偏好減少動態效果時，內容直接顯示，不執行 WOW 動畫。
- WOW.js 未成功載入時，將動畫元素設為可見，避免內容被隱藏。

## 保留項目
- 保留所有 section、ID、主要 DOM 結構、圖片路徑、導覽與購物連結。
- 保留 Animate.css CDN 與原本 Animate.css 4.1.1 class 命名方式。
- 保留 WOW.js 原始檔與既有動畫元素，僅調整指定動畫 utility class 及少量 delay。

## 檢查範圍與限制
- 已檢查 HTML 中 WOW 動畫 class、script 引用與本地資源路徑。
- 已確認所有 `animate__*` 動畫名稱均由 Animate.css 4.1.1 CDN 提供的常用動畫命名支援（需網路可正常載入 CDN）。
- 尚未進行實際瀏覽器的桌面/手機視覺測試，也未宣稱已通過 Console 或效能測試。
