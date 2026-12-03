# Tiến độ dự án — SMART MATH LEARNING (Cloudflare Full-Stack)

Cập nhật lần cuối: 2026-12-03

- [x] Sao lưu dự án cũ vào `.local/backup_v4_github_only/` và cài đặt `katex`, `@types/katex`, `motion`.
- [x] Kiểm tra Cloudflare Free (`wrangler whoami`, `wrangler d1 list`) và tái sử dụng D1 `smart-math-learning-dev` (`6b210c81-0c35-4554-b471-427fbde0c4a8`).
- [x] Tạo & áp dụng migration `0002_full_schema.sql` (đủ 11 bảng) lên cả D1 `--local` và `--remote`.
- [x] Xây dựng Backend Hono (`web/worker/index.mjs`): Google OIDC verification, HS001 + 128-bit secret auth, chống brute-force, cookie `HttpOnly`, CSRF, CRUD 5 cấp, quản lý HS, Backup/Restore JSON.
- [x] Xây dựng Frontend React + shadcn/ui + KaTeX + Motion (`HomeLanding.tsx`, `StudentPortal.tsx`, `AdminDashboard.tsx`).
- [x] Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.04s`) và Playwright E2E + bảo mật (`e2e-cloudflare-fullstack.mjs`) đạt **PASS**.
- [x] Triển khai lên Cloudflare Workers Free (`https://smart-math-learning-dev.smart-math-learning-web.workers.dev`).
- [x] Cài đặt Worker Secrets (`GOOGLE_CLIENT_ID`, `OWNER_EMAIL`) và xác minh `/api/health` trả `mode: "production-ready"`, `adminReady: true`, `d1Bound: true`.
- [x] Đồng bộ mã nguồn sạch lên GitHub (`https://github.com/dttung210/smart-math-learning`).
