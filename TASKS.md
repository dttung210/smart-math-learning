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
- [x] Big Update 2026-12-18 (**App Edition 6.0 — Tái cấu trúc toàn bộ 5 tab**):
  - **App Shell & Mobile Bottom Bar**: Thiết kế lại `index.css` + `App.tsx` (hệ bề mặt `.app-glass` / `.app-surface`, con trỏ tab trượt `layoutId="appNavPill"`, thanh điều hướng đáy 5 nút trên điện thoại).
  - **Trang chủ (`HomeLanding.tsx`)**: Bento Command Hub 12 cột với Interactive KaTeX Formula Explorer theo lớp và 4 module launchpad.
  - **Học sinh (`StudentPortal.tsx`)**: Library kiểu Netflix + Continue Hero Banner, phòng học Cinema Studio, Action Dock gọn, bong bóng Q&A nâng cao tránh Bottom Bar mobile (`bottom-20 md:bottom-5`).
  - **Diễn đàn (`ForumView.tsx`)**: Social Study 2 cột (Sticky filter sidebar + Feed + dán ảnh `Ctrl+V`).
  - **Trò chơi (`GameView.tsx`)**: Adventure Stage Map, thanh tiến độ XP lên hạng, phím tắt bàn phím (`1-4` / `A-D`), Bục Top 3 Podium.
  - **Giáo viên (`AdminDashboard.tsx`)**: Command Console Header + KPI Strip gọn, Hộp thư Hỏi đáp 1–1 chia 2 cột kiểu Messenger/Zalo.
  - Kiểm thử `npm run check` (`vite build` 5.21s), Playwright E2E (`ok: true`) và triển khai production lên `https://toan.thaytung.workers.dev` (Version ID `2dd5311e-3dbd-406d-90aa-65c614d79928`).
- [x] Cập nhật 2026-12-18 (**Game Hub Organization v6.1 — Nâng cấp toàn bộ tổ chức Trò chơi `/game`**):
  - Áp dụng migration `0015_game_modes_vault.sql` lên D1 local & remote (`wrong_q_ids`, `best_blitz_score`, `best_combo`, `unlocked_badges`).
  - Nâng cấp backend (`worker/index.mjs`): sắp xếp Chương theo số La Mã I–X, lọc Bảng Xếp Hạng theo khối lớp (`?lbGrade=`), hỗ trợ chế độ `blitz` 60s / `theory` / `mistakes`, API `/api/game/practice/check` chấm tức thì, `/api/game/lifeline` (`50/50`, `Gợi ý`, `+15s` bằng Kim cương ảo, khóa ở Đấu trường Lần 1).
  - Nâng cấp `GameView.tsx`: Nút *Chơi tiếp gợi ý*, bộ lọc tiến độ chặng + chia nhóm Học kỳ I / II, 3 chế độ chơi + Kho câu từng làm sai + tab Huy hiệu thành tích.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` 4.97s) và `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`); triển khai production Version ID `e5f3ceaf-969f-480c-91f0-5d3f50d04bbe`.
