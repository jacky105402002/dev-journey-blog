# Technical Decision

## 決策狀態

已確認採用 AItogo 開發方式。

GitHub repository:

`https://github.com/jacky105402002/dev-journey-blog.git`

## 專案類型

Dev Journey Blog 是一個個人內容產品與管理系統，包含三個使用面：

1. 前台：對外介紹與分享使用的一般 RWD 網站。
2. Web App：手機端 Web App，供 Jacky 快速編輯文章、專案與開發紀錄。
3. Web 後台：PC Web 後台，供 Jacky 完整管理內容、草稿、發布狀態與專案資料。

這不是單純靜態作品集，而是具備內容管理、API、資料庫與後續擴充需求的全端 Web App。

## 選用組合

### 前端

- React
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui

選用原因：

- React 適合同時承載前台、手機 Web App 與 PC 後台。
- Vite 適合快速開發與學習，啟動成本低。
- TypeScript 可讓前後端資料模型更明確。
- Tailwind CSS 適合快速建立可維護的 RWD 介面。
- shadcn/ui 適合後台表單、列表、對話框、按鈕與操作元件。

### 後端

- NestJS
- TypeScript
- Swagger
- Prisma

選用原因：

- NestJS 適合 API-first 架構與清楚的 module/controller/service 分工。
- Swagger 可在學習階段直接看懂 API contract。
- Prisma 可用 TypeScript 管理資料模型、migration 與 database access。
- 前後端同為 TypeScript，降低學習時的語言切換成本。

### 資料庫

- PostgreSQL

選用原因：

- 適合作為內容、文章、專案、標籤、使用者、發布狀態的主要資料庫。
- 後續若需要全文搜尋、關聯查詢或部署到 Zeabur，也有成熟支援。

### 環境與部署

- 開發：Docker Compose for local development。
- 部署：Zeabur for MVP、POC、個人專案與早期部署。
- 版控：GitHub。

## 不選其他組合的原因

### 不先選純靜態網站

前台可以靜態化，但本專案還包含手機 Web App 與 PC 後台，需要 API、資料庫與內容管理流程。

### 不先選 Laravel / Filament

Laravel / Filament 很適合快速做後台，但本專案同時需要高度客製化前台、手機 Web App，以及學習 React + NestJS 的目標，因此本次優先採用 AItogo 的 TypeScript 全端路線。

### 不先選 FastAPI

目前第一階段需求是內容管理與一般 API，不是 AI 任務服務、資料處理管線或 Python 生態需求。若後續出現 AI 分析、文章生成、repo metadata 處理等明確邊界，再評估拆出 FastAPI 微服務。

### 不先拆微服務

MVP 階段用單一 NestJS API + PostgreSQL 足夠。過早拆服務會增加 Docker、部署、資料同步與學習負擔。

## 最小可行架構

第一階段採用 monorepo：

```text
apps/
  web/       React + Vite frontend
  api/       NestJS backend
packages/
  shared/    optional shared types
docker-compose.yml
```

第一階段只做必要能力：

- 前端能跑起來，看到三個入口：前台、手機 Web App、PC 後台。
- 後端能跑起來，提供健康檢查 API。
- Swagger 能打開，看得到 API 文件。
- PostgreSQL 能透過 Docker Compose 啟動。
- Prisma 能連到 PostgreSQL。

## 學習式開發節奏

本專案不是一次做完，而是每一步採用：

1. 先說明這一步在整體架構中的目的。
2. 再建立或修改最少量檔案。
3. 接著執行指令驗證。
4. 最後整理 Jacky 需要理解的重點。

## 建議下一步

下一步先做 Step 1：建立 monorepo 根目錄基礎。

目的：

- 建立專案的最外層 `package.json`。
- 決定 package manager。
- 準備 `apps/` 與 `packages/` 目錄。
- 不建立完整前後端內容。

開始 Step 1 前需確認：

- package manager 使用 npm、pnpm，還是 yarn。
- 是否現在初始化 git 並連到 GitHub remote。
