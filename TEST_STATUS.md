# Trạng thái kiểm thử hệ thống — SMART MATH LEARNING (v66.0 — Plan Nhỏ 3: Đổi Tên Đồng Bộ 4 Game Anh Hùng RPG & Chặng 2 Hành Lang Chớp Nhoáng 3D Lướt Năng Lượng)

Cập nhật lần cuối: 2026-12-25

- **PASS — Unit tests Worker (`npm run test`)**: 15/15 test đạt (health check, fail-closed auth/mutation, D1 unavailable guard, parameterized SQL catalog pagination, safe error handling, strict 3-tier difficulty mix `80/20 – 75/25 – 80/20`, `excludeIds` anti-repeat unseen prioritization, single-stage pattern/context deduplication, cross-run `excludePatterns` freshness, bảo toàn `image_url`/`pattern_key` trên MCQ & Đúng/Sai cả 4 Ải, bảo vệ `401` cho `/api/admin/analytics/video-watchers` & `/api/admin/analytics/login-history`, bảo vệ `401/403` cho `/api/forum/questions/:id/pin`, chuẩn hóa `extractAndNormalizeHashtags`, công thức `computeRankedStagePoints` 3 cấp độ `x1/x1.5/x2.5`, và mở khóa tuần tự per-tier bitmask cho Cấp 2 & Cấp 3).
- **PASS — Biên dịch & Kiểm tra kiểu (`tsc --noEmit && vite build`)**: 0 lỗi TypeScript, build production sạch cho **v66.0** (đồng bộ 4 tên Ải RPG xuyên suốt Worker & UI + Chặng 2 `⚡ Hành Lang Chớp Nhoáng` 3D Hero Energy-Surfing trong `stage2Race3D.ts`) + Cloudflare Worker assets.
- **PASS — D1 Migrations `0045`–`0053`**: Đã áp dụng đồng bộ trên `--local` & `--remote` (`smart-math-learning-dev`), bao gồm `0053_game_ranked_attempts_v60.sql`.
- **PASS — Playwright E2E Full-Stack (`node tests/e2e-cloudflare-fullstack.mjs`)**:
  - Phân quyền & bảo mật: `adminUnauthStatus: 401`, `csrfBlockedStatus: 403`, `lockedUserStatus: 403`, `studentIsolationAndDraftFilter: true`, `noTokenInWebStorage: true`, `sessionRevokedOnLogout: true`.
  - Giao diện & Trải nghiệm: `homeVisualAuditOk: true`, `navClipAudit 1280px` (0px che chữ), `mobileNoOverflow: true` (`390×844`).
  - Luồng học tập & tương tác toàn hệ thống: `4-Stage Unified RPG Journey + Stage 2 3D Hero Energy-Surfing` (`vioEduGameTested: true`), `HomeLanding 4-Tier 3D Visual Showcase`, `StudentPortal Auto Video Completion`, `TheoryLabView 4-Step Study Guide Modal`, `ForumView Cyber-Arena Neon` (`forumUpgradeTested: true`), `MathVerse Cyber-Neon Portal`, và `AdminDashboard` + `AdminStudentTracking Command Center Neon`.
- **PASS — Production Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health`)**: `ok: true`, `mode: production-ready`, `adminReady: true`, `d1Bound: true`.
