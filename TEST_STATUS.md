# Trạng thái kiểm thử hệ thống — SMART MATH LEARNING (v86.0 — Fix Ảnh Bìa Ôn Thi Vào 10, Migration `cover_image` & Hệ Teal Glassmorphism)

Cập nhật lần cuối: 2026-12-28

- **PASS — Unit tests Worker (`npm run test`)**: 19/19 test đạt (18 test cũ + test mới cho `POST /api/admin/courses/:id/cover`: từ chối `401` chưa đăng nhập, `403` cross-origin, `400` đường dẫn không hợp lệ, và `200` cập nhật hợp lệ).
- **PASS — Biên dịch & Kiểm tra kiểu (`tsc --noEmit && vite build`)**: 0 lỗi TypeScript, build production sạch cho **v86.0** (`0055_course_cover_image_v86.sql`, `TealGlassPrimitives.tsx`, hệ `.teal-band-*`/`.teal-glass-*`/`.btn-teal-*` trong `index.css`, 2 ảnh `grade-10-editorial.jpg` + `grade-default-editorial.jpg` & `resolveCourseCoverImage` trong `StudentPortal.tsx`) + Cloudflare Worker assets.
- **PASS — D1 Migrations `0045`–`0055`**: Đã áp dụng đồng bộ trên `--local` & `--remote` (`smart-math-learning-dev`), bao gồm `0055_course_cover_image_v86.sql`.
- **PASS — Playwright E2E Full-Stack (`node tests/e2e-cloudflare-fullstack.mjs`)**:
  - Phân quyền & bảo mật: `adminUnauthStatus: 401`, `csrfBlockedStatus: 403`, `lockedUserStatus: 403`, `studentIsolationAndDraftFilter: true`, `noTokenInWebStorage: true`, `sessionRevokedOnLogout: true`.
  - Giao diện & Trải nghiệm: `homeVisualAuditOk: true`, `navClipAudit 1280px` (0px che chữ), `mobileNoOverflow: true` (`390×844`).
  - Luồng học tập & tương tác toàn hệ thống: `Course Cover Image API & Grade-10/Default Fallback v86.0`, `Editorial Book 8-Image Suite Complete v83.0–v85.0`, `Editorial Book V3 Complete v79.0–v82.0 (All 7 Views)`, `ClassroomVideoStage 60fps Isolation v78.0`, `Direct Messages UI & Forum Multi-Attachment v77.0`, `GameView Navy Arena` (`vioEduGameTested: true`), `ForumView` (`forumUpgradeTested: true`).
- **PASS — Production Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health`)**: `ok: true`, `mode: production-ready`, `adminReady: true`, `d1Bound: true`.
