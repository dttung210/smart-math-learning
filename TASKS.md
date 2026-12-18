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
- [x] Cập nhật 2026-12-18 (VioEdu Game Module `/game` + Admin `Kho Trò chơi`):
  - Tách biệt 100% khỏi Ôn Lý thuyết (`chapter_flashcards`, `chapter_arena_attempts`), tạo migration `0013_game_vioedu.sql` (`game_questions`, `game_stage_attempts`, `game_student_wallet`).
  - Rà soát 4 bộ phiếu Toán 6–9 KNTT, loại trùng lặp phương án/lỗi công thức bằng KaTeX strict và bổ sung câu hỏi Lý thuyết: tổng `1,605` câu trên D1 Remote (`Toán 6`: 372, `Toán 7`: 403, `Toán 8`: 412, `Toán 9`: 418).
  - Xây dựng `GameView.tsx`, `AdminGameTab.tsx` (hỗ trợ nhập hàng loạt từ `.docx`/`.txt`/`.csv`) và các API `/api/game/*`, `/api/admin/game/*`.
  - Kiểm thử `npm run check` (5/5 unit tests + Vite build) và Playwright E2E (`e2e-cloudflare-fullstack.mjs` -> `ok: true`, `vioEduGameTested: true`) đạt **PASS**.
  - Triển khai production lên `https://toan.thaytung.workers.dev` (Version ID `b04f8d34-1a7c-4f8f-9714-454c711e3851`).
- [x] Cập nhật 2026-12-18 (Tái bố trí Bảng điều khiển Admin & Giao diện Ôn thi vào 10):
  - Thêm dấu `×` xóa lớp nhanh kèm xác nhận an toàn và xử lý khóa ngoại D1 đầy đủ trong `worker/index.mjs`.
  - Tách riêng tab **Ghép cặp Lý thuyết** (`AdminFlashcardsTab.tsx`) ra khỏi `Học liệu & Video` và cố định cùng tab **Kho Trò chơi** trong `BẢNG ĐIỀU KHIỂN`.
  - Tạo migration `0014_on_thi_10_tracks.sql` chia lớp `Ôn thi vào 10` thành 2 nhóm (**Kiến thức vào 10 cơ bản** & **Các chủ đề Ôn thi vào 10**) và giao diện `AdminCourseTracksPanel.tsx` nhập trực tiếp Tên chủ đề + Link YouTube/Drive.
  - Kiểm thử `npm run check` (5/5 unit test + `vite build`) và `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`); triển khai production Version ID `61821665-6652-4d29-b817-8a42904935df`.
