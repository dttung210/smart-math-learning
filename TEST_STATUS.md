# Trạng thái kiểm thử hệ thống — SMART MATH LEARNING (v52.0)

Cập nhật lần cuối: 2026-12-24

- **PASS — Unit tests Worker (`npm run test`)**: 10/10 test đạt (health check, fail-closed auth/mutation, D1 unavailable guard, parameterized SQL catalog pagination, safe error handling, strict 3-tier difficulty mix `80/20 – 75/25 – 80/20`, `excludeIds` anti-repeat unseen prioritization, single-stage pattern/context deduplication, cross-run `excludePatterns` freshness, và bảo toàn `image_url`/`pattern_key` trên MCQ & Đúng/Sai cả 4 Ải).
- **PASS — Biên dịch & Kiểm tra kiểu (`tsc --noEmit && vite build`)**: 0 lỗi TypeScript, build production sạch cho toàn bộ React/Vite/Tailwind v4 + Giao diện Câu hỏi 4 tầng 60%/40% (`Đề → Hình SVG → Đáp án 2×2`) + Engine Camera/Parallax 3D & 4 Sân Khấu 3D có chiều sâu (`fx3dHelpers.ts`, `stage1–4`) + Cloudflare Worker assets.
- **PASS — D1 Migrations `0045`–`0051` (Master Plan v48–v51)**: Đã áp dụng đồng bộ trên `--local` & `--remote` (`smart-math-learning-dev`): **4.134 câu xuất bản**, **39/39 chương Lớp 6–9** đạt sàn `≥ 35E/35M/30H`, **350/350 hình SVG** hợp lệ XML & an toàn (`visual_missing = 0`).
- **PASS — Playwright E2E Full-Stack (`node tests/e2e-cloudflare-fullstack.mjs`)**:
  - Phân quyền & bảo mật: `adminUnauthStatus: 401`, `csrfBlockedStatus: 403`, `lockedUserStatus: 403`, `studentIsolationAndDraftFilter: true`, `noTokenInWebStorage: true`, `sessionRevokedOnLogout: true`.
  - Giao diện & Trải nghiệm: `homeVisualAuditOk: true`, `navClipAudit 1280px` (0px che chữ), `mobileNoOverflow: true` (`390×844`).
  - Luồng học tập & tương tác: `Theory Lab`, Quản lý lịch sử xem Video & truy cập 10 ngày cho Giáo viên, `vioEduGameTested: true` (Thẻ Câu hỏi 4 tầng 60%/40% + phím tắt bàn phím + phản hồi màu tức thì + Khung SVG phóng to + Engine Camera/Parallax 3D & 4 Sân Khấu 3D có chiều sâu + Âm thanh SFX + 3 Thẻ Cấp Độ Lớn + Thưởng phân cấp `x1/x1.5/x2.5` + Trừ 10 điểm Nối bảng Ải 1 + BXH + Đổi Khung Avatar), `forumUpgradeTested: true`.
- **PASS — Production Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health`)**: `ok: true`, `mode: production-ready`, `adminReady: true`, `d1Bound: true`.
