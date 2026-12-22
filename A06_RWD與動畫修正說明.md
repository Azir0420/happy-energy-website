# 喜哉い能量｜A06 RWD 與 WOW 動畫修正

## 本次修改
1. 新增 `css/a06-responsive.css`，補強平板與手機版的排版、導覽列、圖片寬度、比較表水平捲動、表單字級及長文字換行。
2. 在 `index.html` 的 CSS 載入清單中，於 `inline-overrides.css` 後載入 `a06-responsive.css`，讓 A06 規則能在原有樣式之後生效。
3. 將三個使用 `animate__fadeInDown` 且 `data-wow-iteration="2"` 的標題改為 `data-wow-iteration="1"`，避免相同進場動畫重複播放。
4. 保留原本 WOW.js、動畫類型、其他區塊結構、圖片與互動程式。

## 靜態檢查
- HTML 本地資源引用：未發現缺失。
- HTML ID：未發現重複。
- CSS 大括號配對：全部通過。
- `data-wow-iteration="2"`：0 處。
- `animate__fadeInDown`：保留 6 處，皆不再設定重複播放。

## 尚未完成的驗證
本次未執行真實瀏覽器的桌面、平板、手機截圖比對，也未實際操作導覽列、表單或所有互動。請在瀏覽器中以約 1440px、768px、390px、360px 寬度檢查；若有特定區塊跑版，提供截圖即可針對該區塊微調。


## S10 圖片完整顯示補正
- 原因：`.knowledge-photo img` 原本設定固定高度（桌面 390px、平板 340px、手機 260px），並使用 `object-fit: cover`，縮小容器時會裁切圖片內容。
- 修正：在 A06 響應式樣式最後加入 `#s10 .knowledge-photo img` 規則，改為 `height: auto`、`object-fit: contain`，讓圖片依原始比例縮放並完整顯示。
- 修正範圍限定於 S10，不影響其他區塊圖片。
