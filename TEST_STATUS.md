# Trạng thái kiểm thử hệ thống — SMART MATH LEARNING (v91.0 — Trang Chủ Above-the-Fold `1366×768` & Phòng Học Thử KaTeX 2 Cột)

Cập nhật lần cuối: 2026-12-28

- **PASS — Unit tests Worker (`npm run test`)**: 19/19 test đạt (18 test cũ + test mới cho `POST /api/admin/courses/:id/cover`: từ chối `401` chưa đăng nhập, `403` cross-origin, `400` đường dẫn không hợp lệ, và `200` cập nhật hợp lệ).
- **PASS — Biên dịch & Kiểm tra kiểu (`tsc --noEmit && vite build`)**: 0 lỗi TypeScript, build production sạch cho **v91.0** (`HomeLanding.tsx` Above-the-Fold `1366×768` không serif nặng, Hero 2 cột thoáng, Band 2 Try-It Lab KaTeX + 3D Flashcard, Band 3–5 3 Không gian + Lộ trình 5 Mốc + CTA `.teal-band-deep`) + Cloudflare Worker assets.
- **PASS — D1 Migrations `0045`–`0055`**: Đã áp dụng đồng bộ trên `--local` & `--remote` (`smart-math-learning-dev`), bao gồm `0055_course_cover_image_v86.sql`.
- **PASS — Playwright E2E Full-Stack (`node tests/e2e-cloudflare-fullstack.mjs`)**:
  - Phân quyền & bảo mật: `adminUnauthStatus: 401`, `csrfBlockedStatus: 403`, `lockedUserStatus: 403`, `studentIsolationAndDraftFilter: true`, `noTokenInWebStorage: true`, `sessionRevokedOnLogout: true`.
  - Giao diện & Trải nghiệm: `homeVisualAuditOk: true` (`isDark ? lum > 180 : lum < 80`), **`heroAboveTheFoldOk: true`** (`ctaBottom <= 720px` tại `1366×768`), `navClipAudit 1280px` (0px che chữ), `mobileNoOverflow: true` (`390×844`).
  - Luồng học tập & tương tác toàn hệ thống: `Above-the-Fold HomeLanding v91.0`, `Deep Teal-Slate Default & Multicolor Mode v90.0`, `Teal Glassmorphism Complete v86.0–v89.0`, `ClassroomVideoStage 60fps Isolation v78.0`, `Direct Messages UI & Forum Multi-Attachment v77.0`, `GameView` (`vioEduGameTested: true`), `ForumView` (`forumUpgradeTested: true`).
- **PASS — Production Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health`)**: `ok: true`, `mode: production-ready`, `adminReady: true`, `d1Bound: true`.
