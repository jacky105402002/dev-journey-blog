# AItogo Development

AItogo 是 Jacky 與 AI 協作開發時的預設候選技術組合，用來快速啟動 MVP、POC、side project、AI SaaS、商業後台與可迭代產品。

每次開始新的專案開發前，必須先詢問 Jacky：

「這個新專案要不要採用 AItogo 開發方式？」

若 Jacky 回答要使用 AItogo，優先依照以下技術選型規劃與實作；若 Jacky 回答不要，則依專案需求另外選型，並說明取捨。

## 前端

- React
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui

## 後端

- NestJS
- TypeScript
- Swagger
- Prisma

此組合適合 AI SaaS、API-first 架構、多人協作、明確 API contract 與可擴充服務。

## 資料庫與資料層

- PostgreSQL 為主要資料庫。
- Prisma 只放在 TypeScript 後端，例如 NestJS。

## 環境與部署

- 開發：Docker Compose for local development。
- 部署：Zeabur for MVP、POC、個人專案與早期部署。

## 版控與流程

- GitHub 作為主要版控平台。

## 使用原則

- AItogo 是優先候選方案，不是硬性限制。
- 若專案需求明顯不適合，需主動提出更合適的替代方案。
- 啟動專案時，先判斷專案類型，再從 Laravel、NestJS、FastAPI 中選擇主要後端，不預設三者都要同時使用。
- 能用單體架構先完成 MVP 時，不要過早拆成多服務。
- 只有在 AI 任務、資料處理、擴充性或部署邊界清楚時，才拆出 FastAPI 微服務。
- 前端若是後台管理需求，需評估 Filament 是否已足夠。
- 只有在需要高度客製化 UX、公開前台或 SaaS 操作介面時，才建立 React 前端。

## 採用 AItogo 時需先產出

每次採用 AItogo 時，需先產出簡短技術決策：

1. 專案類型。
2. 選用組合。
3. 不選其他組合的原因。
4. 最小可行架構。
5. 後續擴充方向。

## 本專案候選判斷

本專案包含：

- 對外前台 RWD 網站。
- 手機端 Web App 編輯體驗。
- PC Web 後台管理體驗。

若 Jacky 確認採用 AItogo，本專案可先用以下最小架構學習與開發：

- `apps/web`：React + Vite + TypeScript + Tailwind CSS + shadcn/ui。
- `apps/api`：NestJS + TypeScript + Swagger + Prisma。
- `packages/shared`：共用型別與資料模型，視需要再建立。
- `docker-compose.yml`：PostgreSQL 與本機開發服務。

第一階段不直接做完整產品，應先用最小範例學會：

1. Vite React 專案結構。
2. Tailwind 與 shadcn/ui 如何進入畫面。
3. NestJS module/controller/service 的分工。
4. Swagger 如何描述 API。
5. Prisma 如何連 PostgreSQL。
6. Docker Compose 如何啟動本機資料庫。
