# Tiến độ dự án — SMART MATH LEARNING (Cloudflare Full-Stack)

Cập nhật lần cuối: 2026-12-18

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
- [x] Cập nhật 2026-12-18 (**Game Hub v6.2 — Tinh giản về 1 Trò chơi duy nhất theo duyệt của giáo viên**):
  - Loại bỏ các chế độ phụ rời rạc trên giao diện `/game` (Tốc độ 60s, Đấu trí Lý thuyết riêng, Kho câu sai, Huy hiệu), tập trung 100% vào **1 trò chơi duy nhất — Chinh phục Chặng Đấu trường Toán học (Kiểu 1)**.
  - Giữ gọn đúng 3 tab (`Bản đồ Chặng`, `Bảng Xếp Hạng`, `Đổi Khung Avatar`), phân nhóm Học kỳ I/II theo Chương I–X, 1 nút chơi chính mỗi chặng (`Chinh phục ngay • Tính XP` / `Chơi lại luyện tập (0 XP)`), và lọc Xếp hạng theo Khối lớp.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` 4.97s) và `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`); triển khai production Version ID `fab7da3f-5acb-484b-a8e9-3be348a61310`.
- [x] Cập nhật 2026-12-18 (**Forum Upgrade v6.3 — Đăng Ẩn Danh, Thanh 5 Biểu Cảm & Bảng Chọn Icon**):
  - Tạo & áp dụng migration `0016_forum_anon_reactions.sql` lên D1 `--local` & `--remote` (`is_anonymous`, `reaction`, bảng `forum_comment_likes`).
  - Nâng cấp backend (`web/worker/index.mjs`): hàm `maskForumAuthor(row, viewer)` ẩn danh tính học sinh khỏi bạn bè cùng lớp khi bật ẩn danh (`author_id: 'anon'` / `'self'`, `author_code: null`), giữ `can_delete` cho chủ bài viết/giáo viên và `real_author_hint` chỉ hiển thị riêng cho giáo viên (`admin`), cùng API phản ứng 5 biểu cảm bài viết (`like`, `love`, `insight`, `clap`, `fire`) và thả tim bình luận (`/api/forum/comments/:id/like`).
  - Nâng cấp `web/src/components/ForumView.tsx`: công tắc **Hiện tên thật / Đăng ẩn danh** cho bài đăng & bình luận, **Bảng chọn nhanh Icon cảm xúc & ký hiệu Toán học** (`√, π, Δ, ∠, ⊥, ∥, ⇒, ⇔, ≈, ≥, ≤, ∈, ², ³, °`), **Thanh 5 biểu cảm** bài viết và nút **Thả tim bình luận**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.92s`), `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `forumUpgradeTested: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev` (Version ID `cd78525c-b650-445e-b056-dc7151a9904c`).
- [x] Cập nhật 2026-12-18 (**Home Redesign v6.4 — Sửa lỗi Logo/KaTeX & Tái cấu trúc toàn bộ Trang chủ**):
  - Cắt chuẩn vuông `512x512` logo **TOÁN THẦY TÙNG** (`web/src/assets/brand-logo.jpg` & `web/public/logo-toan-thay-tung.jpg`), nhúng qua Vite asset hash trong `App.tsx` kèm `onError` SVG fallback và dọn sạch nhãn `APP 6.0` trên header.
  - Sửa triệt để lỗi KaTeX bị mất dấu căn `\sqrt` và gạch phân số `\frac` (do `bg-clip-text text-transparent` làm `border-bottom` & SVG trong suốt).
  - Tái cấu trúc toàn diện `web/src/components/HomeLanding.tsx` theo bố cục 3 tầng: Hero tập trung cho học sinh + Sổ tay Công thức KaTeX tương tác (`Toán 6–9`, `Vào 10`), Bản đồ 6 khối lớp phân màu rõ rệt kèm công thức tiêu biểu, và Khung 4 không gian học tập + Hướng dẫn vào lớp 3 bước.
  - Bổ sung kiểm tra `homeVisualAuditOk` (xác thực `naturalWidth > 0`, màu nét phân số và kích thước SVG căn thức KaTeX) vào `e2e-cloudflare-fullstack.mjs`; chạy `npm run check` (`5/5` unit test + `vite build` `5.23s`), E2E (`ok: true`, `mobileNoOverflow: true`), kiểm chứng thực tế trên `https://toan.thaytung.workers.dev/` (Version ID `aeeaed25-f065-4647-9975-525ca555bb71`).
