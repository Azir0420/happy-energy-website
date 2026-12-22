# A02｜CSS 分層架構盤點

基準版本：A01 圖片連結修正版。此階段只盤點與建立整理規則，未搬移、刪除或改寫任何既有 CSS 規則。

## 1. 目前載入順序

1. `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css`
2. `css/AI-work.css`
3. `css/myall.css`
4. `css/brand-colors.css`
5. `https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css`
6. `css/inline-overrides.css`


## 2. 現有 CSS 檔案盤點

| 檔案 | 大小 | 行數 | 目前判定 | A03 處理原則 |
|---|---:|---:|---|---|
| `AI-work.css` | 55236 bytes | 3420 | S01～S18 主要區塊樣式，含多組 RWD | 依 section 分組；先比對重複 selector 與斷點 |
| `myall.css` | 14843 bytes | 856 | 混有舊專案/作品集樣式、全域規則與外部字體 import；需逐項查 HTML 使用情況 | 先查是否有被目前 HTML 使用的 class；不直接刪除 |
| `brand-colors.css` | 424 bytes | 17 | 品牌色票變數，保留為設計 token 來源 | 保留獨立檔案，避免變數重複定義 |
| `inline-overrides.css` | 13833 bytes | 690 | 品牌改造覆蓋、導覽列、購物區塊與 RWD | 拆出全域/品牌/購物專區時保留原始層疊順序 |
| `animate.css` | 57095 bytes | 2745 | 第三方 Animate.css 動畫庫，保持原樣 | 不拆、不改、不重命名 |


## 3. 重要風險

- `myall.css` 含有作品集/時間軸類樣式（例如 `.timeline`、`.project` 等區塊），與目前品牌網站未必相關；但在確認 HTML、JS 是否使用前不可刪除。
- `AI-work.css` 有 25 個 `@media` 區塊，RWD 規則分散在各區段內；不可直接抽離而改變 CSS 規則的先後順序。
- `inline-overrides.css` 有 3 組 `:root`，並包含品牌視覺覆蓋；需先盤點變數引用與重複定義。
- `brand-colors.css`、`inline-overrides.css`、`myall.css` 都有全域變數或全域 selector，必須避免變數名稱衝突及全域樣式污染。
- `animate.css` 是第三方套件，保留原始內容與授權註記。

## 4. 建議目標分層（A03 起逐步建立）

```text
css/
├── brand-colors.css       # 品牌色票 token（現有，保留）
├── base.css               # reset、字體、body、基礎文字
├── layout.css             # header、nav、section、footer、容器
├── components.css         # 按鈕、卡片、表單、標籤、表格等共用元件
├── sections.css           # S01～S18 專屬樣式（依原始順序）
├── responsive.css         # 只有在確認可安全搬移時才集中 RWD
├── animate.css            # 第三方動畫（現有，保留）
└── legacy-myall.css       # 若仍有使用，先隔離保留；確認無用後再另行決定
```

## 5. A03 前置檢查清單

1. 列出 `myall.css` 所有 selector，與 HTML class/id 及 JS 動態 class 逐一比對。
2. 盤點 `AI-work.css` 與 `inline-overrides.css` 的重複 selector，確認是否屬於刻意覆蓋。
3. 盤點 CSS 變數定義與引用，避免更名造成斷裂。
4. 確認 CSS 載入順序後，才建立新檔並逐批搬移規則。
5. 每批搬移後比對原始與新版本，確保圖片、導覽、動畫、表單、購物區塊與 RWD 不變。

## 6. 本階段修改紀錄

- HTML：未修改。
- CSS：未修改。
- JS：未修改。
- 圖片與路徑：未修改。
- 本文件：新增 A02 CSS 架構盤點。
