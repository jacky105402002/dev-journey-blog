# Content Strategy

## GitHub 盤點摘要

目前最適合優先放進對外部落格的不是所有 repo，而是能串成一條清楚開發歷程的專案：

1. `UI-writer`: 需求到 UI 線稿的工作流，最有完整 README 與對外說服力。
2. `mvp-poc-spec-builder`: 補上產品探索到 AI-ready spec 的前置階段。
3. `engineer-post-writer`: 補上專案完成後如何轉成工程分享與社群內容。
4. `theforestmelody`: 大型公開 repo，可作為作品集候選，但需要補 README、截圖與 Demo。
5. `Tcross-NEW`: 大型公開 repo，可作為應用案例候選，但需要補產品定位。
6. `kaohsiung-travel-web-zeabur-demo`: 可作為部署與 demo 實驗紀錄。

## 部落格定位

建議定位成「side project 開發歷程 + AI coding 工作流實驗室」，而不是單純作品集。這樣可以把尚未成熟的專案也轉成有價值的學習紀錄。

## 首批文章方向

- 把 side project 整理成可公開展示的開發歷程。
- 從需求整理到 UI 線稿：UI-writer 的工作流雛形。
- 在寫 code 之前，先把 MVP/POC 規格收斂清楚。
- 工程師如何把 GitHub repo 變成可發布的技術分享。
- Tcross-NEW 專案回顧：從產品定位開始補故事。
- theforestmelody 專案回顧：補 Demo、畫面與技術架構。

## 後台資料模型

- `profile`: 個人品牌、GitHub、首頁 tagline。
- `projects`: repo、狀態、分類、摘要、故事、亮點。
- `posts`: 標題、日期、狀態、標籤、摘要、正文。

正式化時可以再加：

- `screenshots`
- `timelineEvents`
- `techStack`
- `lessons`
- `releaseNotes`
- `githubStats`
