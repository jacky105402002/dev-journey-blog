# Development Decisions

這份文件是重新開發前的決策清單。正式寫程式前，應先和 Jacky 確認以下問題。

## 0. 必問問題

每次開始新的專案開發前，必須先問：

「這個新專案要不要採用 AItogo 開發方式？」

若回答要，先產出簡短技術決策，再開始 scaffold 或寫程式。

若回答不要，依專案需求另外選型，並說明取捨。

## 1. 開發方式

待選：

- 靜態內容網站：適合文章、作品集、SEO，後台可先不做。
- 全端 Web App：適合需要登入、後台、資料庫與內容管理。
- Headless CMS 前台：適合未來內容量增加、需要後台編輯。
- 本機內容管理工具：適合先整理 GitHub 專案與文章草稿，不急著公開。

目前已確認：採用 AItogo。

## 2. 語言與框架

待確認：

- TypeScript / JavaScript
- Astro
- Next.js
- Nuxt
- Laravel
- Python 後端
- 其他使用者指定技術

目前已確認：

- 前端：React + Vite + TypeScript + Tailwind CSS + shadcn/ui。
- 後端：NestJS + TypeScript + Swagger + Prisma。
- 資料庫：PostgreSQL。

## 3. 執行與部署環境

待確認：

- 本機開發環境
- GitHub Pages
- Vercel
- Zeabur
- VPS
- Docker

目前已確認：

- 開發：Docker Compose。
- 部署：Zeabur。

## 4. 內容儲存方式

待確認：

- Markdown / MDX
- JSON
- SQLite
- PostgreSQL
- Headless CMS
- GitHub API 同步

目前已確認：PostgreSQL + Prisma。

但因為這是學習型專案，第一步可以先設計資料模型，再逐步接資料庫。

## 5. 後台範圍

待確認：

- 是否需要登入
- 是否需要草稿與發布狀態
- 是否需要圖片上傳或截圖管理
- 是否需要 GitHub repo metadata 同步
- 是否需要文章版本紀錄

目前未決，需切成三個產品面向確認：

- 前台：對外 RWD 網站。
- Web App：手機端編輯體驗。
- Web 後台：PC 編輯與管理體驗。

## 6. 正式開發前應問使用者

開始實作前，應至少確認：

1. 這個新專案要不要採用 AItogo 開發方式？
2. 第一階段要先做前台、手機 Web App，還是 PC Web 後台？
3. 第一版需要登入嗎？
4. 內容要先接 PostgreSQL，還是先用假資料理解前後端流程？
5. 學習時每一步要先講概念、再做檔案、最後跑起來驗證嗎？