- [x] Big Update 2026-12-18 (**Brilliant Math Studio v7.0 — Tái cấu trúc mạnh mẽ toàn bộ Trang chủ & Hệ thiết kế**):
  - Nâng cấp `web/src/index.css` & `web/src/App.tsx`: nền sáng ngà biên tập (`#FAFAF7` / Dark `#060D10`), hệ lưới tọa độ `.studio-grid-light`, tiện ích lật thẻ 3D (`preserve-3d` / `rotate-y-180`) và **Floating App Shell** (thanh header nổi dạng viên thuốc kèm nút `Vào học` nhanh trên desktop & Floating Bottom Dock bo tròn trên mobile).
  - Xây dựng mới hoàn toàn `web/src/components/HomeLanding.tsx` theo 4 tầng tương tác thật:
    1. **Open Editorial Hero + Widget "Thử giải nhanh ngay tại đây"** (chọn Toán 6–9, bấm đáp án KaTeX kiểm tra tức thì + lời giải ngay tại Trang chủ).
    2. **Trình xem Lộ trình 6 khối lớp tương tác** (Toán 6–9 KNTT, Nâng cao 6–9, Ôn thi vào 10) với dòng thời gian các Chương và bảng công thức KaTeX chuẩn nét.
    3. **Asymmetric Bento Showcase (7/5 + 5/7)** có 4 mô phỏng giao diện thật: Video 16:9 + Infographic song song, Thẻ lật 3D tương tác tại chỗ, Bục Top 3 Đấu trường XP và Bài đăng Diễn đàn ẩn danh kèm 5 biểu cảm.
    4. **Khối Thương hiệu TOÁN THẦY TÙNG** & hướng dẫn 3 bước vào lớp.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.80s`), Playwright E2E (`e2e-cloudflare-fullstack.mjs` -> `ok: true`, `homeVisualAuditOk: true`, `forumUpgradeTested: true`, `mobileNoOverflow: true`) và xác thực live trên `https://toan.thaytung.workers.dev/` (Version ID `6552447c-babc-4bda-86e8-5c1d26e5b6f6`, `0` lỗi console/network).
