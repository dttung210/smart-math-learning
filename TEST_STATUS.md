# Trạng thái kiểm thử hệ thống — SMART MATH LEARNING (v95.0 — App Studio Left Sidebar & Obsidian-Teal)

Cập nhật lần cuối: 2026-12-28

- **PASS — Unit tests Worker (`npm run test`)**: 19/19 test đạt (bao gồm toàn bộ API auth, CSRF, isolation, khóa học, bìa khóa học, cộng đồng, game).
- **PASS — Biên dịch & Kiểm tra kiểu (`tsc --noEmit && vite build`)**: 0 lỗi TypeScript, build production sạch cho **v95.0** (`web/src/index.css` 0 màu be `#EAE4D8`/`#FFFDF8`, `.app-sidebar-shell` `#06131A`, `.studio-topbar`, `.taskbar-pill-*`; `web/src/App.tsx` `sml_theme_v95`, Left Sidebar `w-[220px]`/`w-[72px]`, 7 tab màu riêng) + Cloudflare Worker assets.
- **PASS — D1 Migrations `0045`–`0055`**: Đã áp dụng đồng bộ trên `--local` & `--remote` (`smart-math-learning-dev`), bao gồm `0055_course_cover_image_v86.sql`.
- **PASS — Playwright E2E Full-Stack (`node tests/e2e-cloudflare-fullstack.mjs`)**:
  - Phân quyền & bảo mật: `adminUnauthStatus: 401`, `csrfBlockedStatus: 403`, `lockedUserStatus: 403`, `studentIsolationAndDraftFilter: true`, `noTokenInWebStorage: true`, `sessionRevokedOnLogout: true`.
  - Giao diện & Trải nghiệm: `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `navClipAudit 1280px` (`Left Sidebar` 0px clip), `mobileNoOverflow: true` (`390×844`) và kiểm tra 5 viewport (`360/390/768/1024/1440px`) trên production `0px` tràn ngang.
  - Luồng học tập & tương tác toàn hệ thống: `App Studio Left Sidebar & Obsidian-Teal v95.0`, `3 Hero 3D Models & 4 Stage 3D WebGL Arenas v94.0`, `Three.js WebGL 3D Fortress Map & 3D/2D Switch v93.0`, `Command Bar & Unified Toolbars v92.0`, `Above-the-Fold HomeLanding v91.0`, `Deep Teal-Slate Default & Multicolor Mode v90.0`, `Teal Glassmorphism Complete v86.0–v89.0`, `ClassroomVideoStage 60fps Isolation v78.0`, `Direct Messages UI & Forum Multi-Attachment v77.0`, `GameView` (`vioEduGameTested: true`), `ForumView` (`forumUpgradeTested: true`).
- **PASS — Production Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health`)**: `ok: true`, `mode: production-ready`, `adminReady: true`, `d1Bound: true`.
