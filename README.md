# Dev Journey Blog

這個專案目前回到重新開發前的規劃階段。

目標不是先決定框架或直接做完整範例，而是把「side project 開發歷程 + AI coding 工作流實驗室」的內容定位、資料模型、UUX 方向與技術選型先整理清楚，再開始正式實作。

## 產品範圍

這個部落格會分成三個部分：

1. 前台：對外介紹與分享使用的一般 RWD 網站。
2. Web App：手機端 Web App，供 Jacky 在手機上編輯內容。
3. Web 後台：PC Web 後台，供 Jacky 在桌機上編輯與管理內容。

## 目前狀態

- 內容策略已整理在 [docs/content-strategy.md](C:/code/codex/dev-journey-blog/docs/content-strategy.md)。
- 先前過早產出的 Node 靜態原型已移到 [archive/prototype-node-static](C:/code/codex/dev-journey-blog/archive/prototype-node-static) 保存。
- 可保留的 UUX 方向整理在 [docs/uux-direction.md](C:/code/codex/dev-journey-blog/docs/uux-direction.md)。
- 重新開發前要先回答的技術問題整理在 [docs/development-decisions.md](C:/code/codex/dev-journey-blog/docs/development-decisions.md)。
- AItogo 開發方式整理在 [docs/aitogo-development.md](C:/code/codex/dev-journey-blog/docs/aitogo-development.md)。
- 本專案已確認的技術決策整理在 [docs/technical-decision.md](C:/code/codex/dev-journey-blog/docs/technical-decision.md)。

## 重新開發前先決定

1. 是否採用 AItogo 開發方式。
2. 三個產品面向的第一版範圍：前台、手機 Web App、PC Web 後台。
3. 內容來源：Markdown/MDX、JSON、資料庫、GitHub API、或 CMS。
4. 後台需求：是否需要登入、草稿、版本控管、圖片管理、部署同步。
5. 學習節奏：每一步先講解目的，再實作最小片段，最後驗證。

## 保留原型

`archive/prototype-node-static/` 只是參考原型，不代表正式開發方向。

保留原因：

- 首頁資訊架構可參考。
- 專案卡片、文章時間軸、簡易後台概念可參考。
- 色彩、間距、卡片密度與整體 UUX 你目前覺得可接受。

正式開發時應重新依照選定技術棧實作。