- [x] Cập nhật 2026-12-18 (**Color-Banded Sections v7.1 — Phân vùng rõ rệt & Hệ màu nhận diện theo khối lớp**):
  - Nâng cấp `web/src/App.tsx`: viền header xanh ngọc đậm và **5 màu riêng biệt cho 5 tab điều hướng** (`Trang chủ`: Teal, `Học sinh`: Sky, `Trò chơi`: Amber, `Diễn đàn`: Indigo, `Giáo viên`: Slate).
  - Nâng cấp `web/src/components/HomeLanding.tsx`: phân tách 4 vùng nền rõ rệt theo nhịp **Xanh Ngọc Sâu (Vùng 1 Hero ↔ Hộp Thử Giải Nhanh nền trắng) → Xanh Băng Dịu (`#EBF6F5` Vùng 2 — đổi màu động 6 khối lớp Sky/Emerald/Teal/Amber/Indigo/Rose) → Kem Vàng Ấm (`#FDF7EB` Vùng 3 — 4 thẻ Bento có dải màu đỉnh 4px riêng) → Xanh Đêm Sâu (Vùng 4 Thương hiệu)**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `5.14s`), `e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `40cf2842-b397-40de-a72a-e62680431a48`).
- [x] Cập nhật 2026-12-18 (**Full-Site Vibrant Color Zoning v7.2 — Màu sắc rực rỡ & phân vùng rõ ràng xuyên suốt 5 khu vực web**):
  - **Trang chủ (`HomeLanding.tsx`)**: Vùng 2 đổi màu nền toàn khối theo 6 khối lớp (`Sky / Emerald / Teal / Amber / Indigo / Rose`); 4 thẻ Bento ở Vùng 3 phủ nền pastel gradient rực rỡ + viền đậm theo màu từng tính năng.
  - **Học sinh (`StudentPortal.tsx`)**: Thanh lọc khóa học Xanh Lam rực rỡ, khung Bình luận Xanh Lam dịu, thanh bên phải đổi màu động giữa **Mục lục bài giảng (Xanh Băng)** và **Infographic (Vàng Kem Ấm)**.
  - **Trò chơi (`GameView.tsx`)**: 3 tab điều hướng 3 màu riêng (`Teal / Amber / Violet`), tách rõ **Vùng Học kỳ I (Xanh Lam)** và **Vùng Học kỳ II (Tím Oải Hương)**, Bục Top 3 phủ nền Vàng Kim nổi bật.
  - **Diễn đàn (`ForumView.tsx`)**: Sidebar lọc chủ đề phủ nền Tím Chàm dịu (`#EEF2FF`), khung đăng bài viền đỉnh Chàm nổi bật, tách rõ màu thẻ bài **Giáo viên (Xanh Ngọc)**, **Ẩn danh (Tím Chàm)** và **Học sinh (Xanh Lam)**.
  - **Giáo viên (`AdminDashboard.tsx`)**: Menu trái chuyển nền **Xanh Đêm Sâu (`#072327`)** với 8 mục phát sáng 8 màu riêng; tách rõ vùng Chọn lớp (**Xanh Băng**), vùng Thêm YouTube (**Xanh Lá**) và vùng Infographic (**Vàng Kem**).
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `7.26s`), `e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `506b2b14-e06c-4033-a3f8-1e9fc8986467`).
- [x] Big Update 2026-12-18 (**v8.0 — Sửa triệt để Dark Mode 3 lớp, Trang Home dải màu đậm & Cổng Web Game Toán học 4 chế độ hoàn chỉnh**):
  - Tạo & áp dụng migration `0017_game_portal_v8.sql` lên D1 `--local` & `--remote` (`best_tower_floor`, `bosses_defeated`, `daily_streak`, `last_play_date`, `daily_claimed_json`).
  - Nâng cấp backend `web/worker/index.mjs`: hỗ trợ chế độ `tower` (Leo Tháp 3 Tim), `boss` (Đấu Boss HP), vật phẩm trợ giúp `heal` (`Hồi 1 Tim`), tính chuỗi ngày (`daily_streak`), API nhận thưởng Nhiệm vụ Hàng ngày (`POST /api/game/daily-claim`) và trả kỷ lục 3 hạng mục trên `/api/game/hub`.
  - Sửa triệt để lỗi Dark Mode bị chìm nền trong `web/src/index.css` & `web/src/App.tsx` (hệ 3 lớp tương phản cao chuẩn WCAG: nền `#0B1120`, thẻ `#162033`, khung con `#1E293B`, viền `#334155`, chữ `#F8FAFC`) và nâng tương phản Trang Home (`web/src/components/HomeLanding.tsx`) với dải Header màu đậm chữ trắng riêng cho từng vùng & từng khối lớp.
  - Nâng cấp `web/src/components/GameView.tsx` & `web/src/lib/api.ts` thành **Cổng Web Game Toán học hoàn chỉnh**: chế độ Toàn màn hình Game, 4 chế độ chơi (**Đấu trường Chặng**, **Siêu tốc 60 giây**, **Leo Tháp 3 Tim**, **Đấu Boss Chương**), **Nhiệm vụ Hàng ngày**, **Vật phẩm trợ giúp bằng Kim cương** (`50/50`, `Gợi ý`, `+15s`, `Hồi 1 Tim`), **Bảng xếp hạng 3 hạng mục** và **Phòng Truyền Thống 9 Huy hiệu**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `9.87s`), Playwright E2E (`ok: true`, `homeVisualAuditOk: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`) và xác thực ảnh chụp cả Light & Dark Mode trên `https://toan.thaytung.workers.dev/` (Version ID `8f51ec42-ec71-4d6c-a7be-44aa35005f3e`).
